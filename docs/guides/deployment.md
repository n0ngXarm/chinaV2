# Deployment Guide

## เตรียมค่า environment

คัดลอกจาก `.env.example` เป็น `.env` แล้วปรับรหัสผ่านตามต้องการ

```bash
cp .env.example .env
```

ค่า default ที่ compose ใช้:

- `FRONTEND_PORT=8101`
- `API_PORT=5101`
- `DATABASE_URL=postgres://china_user:change-this-password@db:5432/china_v2`

## รันระบบ

```bash
docker compose up -d --build
```

## ตรวจสถานะ

```bash
docker compose ps
curl -fsS http://localhost:5101/health
node scripts/test/smoke-test.mjs
```

## Port

| Service | Container | Port |
| --- | --- | --- |
| Central frontend | `china-v2-central-frontend` | `8101` |
| Group 1 frontend | `china-v2-group1-frontend` | `8102` |
| Group 2 frontend | `china-v2-group2-frontend` | `8103` |
| Group 3 frontend | `china-v2-group3-frontend` | `8104` |
| Group 4 frontend | `china-v2-group4-frontend` | `8105` |
| Group 5 frontend | `china-v2-group5-frontend` | `8106` |
| Backend API | `china-v2-backend` | `5101` |
| PostgreSQL | `china-v2-db` | internal `5432` |


## รีเซ็ต database

ใช้เมื่อต้องการให้ seed ใน `database/init` ทำงานใหม่ทั้งหมด

```bash
# คำเตือน: -v ลบฐานข้อมูลทั้งหมด ใช้เฉพาะเมื่อต้องการ fresh install และสำรองข้อมูลแล้ว
docker compose down -v
docker compose up -d --build
```

## ดู log

```bash
docker compose logs -f backend
docker compose logs -f db
docker compose logs -f central-frontend
```

## ปัญหาที่พบบ่อย

- หน้าเว็บขึ้นว่าเชื่อม API ไม่ได้: ตรวจ `VITE_API_URL`, backend container และ CORS
- ข้อมูลไม่อัปเดตหลังแก้ seed: database volume เก่ายังอยู่; สำรองข้อมูลและขออนุมัติก่อนใช้ `docker compose down -v`
- เข้า group แล้วกลับ home ไม่ได้ใน group mode: ปุ่มกลับจะ redirect ไป port `8101`
- DB host port ใช้ไม่ได้: compose ปัจจุบันไม่ได้ expose PostgreSQL ออก host
