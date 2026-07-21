-- ============================================================
-- 002_populate_members_and_tasks.sql
-- ============================================================

-- 1. ล้างและใส่ข้อมูลสมาชิกจริงทั้ง 17 คน ตาม PDF หน้า 18
DELETE FROM group_members;

INSERT INTO group_members (group_id, name, role, sort_order) VALUES
  -- กลุ่ม 1: การทักทายและแนะนำตัว
  ('group-1', 'พงศ์เทพ ลุงหย่า (อุ้ม)', 'Content Owner', 1),
  ('group-1', 'ภัทรดนัย แก้วจัน (พี)', 'Developer', 2),
  ('group-1', 'เสกสรรณ์ ชายกวินภพ (แอด)', 'QA', 3),

  -- กลุ่ม 2: ครอบครัวและชีวิตประจำวัน
  ('group-2', 'จตุพล หัวนา (ปาล์ม)', 'Content Owner', 1),
  ('group-2', 'นภดล ชัยยา (หนึ่ง)', 'Developer', 2),
  ('group-2', 'ทยากร อินตานอน (เคเบิ้ล)', 'QA', 3),

  -- กลุ่ม 3: ช้อปปิ้ง อาหาร และร้านค้า
  ('group-3', 'ศุภกร เปรมมะโน (โก้)', 'Content Owner', 1),
  ('group-3', 'พิสิษฐ์พงษ์ บุญเรือง (อาร์ม)', 'Developer (Frontend / Deploy)', 2),
  ('group-3', 'เพชรระพีพัฒน์ นันตรัตน์ (เพชร)', 'QA', 3),

  -- กลุ่ม 4: เวลา วันที่ และการนัดหมาย
  ('group-4', 'ณัฐฐ์ณนน โพธิ์อัมพล (ณนน)', 'Content Owner', 1),
  ('group-4', 'อัมรินทร์ ทองคำ (เอม)', 'Developer', 2),
  ('group-4', 'ศุภกิจ กิติทรัพย์ (คิว)', 'Developer', 3),
  ('group-4', 'อมรา อิศระภักดี (นิว)', 'QA', 4),

  -- กลุ่ม 5: การเดินทางและสถานที่
  ('group-5', 'วีรภัทร สมนะ (น้ำ)', 'Content Owner', 1),
  ('group-5', 'วีราพงศ์ ธรรมใจ (ปอน)', 'Developer', 2),
  ('group-5', 'พสิษฐ์ ประวรรณ (ซี)', 'Developer', 3),
  ('group-5', 'กฤษณะ พร้มโยธา (ต้า)', 'QA', 4);


-- 2. ใส่ Tasks สำหรับกลุ่ม 3 เพื่อทดสอบแถบความคืบหน้า (Progress Bar)
DELETE FROM group_tasks WHERE group_id = 'group-3';

INSERT INTO group_tasks (group_id, title, owner, status, due_label, sort_order) VALUES
  ('group-3', 'เตรียมคำศัพท์และบทเรียนจากหนังสือ HSK1-3', 'โก้', 'done', 'สัปดาห์ที่ 2', 1),
  ('group-3', 'เตรียมโครงสร้างไวยากรณ์และบทสนทนา', 'โก้ / เพชร', 'done', 'สัปดาห์ที่ 2', 2),
  ('group-3', 'พัฒนา Frontend และออกแบบเว็บส่วนกลาง (Central Hub)', 'อาร์ม', 'in_progress', 'สัปดาห์ที่ 3', 3),
  ('group-3', 'ทำแบบทดสอบ (Quiz) และแบบฝึกคำศัพท์ประจำธีม', 'เพชร', 'todo', 'สัปดาห์ที่ 3', 4),
  ('group-3', 'บันทึก prompt การใช้ AI และเขียนรายงานโครงการ', 'ทุกคน', 'in_progress', 'ตลอดโครงการ', 5),
  ('group-3', 'ทดสอบและ Deploy ผ่านระบบ Docker Compose', 'อาร์ม', 'todo', 'สัปดาห์ที่ 6', 6);


-- 3. ล้างเนื้อหาเดิมของ hsk1-l10 เพื่อความเสถียร (กรณีรันซ้ำ)
DELETE FROM vocabulary WHERE lesson_id = 'hsk1-l10';
DELETE FROM grammar_points WHERE lesson_id = 'hsk1-l10';
DELETE FROM dialogues WHERE lesson_id = 'hsk1-l10';
DELETE FROM quiz_questions WHERE lesson_id = 'hsk1-l10';

-- 4. Seed คำศัพท์ HSK1 บทที่ 10 "这儿的苹果真便宜！"
INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order) VALUES
  ('hsk1-l10', '苹果', 'píngguǒ', 'แอปเปิ้ล', '我买了一些苹果。 (ฉันซื้อแอปเปิ้ลมาบ้างแล้ว)', 1),
  ('hsk1-l10', '便宜', 'piányi', 'ถูก (ราคา)', '这儿的苹果真便宜！ (แอปเปิ้ลที่นี่ถูกจริงๆ!)', 2),
  ('hsk1-l10', '多少', 'duōshao', 'เท่าไหร่', '这儿的苹果多少钱一斤？ (แอปเปิ้ลที่นี่ครึ่งกิโลละเท่าไหร่?)', 3),
  ('hsk1-l10', '钱', 'qián', 'เงิน / ราคา', '这个多少钱？ (อันนี้ราคาเท่าไหร่ครับ?)', 4),
  ('hsk1-l10', '斤', 'jīn', 'จิน (หน่วยชั่งน้ำหนักจีน = 500 กรัม)', '苹果三块钱一斤。 (แอปเปิ้ลสามหยวนต่อครึ่งกิโล)', 5),
  ('hsk1-l10', '太...了', 'tài...le', '...เกินไปแล้ว (บอกระดับ)', '太贵了！ (แพงเกินไปแล้ว!)', 6);

-- 5. Seed ไวยากรณ์ HSK1 บทที่ 10
INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order) VALUES
  ('hsk1-l10', '太 + Adj + 了', 'ใช้แสดงความคิดเห็นหรือความรู้สึกว่าสิ่งนั้นมีระดับที่สูงเกินไป มักใช้พูดในเชิงบ่น/ไม่พอใจ หรือชื่นชมเป็นคำอุทาน', '这个苹果太贵了！ (แอปเปิ้ลลูกนี้แพงเกินไปแล้ว!) | 太好了！ (ดีมากเลย!)', 1),
  ('hsk1-l10', 'Noun + 多少钱 + (Measure Noun) ?', 'โครงสร้างถามราคาของสิ่งของ โดยใส่หน่วยชั่ง/ตวงท้ายประโยคเพื่อระบุปริมาณที่ต้องการถามราคา', '苹果多少钱一斤？ (แอปเปิ้ลครึ่งกิโลละเท่าไหร่?)', 2);

-- 6. Seed บทสนทนา HSK1 บทที่ 10
INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order) VALUES
  ('hsk1-l10', 'A', '你好，苹果多少钱一斤？', 'Nǐ hǎo, píngguǒ duōshao qián yī jīn?', 'สวัสดีครับ แอปเปิ้ลครึ่งกิโลกรัมละเท่าไหร่ครับ?', 1),
  ('hsk1-l10', 'B', '苹果三块钱一斤。', 'Píngguǒ sān kuài qián yī jīn.', 'แอปเปิ้ลสามหยวนต่อครึ่งกิโลครับ', 2),
  ('hsk1-l10', 'A', '太贵了！便宜一点儿吧。', 'Tài guì le! Piányi yīdiǎnr ba.', 'แพงเกินไปแล้ว! ถูกลงหน่อยสิครับ', 3),
  ('hsk1-l10', 'B', '那两块五一斤吧。', 'Nà liǎng kuài wǔ yī jīn ba.', 'งั้นสองหยวนห้าสิบ (2.5 หยวน) ต่อครึ่งกิโลละกันครับ', 4),
  ('hsk1-l10', 'A', '行，我要三斤。', 'Xíng, wǒ yào sān jīn.', 'ตกลงครับ ผมเอาสามจิน (กิโลครึ่ง)', 5);

-- 7. Seed ข้อสอบ (Quiz) HSK1 บทที่ 10
WITH q1 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk1-l10', 'คำว่า "苹果" (píngguǒ) หมายถึงผลไม้ชนิดใด?', 1) 
  RETURNING id
), q2 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk1-l10', 'คำว่า "便宜" (piányi) ตรงข้ามกับคำใดในภาษาจีน?', 2) 
  RETURNING id
), q3 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk1-l10', 'ประโยค "太贵了！" (tài guì le) หมายความว่าอย่างไร?', 3) 
  RETURNING id
)
INSERT INTO quiz_options (question_id, label, is_correct, sort_order) VALUES
  -- ตัวเลือกข้อ 1
  ((SELECT id FROM q1), 'แอปเปิ้ล', true, 1),
  ((SELECT id FROM q1), 'ส้ม', false, 2),
  ((SELECT id FROM q1), 'กล้วย', false, 3),
  ((SELECT id FROM q1), 'แตงโม', false, 4),

  -- ตัวเลือกข้อ 2
  ((SELECT id FROM q2), '贵 (guì - แพง)', true, 1),
  ((SELECT id FROM q2), '好 (hǎo - ดี)', false, 2),
  ((SELECT id FROM q2), '大 (dà - ใหญ่)', false, 3),
  ((SELECT id FROM q2), '忙 (máng - ยุ่ง)', false, 4),

  -- ตัวเลือกข้อ 3
  ((SELECT id FROM q3), 'แพงเกินไปแล้ว!', true, 1),
  ((SELECT id FROM q3), 'ถูกมากเลย!', false, 2),
  ((SELECT id FROM q3), 'อร่อยมากเลย!', false, 3),
  ((SELECT id FROM q3), 'ลาก่อน!', false, 4);
