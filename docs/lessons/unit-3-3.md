# UNIT_3_3: Frontend, Docker และ deployment ของกลุ่ม 3

## กลุ่มที่ 3: ช้อปปิ้ง อาหาร และร้านค้า

สมาชิก:
- ศุภกร เปรมมะโน (โก้): Content Owner
- พิสิษฐ์พงษ์ บุญเรือง (อาร์ม): Developer (Frontend / Deploy)
- เพชรระพีพัฒน์ นันตรัตน์ (เพชร): QA

บทเรียนที่รับผิดชอบ: HSK1 L10, HSK1 L13, HSK2 L1, HSK2 L4, HSK2 L9, HSK2 L11, HSK3 L2, HSK3 L7

## สถานะปัจจุบัน

- mapping กลุ่มกับบทเรียนพร้อมแล้วใน `database/init/002_seed.sql`
- หน้า frontend รองรับการแสดงบทเรียนของกลุ่มแล้ว
- ข้อมูลบทเรียนละเอียดส่วนใหญ่ยังต้องเติมใน database
- ต้องตรวจเนื้อหากับไฟล์ใน `docs/references/hsk/sources/` และ `docs/references/hsk/extracts/`

## หน้าและ port ที่เกี่ยวข้อง

- Central hub: `http://localhost:8101`
- Group 3: `http://localhost:8104`
- Backend API: `http://localhost:5101`

กลุ่ม 3 ใช้ component เดียวกับกลุ่มอื่นผ่าน `GroupPage` แต่ build ด้วย `VITE_GROUP_ID=3` จึงเปิดเป็นหน้าเฉพาะกลุ่มและให้เลือก HSK level ก่อนเข้าบทเรียน

## งานที่ต้องทำต่อ

1. ตรวจชื่อบทและหน้าอ้างอิง
2. เตรียม vocabulary พร้อม hanzi, pinyin, thai, example
3. เตรียม grammar พร้อม pattern, explanation, example
4. เตรียม dialogue หรือ example conversation
5. เตรียม quiz และตัวเลือกที่มีคำตอบถูกต้อง
6. รันระบบและตรวจหน้า lesson จริง
7. บันทึก prompt ที่ใช้และคนที่ตรวจเนื้อหา

## Definition of Done

- เปิดหน้ากลุ่มได้โดยไม่มี error
- ทุกบทที่รับผิดชอบมีข้อมูลอย่างน้อย 4 tab หรือมีคำอธิบายเหตุผลถ้ายังไม่ครบ
- quiz ตรวจคะแนนได้
- เอกสารและรายงานระบุสถานะตามจริง
