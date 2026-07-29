# Cloudflare Tunnel Setup for nongmodels.com

Production tunnel ของโปรเจกต์นี้ประกอบด้วย `cloudflare-tunnel` และ `tunnel-origin-proxy` ใน Compose profile ชื่อ `production` ทั้งสอง service ใช้ network namespace เดียวกัน ทำให้ Cloudflare ingress ชี้ไป listener ตั้งแต่ `http://localhost:8101` ถึง `http://localhost:8106` ภายใน namespace นั้นได้โดยไม่เปิด origin สู่สาธารณะ

## 1. Secret และ preflight

กำหนด `CLOUDFLARE_TUNNEL_TOKEN` ใน environment private เท่านั้น ห้ามใส่ token จริงใน `.env.example`, Git, screenshot, ad-hoc shell command หรือ log

ตรวจว่าค่า required ครบโดยไม่พิมพ์ค่า:

```bash
docker compose --profile production config --quiet
```

Compose ตรวจได้เพียงว่าค่ามีอยู่ ผู้ดูแลต้องยืนยันเองว่า token ไม่ใช่ `REPLACE_WITH_PRODUCTION_TUNNEL_TOKEN`

## 2. Public hostname contract

รูปแบบหลักที่รองรับ:

| Public route | Cloudflare service URL | Origin behavior |
| --- | --- | --- |
| `https://www.nongmodels.com/central/` | `http://localhost:8101` | Central ผ่าน gateway |
| `https://www.nongmodels.com/group1/home/` | `http://localhost:8101` | Group 1 ผ่าน gateway |
| `https://www.nongmodels.com/group2/home/` | `http://localhost:8101` | Group 2 ผ่าน gateway |
| `https://www.nongmodels.com/group3/home/` | `http://localhost:8101` | Group 3 ผ่าน gateway |
| `https://www.nongmodels.com/group4/home/` | `http://localhost:8101` | Group 4 ผ่าน gateway |
| `https://www.nongmodels.com/group5/home/` | `http://localhost:8101` | Group 5 ผ่าน gateway |

ให้ตั้ง `www.nongmodels.com` เป็น public hostname ของ tunnel ที่ service URL `http://localhost:8101` แล้วใช้ Cloudflare redirect rule สำหรับ apex `nongmodels.com` ไป `https://www.nongmodels.com` หากต้องการ canonical host เดียว

Subdomain เป็นตัวเลือกและต้องสร้าง DNS/public hostname จริงก่อนใช้งาน:

| Optional hostname | Service URL | Direct route |
| --- | --- | --- |
| `central.nongmodels.com` | `http://localhost:8101` | `/central/` |
| `group1.nongmodels.com` | `http://localhost:8102` | `/home/` |
| `group2.nongmodels.com` | `http://localhost:8103` | `/home/` |
| `group3.nongmodels.com` | `http://localhost:8104` | `/home/` |
| `group4.nongmodels.com` | `http://localhost:8105` | `/home/` |
| `group5.nongmodels.com` | `http://localhost:8106` | `/home/` |

อย่าอ้างว่า optional hostname พร้อมใช้งานจนกว่าจะตรวจ DNS และ HTTPS จากภายนอกสำเร็จ

## 3. Start หรือ recreate

เปิด app และ tunnel ด้วย production profile:

```bash
docker compose --profile production up -d --build
```

เนื่องจาก origin proxy ใช้ `network_mode: service:cloudflare-tunnel` การ recreate ต้องทำเป็นคู่:

```bash
docker compose --profile production up -d --force-recreate cloudflare-tunnel tunnel-origin-proxy
```

ห้าม recreate เฉพาะ tunnel หรือ origin proxy และไม่ต้อง restart PostgreSQL เพื่อแก้ tunnel

## 4. Verification

ตรวจ service และ log โดยไม่แสดง environment:

```bash
docker compose --profile production ps cloudflare-tunnel tunnel-origin-proxy
docker compose --profile production logs --tail=100 cloudflare-tunnel tunnel-origin-proxy
curl -fsS https://www.nongmodels.com/health
curl -fsS https://www.nongmodels.com/central/
curl -fsS https://www.nongmodels.com/group3/home/
```

ถ้าเปิด optional group hostname แล้ว ให้ตรวจ route `/home/` ของ hostname นั้นด้วย

## 5. Troubleshooting

- **502 / connection refused:** ตรวจว่าทั้งสอง service อยู่สถานะ running และ recreate เป็นคู่; `localhost` ใน ingress หมายถึง shared tunnel namespace ไม่ใช่ host machine
- **DNS ไม่ resolve:** ตรวจ public hostname/DNS record ใน Cloudflare ก่อน อย่าสรุปว่าเป็นปัญหา container
- **Root เข้า surface ผิด:** `www` ใช้ gateway paths `/central/` และ `/groupN/home/`; group subdomain ใช้ direct path `/home/`
- **Tunnel ไม่เชื่อมต่อ:** ยืนยันว่า token ใน environment private เป็นค่าจริง แล้วตรวจ log โดยห้ามพิมพ์ token
- **App ใช้งานได้แต่ tunnel เสีย:** ตรวจ local gateway `http://localhost:8101/health` ก่อน การแก้ tunnel ไม่ควรแตะ DB container หรือ volume

ขั้นตอน deploy app, migration และข้อห้ามเรื่อง volume อยู่ที่ [Deployment Guide](deployment.md)
