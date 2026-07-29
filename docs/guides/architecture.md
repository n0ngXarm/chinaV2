# Architecture

## ภาพรวม

ระบบแบ่งเป็น 3 ชั้นหลัก: React frontend, Express backend และ PostgreSQL database ทุก service รันผ่าน Docker Compose ได้จาก root project

## Frontend

- entry point: `apps/frontend/src/main.jsx`
- loader/registry: `apps/frontend/src/app/SurfaceLoader.jsx` และ `apps/frontend/src/app/surface-registry.js`
- Central Hub 8101: `apps/frontend/src/surfaces/central-8101/`
- Group 1/2/4/5: port-owned wrappers ใน `apps/frontend/src/surfaces/` ใช้ `apps/frontend/src/shared/features/group-portal/` ร่วมกัน
- Group 3 story 8104: `apps/frontend/src/surfaces/group-3-8104/`
- shared UI, Three.js, hooks, services และ global styles: `apps/frontend/src/shared/`
- legacy unit source ที่เก็บไว้แบบไม่ถูก import: `apps/frontend/src/surfaces/central-8101/legacy-units/`

`VITE_GROUP_ID` กำหนด surface ของ build: ไม่มีค่าเป็น Central Hub และค่า 1-5 เลือก group surface ตาม registry ไฟล์ CSS กลางโหลดจาก `shared/styles/global.css`; generic group CSS อยู่กับ feature และ Group 3 มี story CSS ของตนเอง

## Backend

`apps/backend/src/server.js` เป็น process entry point และ `apps/backend/src/app.js` ประกอบ Express app แต่ละโดเมนอยู่ใน `apps/backend/src/modules/<domain>/` แยก route → controller → service → repository และใช้ PostgreSQL client จาก `apps/backend/src/lib/db.js`

| Endpoint | หน้าที่ |
| --- | --- |
| `GET /health` | ตรวจ backend และ database |
| `GET /api/books` | รายชื่อหนังสือ HSK1-3 |
| `GET /api/dashboard` | summary และสถานะงานของ 5 กลุ่ม |
| `GET /api/groups` | รายชื่อกลุ่มพร้อมสมาชิก |
| `GET /api/groups/:groupId` | รายละเอียดกลุ่ม สมาชิก บทเรียน task และ deployment |
| `GET /api/lessons` | รายชื่อบทเรียนทั้งหมด หรือ filter ด้วย `book`/`group` |
| `GET /api/lessons/hsk/:level` | รายชื่อบทเรียนตามระดับ HSK |
| `GET /api/lessons/:lessonId` | รายละเอียดบทเรียนพร้อม vocabulary, grammar, dialogue, quiz |
| `POST /api/quiz/submit` | ตรวจคำตอบ quiz และคืนคะแนน |
| ทุก method `/api/progress` และ `/api/progress/*` | คืน HTTP `410`; learner progress tracking ถูกปิด |


## Database

Schema หลักอยู่ที่ `database/init/001_schema.sql`, catalog 48 บทอยู่ใน `002_seed.sql` และข้อมูลปัจจุบันอยู่ใน `003_current_data.sql`

ตารางสำคัญ:

- `lesson_books`: หนังสือ HSK1-3
- `lessons`: บทเรียน 48 บท
- `project_groups`: 5 กลุ่มตามธีม
- `group_lessons`: mapping กลุ่มกับบทเรียน
- `group_members`: สมาชิกกลุ่ม
- `vocabulary`, `grammar_points`, `dialogues`: เนื้อหาบทเรียน
- `quiz_questions`, `quiz_options`: แบบทดสอบ
- `group_tasks`: งานของกลุ่ม
- `deployment_status`: สถานะ deploy รายกลุ่ม
- `issue_reports`: รายงานปัญหาแบบ anonymous เฉพาะข้อความ

ระบบปัจจุบันไม่เก็บ progress ของผู้เรียน ตาราง legacy `learner_progress` ไม่ใช่ส่วนของ canonical schema และ migration `009_drop_learner_progress.sql` ใช้ลบตารางเดิมหลัง backup และการอนุมัติแบบ explicit เท่านั้น

## Data Flow

1. หน้าแรกเรียก `GET /api/dashboard`
2. เมื่อเลือกกลุ่ม ระบบ redirect ไป port เฉพาะกลุ่ม เช่น group 3 คือ `8104`
3. หน้า group เรียก `GET /api/groups/group-3`
4. เมื่อเลือกบทเรียน หน้า lesson เรียก `GET /api/lessons/hsk1-l10`
5. เมื่อทำ quiz จบ ระบบส่ง `POST /api/quiz/submit`
6. Progress API ไม่บันทึกข้อมูลและคืน HTTP `410`; quiz submit ยังทำงานแบบ stateless

## ข้อควรระวัง

- Migration `001_central_hub.sql` เป็น marker ของ schema รุ่นเก่าและไม่แก้ฐานข้อมูลแล้ว
- PostgreSQL เปิดเฉพาะใน Docker network ไม่ expose port ออก host
- ห้ามใช้ `docker compose down -v` กับ production หรือฐานข้อมูลที่มีข้อมูลจริง; fresh-init runner มีไว้สำหรับ volume ใหม่ที่ว่างเท่านั้น ส่วนฐานข้อมูลเดิมต้องใช้ one-off migration หลัง backup และ explicit approval
