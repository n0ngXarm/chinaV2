# UNIT_3_2: รายละเอียดบท HSK1 L10 ที่ seed แล้ว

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

## ข้อมูลที่ seed แล้วใน `hsk1-l10`

- vocabulary: 苹果, 便宜, 多少, 钱, 斤, 太...了
- grammar: `太 + Adj + 了`, `Noun + 多少钱 + (Measure Noun) ?`
- dialogue: ตัวอย่างซื้อแอปเปิ้ล ถามราคา ต่อราคา และสั่งซื้อ
- quiz: 3 ข้อ พร้อมตัวเลือกและคำตอบที่ถูกต้อง

จุดนี้เป็นตัวอย่าง pattern สำหรับบทอื่น: ล้างข้อมูลของ lesson ก่อน insert ใหม่ แล้วเติม vocabulary, grammar, dialogue และ quiz ตาม schema เดียวกัน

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
