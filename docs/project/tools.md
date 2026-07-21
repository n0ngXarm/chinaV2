# Tools

## Development

| Tool | ใช้ทำอะไร |
| --- | --- |
| Node.js / npm | ติดตั้ง dependency และ build frontend/backend |
| React + Vite | พัฒนา frontend |
| Three.js | สร้างพื้นหลังตัวอักษรจีนแบบ interactive |
| Express | สร้าง REST API |
| PostgreSQL | เก็บข้อมูลบทเรียน กลุ่ม และ quiz |
| Docker Compose | รันระบบทั้งหมด |
| nginx | serve frontend production build |

## คำสั่งสำคัญ

```bash
# frontend local dev
cd apps/frontend
npm install
npm run dev

# frontend build
npm run build

# backend local dev
cd apps/backend
npm install
npm run dev

# backend tests (Node built-in test runner)
npm test

# full stack
docker compose up -d --build

# full-stack smoke
node scripts/test/smoke-test.mjs
```

## ไฟล์ช่วยงาน

- `scripts/data/db-viewer.py`: ดูข้อมูลบทเรียนผ่าน API
- `scripts/data/setup-units.py`: script เก่าที่สร้างไฟล์ unit รายบทจากโครงสร้างเดิม ไม่ใช่ source หลักของ architecture ปัจจุบัน
- `scripts/data/parse-groups.py`: parse `GROUP_TASKS.md` แบบเก่า ใช้ด้วยความระวังหากรูปแบบเอกสารเปลี่ยน
- `scripts/media/generate-group3-voices.py`: สร้าง voice assets สำหรับ Group 3
- `scripts/test/smoke-test.mjs`: ตรวจ API, quiz, progress 410 และ frontend ports 8101-8106

## เครื่องมือ AI

ใช้ AI เพื่อช่วยร่างเนื้อหา ตรวจ SQL และจัดรายงาน แต่ต้องตรวจคำจีน pinyin และคำแปลกับไฟล์อ้างอิงก่อนนำเข้า database
