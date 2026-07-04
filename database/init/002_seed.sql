INSERT INTO lessons (id, code, title, subtitle, theme, description, owner_note, sort_order)
VALUES
  (
    'lesson-1',
    'L1',
    'พื้นฐานการออกเสียงภาษาจีนและการเขียนอักษรจีน',
    'ฝึกพินอิน เสียงวรรณยุกต์ เส้นขีด และลำดับการเขียน',
    'Pronunciation / Character Writing',
    'บทพื้นฐานสำหรับปูระบบเสียงภาษาจีนและการเขียนอักษรจีน',
    'เติมตัวอย่างเสียง พินอิน เส้นขีด และแบบฝึกเขียน',
    1
  ),
  (
    'lesson-2',
    'L2',
    'สวัสดีครับ / ค่ะ',
    'ฝึกทักทาย บอกลา และใช้ประโยคสุภาพ',
    'Greeting / Dialogue',
    'บทสำหรับฝึกคำทักทายพื้นฐานและการเริ่มบทสนทนา',
    'เติมบทสนทนาทักทายและ quiz คำสุภาพ',
    2
  ),
  (
    'lesson-3',
    'L3',
    'บ้านคุณมีกี่คน',
    'ฝึกถามจำนวนคนในบ้านและแนะนำสมาชิกครอบครัว',
    'Family / Counting People',
    'บทสำหรับคำศัพท์ครอบครัวและโครงสร้าง “你家有几口人？”',
    'เติมผังครอบครัวและแบบฝึกถามตอบ',
    3
  ),
  (
    'lesson-4',
    'L4',
    'ตอนนี้กี่โมงแล้ว',
    'ฝึกถามและตอบเวลาเป็นภาษาจีน',
    'Time / Clock Practice',
    'บทสำหรับถามเวลาและอ่านเวลาในชีวิตประจำวัน',
    'เติมนาฬิกา interactive และ quiz เวลา',
    4
  ),
  (
    'lesson-5',
    'L5',
    'ประเทศจีนมีกี่ฤดู',
    'ฝึกคำศัพท์ฤดูกาลและสภาพอากาศ',
    'Seasons / Weather',
    'บทสำหรับเรียนรู้ฤดูกาลในประเทศจีนและคำบรรยายอากาศ',
    'เติมภาพฤดูกาลและแบบฝึกจับคู่',
    5
  ),
  (
    'lesson-6',
    'L6',
    'ห้องน้ำอยู่ที่ไหน',
    'ฝึกถามทางและคำบอกตำแหน่งพื้นฐาน',
    'Direction / Location',
    'บทสำหรับถามตำแหน่งห้องน้ำและใช้คำบอกทิศทาง',
    'เติมแผนที่จำลองและบทสนทนาถามทาง',
    6
  ),
  (
    'lesson-template',
    'TMP',
    'Template บทเรียนใหม่',
    'โครงเปล่าสำหรับคัดลอกไปใช้กับบทอื่น',
    'เลือกแนวคิดสร้างสรรค์',
    'ใช้บทนี้เป็นตัวอย่างข้อมูลตั้งต้น หากต้องเพิ่มบทใหม่ให้ copy row แล้วเปลี่ยน id/title/content',
    'รอแบ่งงานในกลุ่ม',
    99
  )
ON CONFLICT (id) DO UPDATE SET
  code = EXCLUDED.code,
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  theme = EXCLUDED.theme,
  description = EXCLUDED.description,
  owner_note = EXCLUDED.owner_note,
  sort_order = EXCLUDED.sort_order;

INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order)
VALUES
  ('lesson-1', '拼音', 'pīn yīn', 'พินอิน', '我们学习拼音。', 1),
  ('lesson-1', '声母', 'shēng mǔ', 'พยัญชนะต้น', 'b 是声母。', 2),
  ('lesson-1', '韵母', 'yùn mǔ', 'สระ / เสียงท้าย', 'a 是韵母。', 3),
  ('lesson-1', '声调', 'shēng diào', 'วรรณยุกต์', '汉语有声调。', 4),
  ('lesson-1', '汉字', 'hàn zì', 'อักษรจีน', '我写汉字。', 5),
  ('lesson-1', '笔画', 'bǐ huà', 'เส้นขีด', '这个字有五个笔画。', 6),
  ('lesson-1', '笔顺', 'bǐ shùn', 'ลำดับการเขียน', '请注意笔顺。', 7),
  ('lesson-1', '横', 'héng', 'เส้นขีดแนวนอน', '一 是横。', 8),
  ('lesson-2', '你好', 'nǐ hǎo', 'สวัสดี', '你好！', 1),
  ('lesson-2', '您好', 'nín hǎo', 'สวัสดีแบบสุภาพ', '老师，您好！', 2),
  ('lesson-2', '早上好', 'zǎo shang hǎo', 'อรุณสวัสดิ์', '早上好！', 3),
  ('lesson-2', '晚上好', 'wǎn shang hǎo', 'สวัสดีตอนเย็น', '晚上好！', 4),
  ('lesson-2', '再见', 'zài jiàn', 'ลาก่อน', '明天见，再见！', 5),
  ('lesson-2', '谢谢', 'xiè xie', 'ขอบคุณ', '谢谢你。', 6),
  ('lesson-2', '对不起', 'duì bu qǐ', 'ขอโทษ', '对不起。', 7),
  ('lesson-2', '没关系', 'méi guān xi', 'ไม่เป็นไร', '没关系。', 8),
  ('lesson-3', '家', 'jiā', 'บ้าน / ครอบครัว', '我家有四口人。', 1),
  ('lesson-3', '人', 'rén', 'คน', '你家有几口人？', 2),
  ('lesson-3', '几口人', 'jǐ kǒu rén', 'กี่คนในครอบครัว', '你家有几口人？', 3),
  ('lesson-3', '爸爸', 'bà ba', 'พ่อ', '这是我爸爸。', 4),
  ('lesson-3', '妈妈', 'mā ma', 'แม่', '这是我妈妈。', 5),
  ('lesson-3', '哥哥', 'gē ge', 'พี่ชาย', '我有一个哥哥。', 6),
  ('lesson-3', '姐姐', 'jiě jie', 'พี่สาว', '我姐姐是学生。', 7),
  ('lesson-3', '弟弟', 'dì di', 'น้องชาย', '他是我弟弟。', 8),
  ('lesson-3', '妹妹', 'mèi mei', 'น้องสาว', '她是我妹妹。', 9),
  ('lesson-4', '现在', 'xiàn zài', 'ตอนนี้', '现在几点了？', 1),
  ('lesson-4', '几点', 'jǐ diǎn', 'กี่โมง', '现在几点？', 2),
  ('lesson-4', '点', 'diǎn', 'โมง', '现在三点。', 3),
  ('lesson-4', '分', 'fēn', 'นาที', '现在三点十分。', 4),
  ('lesson-4', '半', 'bàn', 'ครึ่ง', '现在三点半。', 5),
  ('lesson-4', '上午', 'shàng wǔ', 'ตอนเช้า', '上午八点上课。', 6),
  ('lesson-4', '下午', 'xià wǔ', 'ตอนบ่าย', '下午三点见。', 7),
  ('lesson-4', '晚上', 'wǎn shang', 'ตอนเย็น / กลางคืน', '晚上七点吃饭。', 8),
  ('lesson-5', '中国', 'zhōng guó', 'ประเทศจีน', '中国有四个季节。', 1),
  ('lesson-5', '季节', 'jì jié', 'ฤดูกาล', '你喜欢哪个季节？', 2),
  ('lesson-5', '春天', 'chūn tiān', 'ฤดูใบไม้ผลิ', '春天很暖和。', 3),
  ('lesson-5', '夏天', 'xià tiān', 'ฤดูร้อน', '夏天很热。', 4),
  ('lesson-5', '秋天', 'qiū tiān', 'ฤดูใบไม้ร่วง', '秋天天气很好。', 5),
  ('lesson-5', '冬天', 'dōng tiān', 'ฤดูหนาว', '冬天很冷。', 6),
  ('lesson-5', '天气', 'tiān qì', 'อากาศ', '今天天气怎么样？', 7),
  ('lesson-5', '热', 'rè', 'ร้อน', '今天很热。', 8),
  ('lesson-5', '冷', 'lěng', 'หนาว / เย็น', '冬天很冷。', 9),
  ('lesson-6', '洗手间', 'xǐ shǒu jiān', 'ห้องน้ำ', '洗手间在哪里？', 1),
  ('lesson-6', '在', 'zài', 'อยู่ที่', '洗手间在那儿。', 2),
  ('lesson-6', '哪里', 'nǎ lǐ', 'ที่ไหน', '你在哪里？', 3),
  ('lesson-6', '这儿', 'zhè er', 'ที่นี่', '我在这儿。', 4),
  ('lesson-6', '那儿', 'nà er', 'ที่นั่น', '洗手间在那儿。', 5),
  ('lesson-6', '左边', 'zuǒ biān', 'ด้านซ้าย', '在左边。', 6),
  ('lesson-6', '右边', 'yòu biān', 'ด้านขวา', '在右边。', 7),
  ('lesson-6', '前面', 'qián miàn', 'ข้างหน้า', '在前面。', 8),
  ('lesson-6', '后面', 'hòu miàn', 'ข้างหลัง', '在后面。', 9),
  ('lesson-template', '你好', 'nǐ hǎo', 'สวัสดี', '你好！', 1),
  ('lesson-template', '谢谢', 'xiè xie', 'ขอบคุณ', '谢谢你。', 2);

INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order)
VALUES
  ('lesson-4', '现在 + 几点 + 了', 'ใช้ถามว่าตอนนี้กี่โมงแล้ว', '现在几点了？', 1),
  ('lesson-4', 'เวลา + 点 / 分', 'ใช้บอกเวลาเป็นชั่วโมงและนาที', '现在三点十分。', 2),
  ('lesson-4', '上午 / 下午 / 晚上 + เวลา', 'ใช้บอกช่วงเวลาของวัน', '下午三点见。', 3),
  ('lesson-template', 'ประธาน + กริยา + กรรม', 'โครงสร้างประโยคพื้นฐาน', '我学习中文。', 1);

INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order)
VALUES
  ('lesson-4', 'A', '现在几点了？', 'xiàn zài jǐ diǎn le?', 'ตอนนี้กี่โมงแล้ว', 1),
  ('lesson-4', 'B', '现在三点半。', 'xiàn zài sān diǎn bàn.', 'ตอนนี้สามโมงครึ่ง', 2),
  ('lesson-4', 'A', '下午几点上课？', 'xià wǔ jǐ diǎn shàng kè?', 'ตอนบ่ายเริ่มเรียนกี่โมง', 3),
  ('lesson-4', 'B', '下午四点上课。', 'xià wǔ sì diǎn shàng kè.', 'ตอนบ่ายสี่โมงเริ่มเรียน', 4),
  ('lesson-template', 'A', '你好！', 'nǐ hǎo!', 'สวัสดี', 1),
  ('lesson-template', 'B', '你好！', 'nǐ hǎo!', 'สวัสดี', 2);

WITH q AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order)
  VALUES
    ('lesson-4', '现在 แปลว่าอะไร', 1),
    ('lesson-4', 'ประโยคใดใช้ถามว่า “ตอนนี้กี่โมงแล้ว”', 2),
    ('lesson-template', '你好 แปลว่าอะไร', 1)
  RETURNING id, question
)
INSERT INTO quiz_options (question_id, label, is_correct, sort_order)
SELECT id, label, is_correct, sort_order
FROM q
CROSS JOIN LATERAL (
  VALUES
    ('ตอนนี้', question = '现在 แปลว่าอะไร', 1),
    ('ตอนเช้า', false, 2),
    ('ฤดูกาล', false, 3)
) AS options(label, is_correct, sort_order)
WHERE q.question = '现在 แปลว่าอะไร'
UNION ALL
SELECT id, label, is_correct, sort_order
FROM q
CROSS JOIN LATERAL (
  VALUES
    ('现在几点了？', question = 'ประโยคใดใช้ถามว่า “ตอนนี้กี่โมงแล้ว”', 1),
    ('洗手间在哪里？', false, 2),
    ('你想吃什么？', false, 3)
) AS options(label, is_correct, sort_order)
WHERE q.question = 'ประโยคใดใช้ถามว่า “ตอนนี้กี่โมงแล้ว”'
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

INSERT INTO project_groups (id, name, lesson_id, concept, status, sort_order)
VALUES
  ('group-1', 'กลุ่มที่ 1', 'lesson-1', 'Pronunciation / Character Writing', 'not_started', 1),
  ('group-2', 'กลุ่มที่ 2', 'lesson-2', 'Greeting / Dialogue', 'not_started', 2),
  ('group-3', 'กลุ่มที่ 3', 'lesson-3', 'Family / Counting People', 'not_started', 3),
  ('group-4', 'กลุ่มที่ 4', 'lesson-4', 'Time / Clock Practice', 'in_progress', 4),
  ('group-5', 'กลุ่มที่ 5', 'lesson-5', 'Seasons / Weather', 'not_started', 5),
  ('group-6', 'กลุ่มที่ 6', 'lesson-6', 'Direction / Location', 'not_started', 6)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  lesson_id = EXCLUDED.lesson_id,
  concept = EXCLUDED.concept,
  status = EXCLUDED.status,
  sort_order = EXCLUDED.sort_order;

INSERT INTO group_members (group_id, name, role, responsibility, sort_order)
SELECT group_id, name, role, responsibility, sort_order
FROM (
  VALUES
    ('group-4', 'โก้', 'Content owner', 'รวบรวมคำศัพท์และไวยากรณ์จากหนังสือเรียน', 1),
    ('group-4', 'อาร์ม', 'Frontend / Deploy', 'ทำโครงเว็บ API Docker และ deploy', 2),
    ('group-4', 'เพชร', 'Activity owner', 'ออกแบบ quiz กิจกรรม และตรวจเนื้อหา', 3)
) AS rows(group_id, name, role, responsibility, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM group_members gm WHERE gm.group_id = rows.group_id AND gm.name = rows.name
);

INSERT INTO lesson_tasks (lesson_id, group_id, title, owner, status, due_label, sort_order)
SELECT lesson_id, group_id, title, owner, status, due_label, sort_order
FROM (
  VALUES
    ('lesson-4', 'group-4', 'เตรียมคำศัพท์จากหนังสือเรียน', 'โก้', 'doing', 'สัปดาห์ที่ 2', 1),
    ('lesson-4', 'group-4', 'เติมไวยากรณ์และบทสนทนา', 'โก้ / เพชร', 'todo', 'สัปดาห์ที่ 2', 2),
    ('lesson-4', 'group-4', 'ทำ frontend drill-down', 'อาร์ม', 'done', 'สัปดาห์ที่ 3', 3),
    ('lesson-4', 'group-4', 'ทำ quiz และกิจกรรมนัดหมาย', 'เพชร', 'todo', 'สัปดาห์ที่ 3', 4),
    ('lesson-4', 'group-4', 'บันทึก prompt และเขียนรายงาน', 'ทุกคน', 'doing', 'ตลอดโครงการ', 5),
    ('lesson-4', 'group-4', 'deploy ผ่าน Docker', 'อาร์ม', 'done', 'สัปดาห์ที่ 6', 6)
) AS rows(lesson_id, group_id, title, owner, status, due_label, sort_order)
WHERE NOT EXISTS (
  SELECT 1
  FROM lesson_tasks lt
  WHERE lt.lesson_id = rows.lesson_id
    AND lt.title = rows.title
);

INSERT INTO deployment_status (lesson_id, port, url, status, note)
VALUES
  ('lesson-4', 8101, 'http://100.87.39.1:8101', 'running', 'China-v2 prototype frontend/API/database พร้อมใช้งาน')
ON CONFLICT (lesson_id) DO UPDATE SET
  port = EXCLUDED.port,
  url = EXCLUDED.url,
  status = EXCLUDED.status,
  note = EXCLUDED.note,
  updated_at = now();
