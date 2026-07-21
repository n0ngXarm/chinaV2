# Project Brief

## ชื่อโครงงาน

HuaYun China-v2: เว็บไซต์เรียนภาษาจีนจากเนื้อหา HSK1-3 แบบแบ่งงานเป็น 5 กลุ่ม

## เป้าหมาย

สร้างเว็บเรียนภาษาจีนที่นำบทเรียนจาก HSK1, HSK2 และ HSK3 มาจัดตามธีมการใช้งานจริง ผู้เรียนสามารถเลือกกลุ่ม เลือกระดับ HSK เปิดบทเรียน ดูคำศัพท์ ไวยากรณ์ บทสนทนา และทำแบบทดสอบได้

## ขอบเขตข้อมูล

- HSK1: 15 บท
- HSK2: 15 บท
- HSK3: 18 บท
- รวม: 48 บท
- กลุ่มงาน: 5 กลุ่ม

## ความคืบหน้า

สถานะอ้างอิงจาก source ปัจจุบัน:

- Frontend ใช้ React 19.2.7 + Vite 8 + GSAP + Three.js + Tailwind โดยแยก surface ตามพอร์ตและมี shared layer
- Backend ใช้ Express + PostgreSQL และแยก 7 โดเมนเป็น route/controller/service/repository
- Docker Compose สร้าง frontend 6 ตัว: central hub 1 ตัว และหน้าแยกสำหรับ group 1-5
- Schema และ seed หลักครอบคลุมหนังสือ HSK1, HSK2, HSK3 รวม 48 บท
- Mapping กลุ่มกับบทเรียนครบ 5 กลุ่มแล้ว
- สมาชิกจริง 17 คนและ task ของกลุ่ม 3 อยู่ใน migration `002_populate_members_and_tasks.sql`
- เนื้อหาบทเรียนที่ seed รายละเอียดครบในตอนนี้คือ `hsk1-l10` ของกลุ่ม 3: vocabulary, grammar, dialogue, quiz
- บทอื่นมี metadata และ mapping แล้ว แต่ยังต้องเติม vocabulary/grammar/dialogue/quiz เพิ่ม


## เทคโนโลยี

- React 19 + Vite
- GSAP และ Tailwind CSS
- Three.js
- Express
- PostgreSQL 16 Alpine
- Docker Compose
- nginx สำหรับ serve frontend production build

## ขอบเขตที่ยังไม่เสร็จ

1. เติมข้อมูลบทเรียนจริงให้ครบทุกบท
2. ตรวจความถูกต้องของคำอ่าน pinyin และคำแปลไทย
3. เพิ่ม task/progress ของกลุ่มอื่นนอกจากกลุ่ม 3
4. เขียนรายงานผลการทดสอบจากหน้าจริง
5. ปรับ migration เก่าให้ไม่สับสนกับ schema ปัจจุบัน หรือเก็บเป็น archive
