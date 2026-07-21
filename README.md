# China-v2

HuaYun เป็นเว็บไซต์เรียนภาษาจีน HSK1-3 แบบหลายพอร์ต ใช้ frontend source ชุดเดียวสร้าง Central Hub และหน้า Group 1-5 ร่วมกับ Express API, PostgreSQL และ Docker Compose

## Ports

| Surface / service | Host port | Container port | URL |
|---|---:|---:|---|
| Central Hub | 8101 | 80 | `http://localhost:8101` |
| Group 1 | 8102 | 80 | `http://localhost:8102` |
| Group 2 | 8103 | 80 | `http://localhost:8103` |
| Group 3 | 8104 | 80 | `http://localhost:8104` |
| Group 4 | 8105 | 80 | `http://localhost:8105` |
| Group 5 | 8106 | 80 | `http://localhost:8106` |
| Backend API | 5101 | 5101 | `http://localhost:5101` |
| PostgreSQL | Docker network only | 5432 | service `db` |

## โครงสร้างหลัก

```text
apps/frontend/src/
  app/                 surface loader และ registry
  surfaces/            central-8101 และ group-1-8102 ถึง group-5-8106
  shared/              UI, Three.js, hooks, services, styles และ group portal ร่วม
apps/backend/src/
  app.js               ประกอบ Express application
  server.js            process entry point
  modules/             books, dashboard, groups, health, lessons, quiz, tasks
  lib/                 config, copy และ PostgreSQL client
database/
  init/                 schema และ seed สำหรับฐานข้อมูลใหม่
  migrations/           การอัปเดตฐานข้อมูลที่รันอยู่แล้ว
docs/
  guides/               architecture, ports และ deployment
  project/              เอกสารโครงงานและ prompt log
  references/hsk/       PDF, extracts และภาพอ้างอิง
scripts/
  data/ dev/ media/ test/
```

## เริ่มใช้งานด้วย Docker

```bash
cp .env.example .env
docker compose up -d --build
```

ตรวจสถานะ:

```bash
docker compose ps
curl http://localhost:5101/health
node scripts/test/smoke-test.mjs
```

## API หลัก

- `GET /health`
- `GET /api/dashboard`
- `GET /api/groups`
- `GET /api/tasks`
- `GET /api/lessons`
- `GET /api/lessons/:lessonId`
- `GET /api/lessons/:lessonId/vocabulary`
- `GET /api/lessons/:lessonId/grammar`
- `GET /api/lessons/:lessonId/dialogues`
- `GET /api/lessons/:lessonId/quiz`
- `POST /api/quiz/submit`
- `/api/progress/*` คืน HTTP `410` เพราะ progress tracking ถูกปิดใช้งาน

## งานที่เพื่อนเติมต่อได้

- เพิ่มข้อมูลบทเรียนใน `database/init/002_seed.sql`
- เพิ่ม/ปรับข้อมูลศูนย์กลางใน `database/migrations/001_central_hub.sql` หากฐานข้อมูลรันอยู่แล้ว
- ปรับ Central Hub ใน `apps/frontend/src/surfaces/central-8101/`
- ปรับ Group 1/2/4/5 ร่วมกันใน `apps/frontend/src/shared/features/group-portal/`
- ปรับ Group 3 ใน `apps/frontend/src/surfaces/group-3-8104/`
- ปรับ shared UI/styles ใน `apps/frontend/src/shared/`
- เพิ่ม endpoint ผ่าน module ที่เกี่ยวข้องใน `apps/backend/src/modules/`
- ใช้แนวทาง prompt จาก `docs/project/ai-prompts.md` และบันทึกที่ `docs/project/ai-prompt-log.md`
