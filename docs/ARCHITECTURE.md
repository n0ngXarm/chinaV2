# Architecture

## ภาพรวม

China-v2 แยกเป็น 3 service หลัก:

| Layer | Path | หน้าที่ |
|---|---|---|
| Frontend | `apps/frontend` | Node/Vite React + Tailwind page ธีม MMORPG Knight Dragon สำหรับศูนย์กลางบทเรียน |
| Backend API | `apps/backend` | read-only API สำหรับ health, dashboard, lesson, group และ task |
| Database | `database/init` | schema และข้อมูลตั้งต้นของบทเรียน |
| Migrations | `database/migrations` | SQL สำหรับอัปเดตฐานข้อมูลที่มี volume อยู่แล้ว |

## Data Flow

```text
Browser
  -> Frontend :8101
  -> Backend API :5101
  -> PostgreSQL :5432 internal / :5541 host
```

## Central Hub

Hub ใช้ endpoint `GET /api/dashboard` เพื่อรวมข้อมูล:

- บทเรียน 1-6
- กลุ่มที่รับผิดชอบแต่ละบท
- สมาชิกและหน้าที่
- task ของบทเรียน
- จำนวนเนื้อหาในแต่ละบท
- สถานะ deploy

## เหตุผลที่เลือกโครงนี้

- Frontend build ด้วย Node/Vite แล้ว nginx เสิร์ฟไฟล์ production ทำให้ deploy ง่ายและยังแก้ UI ด้วย React/Tailwind ได้
- Backend เป็น read-only API เพื่อลดความเสี่ยงจากการแก้ข้อมูลผ่านเว็บ
- Database ใช้ PostgreSQL เพราะเหมาะกับข้อมูลบทเรียนที่ต้องมีหลายตาราง
- Docker Compose รวมทุกอย่างไว้ในคำสั่งเดียว

## จุดที่ทีมเติมต่อ

- เติมบทเรียนใหม่ใน `database/init/002_seed.sql`
- เติมสมาชิก/งาน/สถานะใน `project_groups`, `group_members`, `lesson_tasks`, `deployment_status`
- ถ้าต้องแก้ database หลังรันแล้ว ให้ใช้ migration เพิ่ม แทนการแก้ seed อย่างเดียว
- เพิ่ม endpoint ใน `apps/backend/src/server.js`
- เพิ่ม UI section ใน `apps/frontend/src/App.jsx`
