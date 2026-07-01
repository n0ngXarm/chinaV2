# China-v2

โครงโปรเจกต์ใหม่สำหรับเว็บไซต์สอนภาษาจีนแบบบทเรียน มี frontend, backend API, database และ Docker Compose พร้อมใช้งานต่อ

## Port ที่จองไว้

| Service | Host Port | Container Port | URL |
|---|---:|---:|---|
| Frontend | 8101 | 80 | `http://localhost:8101` |
| Backend API | 5101 | 5101 | `http://localhost:5101` |
| PostgreSQL | 5541 | 5432 | `localhost:5541` |

เมื่อเปิดจากเครื่องอื่นใน Tailscale ให้ใช้ IP server แทน `localhost` เช่น:

```text
http://100.87.39.1:8101
http://100.87.39.1:5101/health
```

## โครงสร้าง

```text
apps/
  frontend/       Static frontend drill-down UI
  backend/        Node.js API
database/
  init/           SQL schema และ seed data
docs/
  ARCHITECTURE.md
  PORTS.md
docker-compose.yml
.env.example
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
```

## API หลัก

- `GET /health`
- `GET /api/lessons`
- `GET /api/lessons/:lessonId`
- `GET /api/lessons/:lessonId/vocabulary`
- `GET /api/lessons/:lessonId/grammar`
- `GET /api/lessons/:lessonId/dialogues`
- `GET /api/lessons/:lessonId/quiz`
- `POST /api/quiz/submit`

## งานที่เพื่อนเติมต่อได้

- เพิ่มข้อมูลบทเรียนใน `database/init/002_seed.sql`
- ปรับหน้าตา frontend ใน `apps/frontend/src/styles.css`
- เพิ่ม interaction ใน `apps/frontend/src/app.js`
- เพิ่ม endpoint backend ใน `apps/backend/src/server.js`

