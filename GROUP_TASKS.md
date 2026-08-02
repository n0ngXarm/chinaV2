# งานและความรับผิดชอบของกลุ่ม

สถานะอ้างอิงจาก source ปัจจุบัน:

- Frontend ใช้ React + Vite + Three.js และมีหน้ากลาง HuaYun สำหรับ 5 กลุ่ม
- Backend ใช้ Express + PostgreSQL และให้ API สำหรับ dashboard, groups, lessons และ quiz
- Docker Compose สร้าง frontend 6 ตัว: central hub 1 ตัว และหน้าแยกสำหรับ group 1-5
- Schema และ seed หลักครอบคลุมหนังสือ HSK1, HSK2, HSK3 รวม 48 บท
- Mapping กลุ่มกับบทเรียนครบ 5 กลุ่มแล้ว
- สมาชิกจริง 17 คนและ task ของกลุ่ม 3 อยู่ใน migration `002_populate_members_and_tasks.sql`
- เนื้อหาบทเรียนที่ seed รายละเอียดครบในตอนนี้คือ `hsk1-l10` ของกลุ่ม 3: vocabulary, grammar, dialogue, quiz
- บทอื่นมี metadata และ mapping แล้ว แต่ยังต้องเติม vocabulary/grammar/dialogue/quiz เพิ่ม


## กลุ่มที่ 1: การทักทายและแนะนำตัว

- จำนวนบทที่รับผิดชอบ: 8 บท
- บทเรียน: HSK1 L1, HSK1 L2, HSK1 L3, HSK1 L12, HSK1 L14, HSK2 L13, HSK3 L15, HSK3 L17
- สถานะข้อมูล: metadata และ mapping พร้อมแล้ว, ต้องเติมเนื้อหาบทเรียนจริง ยกเว้นบางส่วนของกลุ่ม 3 ที่เริ่ม seed แล้ว

### สมาชิกและการแบ่งบทเรียนที่รับผิดชอบ

- **พงศ์เทพ ลุงหย่า (อุ้ม)** (Content Owner): HSK1 บทเรียน 1, 2, 3
- **เสกสรรณ์ ชายกวินภพ (แอด)** (QA): HSK1 บทเรียน 12, 14 และ HSK2 บทเรียน 13
- **ภัทรดนัย แก้วจัน (พี)** (Developer): HSK3 บทเรียน 15, 17

### งานหลัก

1. ตรวจชื่อบทและหน้าอ้างอิงจาก `docs/references/hsk/sources/` และ `docs/references/hsk/extracts/`
2. เติม `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions`, `quiz_options`
3. เปิดหน้า group port ของตัวเองและตรวจว่าบทแสดงครบ
4. ทดสอบ quiz อย่างน้อย 1 บทที่มีข้อมูล
5. บันทึก prompt และแหล่งอ้างอิงที่ใช้ใน `docs/project/ai-prompt-log.md`


## กลุ่มที่ 2: ครอบครัวและชีวิตประจำวัน

- จำนวนบทที่รับผิดชอบ: 8 บท
- บทเรียน: HSK1 L4, HSK1 L5, HSK1 L8, HSK2 L6, HSK2 L14, HSK3 L3, HSK3 L13, HSK3 L18
- สถานะข้อมูล: metadata และ mapping พร้อมแล้ว, ต้องเติมเนื้อหาบทเรียนจริง ยกเว้นบางส่วนของกลุ่ม 3 ที่เริ่ม seed แล้ว

### สมาชิก

- จตุพล หัวนา (ปาล์ม): Content Owner
- นภดล ชัยยา (หนึ่ง): Developer
- ทยากร อินตานอน (เคเบิ้ล): QA

### งานหลัก

1. ตรวจชื่อบทและหน้าอ้างอิงจาก `docs/references/hsk/sources/` และ `docs/references/hsk/extracts/`
2. เติม `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions`, `quiz_options`
3. เปิดหน้า group port ของตัวเองและตรวจว่าบทแสดงครบ
4. ทดสอบ quiz อย่างน้อย 1 บทที่มีข้อมูล
5. บันทึก prompt และแหล่งอ้างอิงที่ใช้ใน `docs/project/ai-prompt-log.md`


## กลุ่มที่ 3: ช้อปปิ้ง อาหาร และร้านค้า

- จำนวนบทที่รับผิดชอบ: 8 บท
- บทเรียน: HSK1 L10, HSK1 L13, HSK2 L1, HSK2 L4, HSK2 L9, HSK2 L11, HSK3 L2, HSK3 L7
- สถานะข้อมูล: metadata และ mapping พร้อมแล้ว, ต้องเติมเนื้อหาบทเรียนจริง ยกเว้นบางส่วนของกลุ่ม 3 ที่เริ่ม seed แล้ว

### สมาชิก

- ศุภกร เปรมมะโน (โก้): Content Owner
- พิสิษฐ์พงษ์ บุญเรือง (อาร์ม): Developer (Frontend / Deploy)
- เพชรระพีพัฒน์ นันตรัตน์ (เพชร): QA

### งานหลัก

1. ตรวจชื่อบทและหน้าอ้างอิงจาก `docs/references/hsk/sources/` และ `docs/references/hsk/extracts/`
2. เติม `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions`, `quiz_options`
3. เปิดหน้า group port ของตัวเองและตรวจว่าบทแสดงครบ
4. ทดสอบ quiz อย่างน้อย 1 บทที่มีข้อมูล
5. บันทึก prompt และแหล่งอ้างอิงที่ใช้ใน `docs/project/ai-prompt-log.md`


## กลุ่มที่ 4: เวลา วันที่ และการนัดหมาย

- จำนวนบทที่รับผิดชอบ: 12 บท
- บทเรียน: HSK1 L6, HSK1 L7, HSK1 L9, HSK2 L7, HSK2 L8, HSK2 L10, HSK2 L15, HSK3 L9, HSK3 L10, HSK3 L11, HSK3 L12, HSK3 L14
- สถานะข้อมูล: metadata และ mapping พร้อมแล้ว, ต้องเติมเนื้อหาบทเรียนจริง ยกเว้นบางส่วนของกลุ่ม 3 ที่เริ่ม seed แล้ว

### สมาชิก

- ณัฐฐ์ณนน โพธิ์อัมพล (ณนน): Content Owner
- อัมรินทร์ ทองคำ (เอม): Developer
- ศุภกิจ กิติทรัพย์ (คิว): Developer
- อมรา อิศระภักดี (นิว): QA

### งานหลัก

1. ตรวจชื่อบทและหน้าอ้างอิงจาก `docs/references/hsk/sources/` และ `docs/references/hsk/extracts/`
2. เติม `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions`, `quiz_options`
3. เปิดหน้า group port ของตัวเองและตรวจว่าบทแสดงครบ
4. ทดสอบ quiz อย่างน้อย 1 บทที่มีข้อมูล
5. บันทึก prompt และแหล่งอ้างอิงที่ใช้ใน `docs/project/ai-prompt-log.md`


## กลุ่มที่ 5: การเดินทางและสถานที่

- จำนวนบทที่รับผิดชอบ: 12 บท
- บทเรียน: HSK1 L11, HSK1 L15, HSK2 L2, HSK2 L3, HSK2 L5, HSK2 L12, HSK3 L1, HSK3 L4, HSK3 L5, HSK3 L6, HSK3 L8, HSK3 L16
- สถานะข้อมูล: metadata และ mapping พร้อมแล้ว, ต้องเติมเนื้อหาบทเรียนจริง ยกเว้นบางส่วนของกลุ่ม 3 ที่เริ่ม seed แล้ว

### สมาชิก

- วีรภัทร สมนะ (น้ำ): Content Owner
- วีราพงศ์ ธรรมใจ (ปอน): Developer
- พสิษฐ์ ประวรรณ (ซี): Developer
- กฤษณะ พร้มโยธา (ต้า): QA

### งานหลัก

1. ตรวจชื่อบทและหน้าอ้างอิงจาก `docs/references/hsk/sources/` และ `docs/references/hsk/extracts/`
2. เติม `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions`, `quiz_options`
3. เปิดหน้า group port ของตัวเองและตรวจว่าบทแสดงครบ
4. ทดสอบ quiz อย่างน้อย 1 บทที่มีข้อมูล
5. บันทึก prompt และแหล่งอ้างอิงที่ใช้ใน `docs/project/ai-prompt-log.md`
