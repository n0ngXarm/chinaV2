# UNIT_5_2: แผนเติมคำศัพท์ ไวยากรณ์ และบทสนทนา

## กลุ่มที่ 5: การเดินทางและสถานที่

สมาชิก:
- วีรภัทร สมนะ (น้ำ): Content Owner
- วีราพงศ์ ธรรมใจ (ปอน): Developer
- พสิษฐ์ ประวรรณ (ซี): Developer
- กฤษณะ พร้มโยธา (ต้า): QA

บทเรียนที่รับผิดชอบ: HSK1 L11, HSK1 L15, HSK2 L2, HSK2 L3, HSK2 L5, HSK2 L12, HSK3 L1, HSK3 L4, HSK3 L5, HSK3 L6, HSK3 L8, HSK3 L16

## สถานะปัจจุบัน

- mapping กลุ่มกับบทเรียนพร้อมแล้วใน `database/init/002_seed.sql`
- หน้า frontend รองรับการแสดงบทเรียนของกลุ่มแล้ว
- ข้อมูลบทเรียนละเอียดส่วนใหญ่ยังต้องเติมใน database
- ต้องตรวจเนื้อหากับไฟล์ใน `docs/references/hsk/sources/` และ `docs/references/hsk/extracts/`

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
