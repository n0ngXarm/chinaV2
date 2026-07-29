# Deployment Guide

คู่มือนี้แยก local app stack ออกจาก production tunnel อย่างชัดเจน คำสั่งในหน้านี้ไม่อนุญาตให้ลบ PostgreSQL volume และไม่ควรใช้ `docker compose down -v` กับระบบนี้

## 1. Environment preflight

คัดลอกไฟล์ตัวอย่างไปเป็นไฟล์ private แล้วแทนที่ `REPLACE_WITH_*` ของ database ก่อนเปิด app stack ค่าใน `DATABASE_URL` ต้องตรงกับ `POSTGRES_USER`, `POSTGRES_PASSWORD` และ `POSTGRES_DB` ส่วน token placeholder เปลี่ยนเมื่อจะใช้ production profile เท่านั้น

```bash
umask 077
cp .env.example .env
```

ค่าที่ต้องกำหนดก่อนเริ่ม app stack:

- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `DATABASE_URL`

ค่าประกอบ:

- `FRONTEND_PORT=8101` เป็น host-facing gateway
- `API_PORT=5101` bind เฉพาะ `127.0.0.1`
- `VITE_API_URL=` เว้นว่างเพื่อใช้ same-origin `/api`
- `CORS_ORIGIN` ต้องเป็น comma-separated allowlist ห้ามใช้ `*`
- `CLOUDFLARE_TUNNEL_TOKEN` ใช้เฉพาะ production profile และต้องแทน placeholder ก่อนเปิด tunnel

ตรวจ configuration แบบไม่แสดงค่าของ environment:

```bash
docker compose config --quiet
docker compose --profile production config --quiet
```

อย่าใช้ `set -x`, `env`, `printenv` หรือ `docker compose config` ที่ไม่มี `--quiet` ใน log ของ production เพราะอาจเผยค่า secret

## 2. Local app stack

เปิด gateway, frontend ทั้ง 6 surface, backend และ PostgreSQL โดยไม่เปิด Cloudflare Tunnel:

```bash
docker compose up -d --build
docker compose ps
curl -fsS http://localhost:5101/health
node scripts/test/smoke-test.mjs
```

### URL contract

| Surface | Direct URL | Gateway URL ผ่าน port 8101 |
| --- | --- | --- |
| Central | `http://localhost:8111/central/` | `http://localhost:8101/central/` |
| Group 1 | `http://localhost:8102/home/` | `http://localhost:8101/group1/home/` |
| Group 2 | `http://localhost:8103/home/` | `http://localhost:8101/group2/home/` |
| Group 3 | `http://localhost:8104/home/` | `http://localhost:8101/group3/home/` |
| Group 4 | `http://localhost:8105/home/` | `http://localhost:8101/group4/home/` |
| Group 5 | `http://localhost:8106/home/` | `http://localhost:8101/group5/home/` |

`http://localhost:8101/` redirect ไป `/central/` ส่วน root ของ direct group ports `8102–8106` redirect ไป `/home/` Backend เปิดที่ `127.0.0.1:5101`; PostgreSQL ไม่ expose port ออก host

## 3. Production profile

Production ต้องระบุ profile ทุกครั้ง และต้องมี token จริงอยู่ใน environment private:

```bash
docker compose --profile production config --quiet
docker compose --profile production up -d --build
docker compose --profile production ps
```

`cloudflare-tunnel` และ `tunnel-origin-proxy` เป็นคู่เดียวกัน เพราะ origin proxy ใช้ network namespace ของ tunnel หากต้อง recreate ให้ recreate พร้อมกัน:

```bash
docker compose --profile production up -d --force-recreate cloudflare-tunnel tunnel-origin-proxy
```

อย่า recreate เฉพาะ service ใด service หนึ่ง คู่มือ hostname และ origin routing อยู่ที่ [Cloudflare Tunnel Setup](cloudflare-tunnel-setup.md)

## 4. Database initialization และ migration

PostgreSQL entrypoint จะอ่าน `database/init/001–003` และ `database/runners/fresh_init_canonical.sql` เฉพาะตอนสร้าง **volume ใหม่ที่ว่างเท่านั้น** runner จะใช้ migration canonical ตามลำดับ `004–009` จาก mount แบบ read-only การ restart หรือ rebuild container ที่ใช้ volume เดิมจะไม่รัน init ซ้ำ

ห้ามลบ volume เพื่อบังคับให้ migration ทำงาน ระบบ production เดิมต้องใช้ migration one-off เท่านั้น:

- `007_create_issue_reports.sql` สร้างรายงานแบบ anonymous และลบคอลัมน์ legacy `name`/`attachment` ถ้ามี
- `008_canonicalize_learning_data.sql` ปรับ ownership/content ให้เป็น canonical 48 บท
- `009_drop_learner_progress.sql` ลบตารางและข้อมูล progress เดิมอย่างถาวร

ก่อนรันบน production ต้องได้รับอนุมัติที่ระบุการเปลี่ยน/ลบข้อมูลอย่างชัดเจนและมี backup ที่ตรวจสอบแล้วทุกครั้ง ห้ามถือว่าการอนุมัติ deploy แอปคือการอนุมัติ migration

ตัวอย่างการรันหลังได้รับอนุมัติและยืนยัน backup แล้วเท่านั้น:

```bash
docker compose exec -T db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < database/migrations/007_create_issue_reports.sql
docker compose exec -T db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < database/migrations/008_canonicalize_learning_data.sql
docker compose exec -T db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < database/migrations/009_drop_learner_progress.sql
```

แต่ละไฟล์จัดการ transaction และหยุดเมื่อเกิด error ห้ามใช้ `docker compose down -v` ไม่ว่ากรณีใดใน production

## 5. Verification และ logs

```bash
docker compose ps
docker compose logs --tail=100 backend
docker compose logs --tail=100 gateway
docker compose logs --tail=100 db
curl -fsS http://localhost:8101/health
node scripts/test/smoke-test.mjs
```

เมื่อใช้ production profile:

```bash
docker compose --profile production ps cloudflare-tunnel tunnel-origin-proxy
docker compose --profile production logs --tail=100 cloudflare-tunnel tunnel-origin-proxy
curl -fsS https://www.nongmodels.com/health
curl -fsS https://www.nongmodels.com/group3/home/
```

## 6. ปัญหาที่พบบ่อย

- Compose แจ้ง required variable: แก้ไฟล์ `.env` private แล้วใช้ `config --quiet`; อย่าแก้ให้มี insecure default ใน Compose
- หน้าเว็บเชื่อม API ไม่ได้: ตรวจ backend health, same-origin `/api`, และ `CORS_ORIGIN`
- Direct group route ใช้ path ผิด: direct port ใช้ `/home/...`; gateway ใช้ `/groupN/home/...`
- Tunnel ตอบ 502 หลัง recreate: ตรวจว่า tunnel และ origin proxy ถูกเปิด/recreate เป็นคู่
- Seed ไม่อัปเดตบน volume เดิม: เป็นพฤติกรรมปกติของ PostgreSQL init; ใช้ one-off migration หลัง backup และ approval ห้าม reset volume
