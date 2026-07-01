INSERT INTO lessons (id, code, title, subtitle, theme, description, owner_note, sort_order)
VALUES
  (
    'lesson-4',
    'L4',
    'วันเวลาและปฏิทิน',
    'ฝึกถามวัน เวลา และการนัดหมาย',
    'Simulation นัดหมาย',
    'บทต้นแบบสำหรับกลุ่มที่ 4 ใช้เป็น frontend drill-down รอเพื่อนเติมเนื้อหาจริงจากหนังสือเรียน',
    'ให้เพื่อนคนที่ 1 เติมคำศัพท์, คนที่ 2 เติมไวยากรณ์/บทสนทนา, คนที่ 3 เติม quiz และ deploy',
    1
  ),
  (
    'lesson-template',
    'TMP',
    'Template บทเรียนใหม่',
    'โครงเปล่าสำหรับคัดลอกไปใช้กับบทอื่น',
    'เลือกแนวคิดสร้างสรรค์',
    'ใช้บทนี้เป็นตัวอย่างข้อมูลตั้งต้น หากต้องเพิ่มบทใหม่ให้ copy row แล้วเปลี่ยน id/title/content',
    'รอแบ่งงานในกลุ่ม',
    2
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order)
VALUES
  ('lesson-4', '今天', 'jīn tiān', 'วันนี้', '今天星期一。', 1),
  ('lesson-4', '明天', 'míng tiān', 'พรุ่งนี้', '明天你有空吗？', 2),
  ('lesson-4', '星期', 'xīng qī', 'สัปดาห์ / วันในสัปดาห์', '今天星期几？', 3),
  ('lesson-4', '几点', 'jǐ diǎn', 'กี่โมง', '现在几点？', 4),
  ('lesson-4', '见面', 'jiàn miàn', 'พบกัน', '我们三点见面。', 5),
  ('lesson-template', '你好', 'nǐ hǎo', 'สวัสดี', '你好！', 1),
  ('lesson-template', '谢谢', 'xiè xie', 'ขอบคุณ', '谢谢你。', 2);

INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order)
VALUES
  ('lesson-4', '今天 + 星期 + วัน', 'ใช้บอกว่าวันนี้เป็นวันอะไร', '今天星期一。', 1),
  ('lesson-4', '几点 + กริยา', 'ใช้ถามเวลาที่ทำกิจกรรม', '你几点上课？', 2),
  ('lesson-4', '我们 + เวลา + 见面', 'ใช้สำหรับนัดหมายเวลาเจอกัน', '我们三点见面。', 3),
  ('lesson-template', 'ประธาน + กริยา + กรรม', 'โครงสร้างประโยคพื้นฐาน', '我学习中文。', 1);

INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order)
VALUES
  ('lesson-4', 'A', '今天星期几？', 'jīn tiān xīng qī jǐ?', 'วันนี้วันอะไร', 1),
  ('lesson-4', 'B', '今天星期一。', 'jīn tiān xīng qī yī.', 'วันนี้วันจันทร์', 2),
  ('lesson-4', 'A', '我们几点见面？', 'wǒ men jǐ diǎn jiàn miàn?', 'พวกเราพบกันกี่โมง', 3),
  ('lesson-4', 'B', '三点见面。', 'sān diǎn jiàn miàn.', 'พบกันสามโมง', 4),
  ('lesson-template', 'A', '你好！', 'nǐ hǎo!', 'สวัสดี', 1),
  ('lesson-template', 'B', '你好！', 'nǐ hǎo!', 'สวัสดี', 2);

WITH q AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order)
  VALUES
    ('lesson-4', '今天 แปลว่าอะไร', 1),
    ('lesson-4', 'ประโยคใดใช้ถามว่า “กี่โมง”', 2),
    ('lesson-template', '你好 แปลว่าอะไร', 1)
  RETURNING id, question
)
INSERT INTO quiz_options (question_id, label, is_correct, sort_order)
SELECT id, label, is_correct, sort_order
FROM q
CROSS JOIN LATERAL (
  VALUES
    ('วันนี้', question = '今天 แปลว่าอะไร', 1),
    ('พรุ่งนี้', false, 2),
    ('เมื่อวาน', false, 3)
) AS options(label, is_correct, sort_order)
WHERE q.question = '今天 แปลว่าอะไร'
UNION ALL
SELECT id, label, is_correct, sort_order
FROM q
CROSS JOIN LATERAL (
  VALUES
    ('现在几点？', question = 'ประโยคใดใช้ถามว่า “กี่โมง”', 1),
    ('你叫什么名字？', false, 2),
    ('你是哪国人？', false, 3)
) AS options(label, is_correct, sort_order)
WHERE q.question = 'ประโยคใดใช้ถามว่า “กี่โมง”'
UNION ALL
SELECT id, label, is_correct, sort_order
FROM q
CROSS JOIN LATERAL (
  VALUES
    ('สวัสดี', question = '你好 แปลว่าอะไร', 1),
    ('ขอบคุณ', false, 2),
    ('ลาก่อน', false, 3)
) AS options(label, is_correct, sort_order)
WHERE q.question = '你好 แปลว่าอะไร';

