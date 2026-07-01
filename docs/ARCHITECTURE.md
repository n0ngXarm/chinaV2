# Architecture

## ภาพรวม

China-v2 แยกเป็น 3 service หลัก:

| Layer | Path | หน้าที่ |
|---|---|---|
| Frontend | `apps/frontend` | หน้า drill-down สำหรับเลือกบท ดูคำศัพท์ ไวยากรณ์ บทสนทนา และ quiz |
| Backend API | `apps/backend` | ดึงข้อมูลจาก PostgreSQL และส่ง JSON ให้ frontend |
| Database | `database/init` | schema และข้อมูลตั้งต้นของบทเรียน |

## Data Flow

```text
Browser
  -> Frontend :8101
  -> Backend API :5101
  -> PostgreSQL :5432 internal / :5541 host
```

## เหตุผลที่เลือกโครงนี้

- Frontend เป็น static app ทำให้ deploy ง่ายและกินทรัพยากรน้อย
- Backend ใช้ Node HTTP server แบบเล็ก เพื่อเพิ่ม endpoint ได้เร็ว
- Database ใช้ PostgreSQL เพราะเหมาะกับข้อมูลบทเรียนที่ต้องมีหลายตาราง
- Docker Compose รวมทุกอย่างไว้ในคำสั่งเดียว

## จุดที่ทีมเติมต่อ

- เติมบทเรียนใหม่ใน `database/init/002_seed.sql`
- ถ้าต้องแก้ database หลังรันแล้ว ให้ใช้ migration เพิ่ม แทนการแก้ seed อย่างเดียว
- เพิ่ม endpoint ใน `apps/backend/src/server.js`
- เพิ่ม UI section ใน `apps/frontend/src/app.js`

