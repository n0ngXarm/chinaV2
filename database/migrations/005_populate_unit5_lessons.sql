-- Migration: 005_populate_unit5_lessons
-- Re-maps and seeds details for HSK2 Lesson 13, 14, and 15 (Group 5)

-- 1. Re-map lessons in group_lessons table
DELETE FROM group_lessons WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');
INSERT INTO group_lessons (group_id, lesson_id, sort_order) VALUES
  ('group-5', 'hsk2-l13', 13),
  ('group-5', 'hsk2-l14', 14),
  ('group-5', 'hsk2-l15', 15);

-- 2. Clear any existing detail data for these lessons to prevent duplicates
DELETE FROM vocabulary WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');
DELETE FROM grammar_points WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');
DELETE FROM dialogues WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');
DELETE FROM quiz_questions WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');

-- 3. Seed Vocabulary for Lesson 13 (我们爱上中文课)
INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order) VALUES
  ('hsk2-l13', '新年', 'xīnnián', 'ปีใหม่', '时间过得真快，新年就要到了。 (เวลาผ่านไปเร็วมาก ปีใหม่ใกล้จะถึงแล้ว)', 1),
  ('hsk2-l13', '教', 'jiāo', 'สอน', '这一年王老师教我们中文。 (ปีนี้คุณครูหวังสอนภาษาจีนพวกเรา)', 2),
  ('hsk2-l13', '花', 'huā', 'ดอกไม้', '王老师非常喜欢花。 (คุณครูหวังชอบดอกไม้มาก)', 3),
  ('hsk2-l13', '希望', 'xīwàng', 'หวัง / ความหวัง', '希望你新年快乐！ (หวังว่าคุณจะมีความสุขในวันปีใหม่!)', 4),
  ('hsk2-l13', '礼物', 'lǐwù', 'ของขวัญ', '我们给她准备个新年礼物吧。 (พวกเราเตรียมของขวัญปีใหม่ให้เธอกันเถอะ)', 5),
  ('hsk2-l13', '准备', 'zhǔnbèi', 'เตรียม', '你在准备什么礼物呢？ (คุณกำลังเตรียมของขวัญอะไรอยู่เหรอ)', 6),
  ('hsk2-l13', '送', 'sòng', 'มอบให้ / ส่ง', '我想送给她一束花。 (ฉันอยากมอบดอกไม้ให้เธอสักช่อ)', 7);

-- 4. Seed Grammar Points for Lesson 13
INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order) VALUES
  ('hsk2-l13', '双宾语句 (2)', 'โครงสร้างประโยคที่มีกรรมสองตัว (กรรมรองที่เป็นบุคคล + กรรมตรงที่เป็นสิ่งของ) ตามหลังคำกริยา เช่น 教 (สอน), 送 (มอบให้), 借 (ยืม)', '王老师教我们中文。 (คุณครูหวังสอนภาษาจีนพวกเรา) | 我送她新年礼物。 (ฉันมอบของขวัญปีใหม่ให้เธอ)', 1),
  ('hsk2-l13', '比较句 (7) & (8)', 'ประโยคเปรียบเทียบที่ใช้คำคุณศัพท์หรือกริยาแสดงระดับความแตกต่าง โดยมักใช้คำบอกระดับ เช่น 更 (ยิ่งขึ้น/กว่า) หรือ ยัง (ยัง...กว่า) ในประโยคเปรียบเทียบ', '她比以前教得更好。 (เธอสอนได้ดียิ่งขึ้นกว่าแต่ก่อน) | 他的中文比我还好。 (ภาษาจีนของเขาดียิ่งกว่าฉันเสียอีก)', 2);

-- 5. Seed Dialogues for Lesson 13
INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order) VALUES
  ('hsk2-l13', '白佳月', '时间过得真快啊！新年就要到了。', 'Shíjiān guò de zhēn kuài a! Xīnnián jiùyào dào le.', 'เวลาผ่านไปเร็วมากเลย! ปีใหม่ใกล้จะถึงแล้ว', 1),
  ('hsk2-l13', '陈天中', '这一年王老师教我们中文，每天工作都很累。', 'Zhè yī nián Wáng lǎoshī jiào wǒmen Zhōngwén, měitiān gōngzuò dōu hěn lèi.', 'ปีนี้ทั้งปีคุณครูหวังสอนภาษาจีนพวกเรา ทุกๆ วันทำงานเหนื่อยมากเลย', 2),
  ('hsk2-l13', '白佳月', '是啊。她教得很好。因为她，我们都非常爱上中文课。', 'Shì a. Tā jiào de hěn hǎo. Yīnwèi tā, wǒmen dōu fēicháng ài shàng Zhōngwén kè.', 'ใช่แล้วล่ะ เธอสอนดีมากเลย เพราะเธอ พวกเราทุกคนจึงชอบเรียนวิชาภาษาจีนมาก', 3),
  ('hsk2-l13', '陈天中', '我们给她准备个新年礼物吧。你觉得送给她什么好呢？', 'Wǒmen gěi tā zhǔnbèi ge xīnnián lǐwù ba. Nǐ juéde sòng gěi tā shénme hǎo ne?', 'พวกเราเตรียมของขวัญปีใหม่ให้เธอกันเถอะ คุณคิดว่ามอบอะไรให้เธอดีล่ะ?', 4),
  ('hsk2-l13', '白佳月', '王老师喜欢花，就送给她花吧。', 'Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba.', 'คุณครูหวังชอบดอกไม้ งั้นพวกเรามอบดอกไม้ให้เธอกันเถอะ', 5),
  ('hsk2-l13', '陈天中', '那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。', 'Nà wǒmen qù huādiàn kànkan, xiànzài mǎi huā de rén duō, xīwàng huādiàn hái yǒu piàoliang de huā.', 'งั้นพวกเราไปดูที่ร้านดอกไม้กัน ตอนนี้คนซื้อดอกไม้เยอะ หวังว่าที่ร้านดอกไม้จะยังมีดอกไม้สวยๆ เหลืออยู่นะ', 6);

-- 6. Seed Quiz for Lesson 13
WITH q13_1 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l13', 'คำว่า "新年" (xīnnián) ตรงกับความหมายใดในภาษาไทย?', 1) 
  RETURNING id
), q13_2 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l13', 'จากประโยค "王老师教我们中文" คำใดคือ "กรรมรอง" (Indirect Object)?', 2) 
  RETURNING id
), q13_3 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l13', 'ประโยค "新年就要到了" หมายความว่าอย่างไร?', 3) 
  RETURNING id
)
INSERT INTO quiz_options (question_id, label, is_correct, sort_order) VALUES
  ((SELECT id FROM q13_1), 'วันปีใหม่', true, 1),
  ((SELECT id FROM q13_1), 'วันเกิด', false, 2),
  ((SELECT id FROM q13_1), 'วันครู', false, 3),
  ((SELECT id FROM q13_1), 'วันคริสต์มาส', false, 4),

  ((SELECT id FROM q13_2), '我们 (พวกเรา)', true, 1),
  ((SELECT id FROM q13_2), '王老师 (ครูหวัง)', false, 2),
  ((SELECT id FROM q13_2), '教 (สอน)', false, 3),
  ((SELECT id FROM q13_2), '中文 (ภาษาจีน)', false, 4),

  ((SELECT id FROM q13_3), 'ปีใหม่ใกล้จะถึงแล้ว', true, 1),
  ((SELECT id FROM q13_3), 'ปีใหม่เพิ่งผ่านไป', false, 2),
  ((SELECT id FROM q13_3), 'ไม่มีวันปีใหม่', false, 3),
  ((SELECT id FROM q13_3), 'อยากให้ถึงวันปีใหม่เร็วๆ', false, 4);


-- 7. Seed Vocabulary for Lesson 14 (一个人过年多没意思啊)
INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order) VALUES
  ('hsk2-l14', '过年', 'guò nián', 'ฉลองปีใหม่ / ผ่านวันปีใหม่', '今年春节你想在哪里过年？ (ตรุษจีนปีนี้คุณอยากไปฉลองปีใหม่ที่ไหน?)', 1),
  ('hsk2-l14', '没意思', 'méi yìsi', 'น่าเบื่อ / ไม่มีรสชาติ', '一个人过年多没意思啊！ (ฉลองปีใหม่คนเดียวช่างน่าเบื่อจริงๆ!)', 2),
  ('hsk2-l14', '站', 'zhàn', 'ยืน / สถานี', '门口站着一个人。 (มีคนยืนอยู่ตรงประตู)', 3),
  ('hsk2-l14', '包', 'bāo', 'ห่อ / ทำ(เกี๊ยว)', '我们今晚一起包饺子吧。 (พวกเรามาห่อเกี๊ยวด้วยกันเย็นนี้เถอะ)', 4),
  ('hsk2-l14', '饺子', 'jiǎozi', 'เกี๊ยวจีน', '中国人过年常常吃饺子。 (คนจีนมักจะกินเกี๊ยวตอนฉลองปีใหม่)', 5),
  ('hsk2-l14', '意思', 'yìsi', 'ความหมาย / ความน่าสนใจ', 'this-word-means-what? (คำนี้หมายความว่าอย่างไร?)', 6),
  ('hsk2-l14', '决定', 'juédìng', 'ตัดสินใจ', '我决定留下来工作。 (ฉันตัดสินใจที่จะอยู่ทำงานต่อ)', 7);

-- 8. Seed Grammar Points for Lesson 14
INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order) VALUES
  ('hsk2-l14', '存现句 (2)', 'ประโยคบอกการดำรงอยู่หรือปรากฏขึ้นของคนหรือสิ่งของในสถานที่หนึ่งๆ โครงสร้าง: สถานที่ + คำกริยา + 着/了 + คน/สิ่งของ', '桌子上放着很多饺子。 (บนโต๊ะมีเกี๊ยววางอยู่มากมาย) | 门口站着一个女学生。 (มีนักเรียนหญิงคนหนึ่งยืนอยู่ตรงประตู)', 1),
  ('hsk2-l14', '复合趋向补语', 'คำบอกทิศทางแบบประสมที่ต่อท้ายกริยา เพื่อระบุทิศทางของการกระทำที่ละเอียดขึ้น เช่น 进、出、回、过、起、上、下 ร่วมกับ 来 หรือ 去', '我买回来很多肉和白菜。 (ฉันซื้อเนื้อสัตว์และผักกาดขาวกลับมาเยอะเลย) | 他从教室里走出来了。 (เขาเดินออกมาจากห้องเรียนแล้ว)', 2),
  ('hsk2-l14', '多 + Adj + 啊', 'โครงสร้างประโยคอุทานเพื่อเน้นย้ำระดับความรู้สึกหรือลักษณะของสิ่งนั้นว่ามากเป็นพิเศษ', '这儿多漂亮啊！ (ที่นี่สวยงามมากเลยนะ!) | 一个人过年多没意思啊！ (ฉลองปีใหม่คนเดียวช่างน่าเบื่อจริงๆ!)', 3);

-- 9. Seed Dialogues for Lesson 14
INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order) VALUES
  ('hsk2-l14', '王一飞', '姐，今年春节你回学校吗？', 'Jiě, jīnnián chūnjié nǐ huí xuéxiào ma?', 'พี่ครับ ตรุษจีนปีนี้พี่จะกลับไปโรงเรียนไหมครับ?', 1),
  ('hsk2-l14', '王一雪', '我不回去了。我想留在这里过年。', 'Wǒ bù huíqu le. Wǒ xiǎng liú zài zhèlǐ guònián.', 'พี่ไม่กลับแล้วล่ะ พี่อยากอยู่ฉลองปีใหม่ที่นี่', 2),
  ('hsk2-l14', '王一飞', '留在这儿？一个人过年多没意思啊！', 'Liú zài zhèr? Yīgè rén guònián duō méi yìsi a!', 'อยู่ที่นี่เหรอครับ? ฉลองปีใหม่คนเดียวช่างน่าเบื่อจริงๆ เลย!', 3),
  ('hsk2-l14', '王一雪', '没关系，刘明和杨同乐也留在这里，我们决定一起过年。', 'Méi guānxi, Liú Míng hé Yáng Tónglè yě liú zài zhèlǐ, wǒmen juédìng yīqǐ guònián.', 'ไม่เป็นไรหรอก หลิวมิงกับหยางถงเล่อก็อยู่ที่นี่เหมือนกัน พวกเราตัดสินใจจะฉลองด้วยกัน', 4),
  ('hsk2-l14', '王一飞', '太好了！那你们打算做什么？', 'Tài hǎo le! Nà nǐmen dǎsuàn zuò shénme?', 'ดีจังเลยครับ! แล้วพวกพี่วางแผนจะทำอะไรกันล่ะ?', 5),
  ('hsk2-l14', '王一雪', '我们打算一起包饺子。你看，我买回来很多肉和白菜，桌子上也放着包饺子的工具呢。', 'Wǒmen dǎsuàn yīqǐ bāo jiǎozi. Nǐ kàn, wǒ mǎi huílái hěn duō ròu hé báicài, zhuōzi shàng yě fàng zhe bāo jiǎozi de gōngjù ne.', 'พวกเราวางแผนจะห่อเกี๊ยวด้วยกันน่ะ ดูสิ พี่ซื้อเนื้อสัตว์กับผักกาดขาวกลับมาเพียบเลย บนโต๊ะก็มีอุปกรณ์ห่อเกี๊ยววางอยู่ด้วยนะ', 6);

-- 10. Seed Quiz for Lesson 14
WITH q14_1 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l14', 'คำว่า "没意思" (méi yìsi) แปลว่าอะไร?', 1) 
  RETURNING id
), q14_2 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l14', 'ประโยคใดต่อไปนี้เป็นโครงสร้าง "ประโยคบอกการดำรงอยู่" (Existential Sentence)?', 2) 
  RETURNING id
), q14_3 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l14', 'ในประโยค "我买回来很多肉" ส่วนใดทำหน้าที่เป็น "บทเสริมบอกทิศทางประสม" (Compound Directional Complement)?', 3) 
  RETURNING id
)
INSERT INTO quiz_options (question_id, label, is_correct, sort_order) VALUES
  ((SELECT id FROM q14_1), 'น่าเบื่อ / ไม่มีรสชาติ', true, 1),
  ((SELECT id FROM q14_1), 'สนุกสนาน', false, 2),
  ((SELECT id FROM q14_1), 'ยากมาก', false, 3),
  ((SELECT id FROM q14_1), 'มีความสุข', false, 4),

  ((SELECT id FROM q14_2), '桌子上放着饺子。 (บนโต๊ะมีเกี๊ยววางอยู่)', true, 1),
  ((SELECT id FROM q14_2), '我今天去买肉。 (วันนี้ฉันไปซื้อเนื้อสัตว์)', false, 2),
  ((SELECT id FROM q14_2), '老师教我们中文。 (คุณครูสอนภาษาจีนพวกเรา)', false, 3),
  ((SELECT id FROM q14_2), '他是我的好朋友。 (เขาเป็นเพื่อนที่ดีของฉัน)', false, 4),

  ((SELECT id FROM q14_3), '回来 (huílái)', true, 1),
  ((SELECT id FROM q14_3), '买 (mǎi)', false, 2),
  ((SELECT id FROM q14_3), '肉 (ròu)', false, 3),
  ((SELECT id FROM q14_3), '很多 (hěnduō)', false, 4);


-- 11. Seed Vocabulary for Lesson 15 (我想再去一次中国)
INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order) VALUES
  ('hsk2-l15', '旅游', 'lǚyóu', 'ท่องเที่ยว', '我很喜欢去别的地方旅游。 (ฉันชอบไปท่องเที่ยวที่เมืองอื่นมากๆ)', 1),
  ('hsk2-l15', '次', 'cì', 'ครั้ง (บอกจำนวนครั้งของกริยา)', '我以前去过一次中国。 (เมื่อก่อนฉันเคยไปประเทศจีนมาครั้งหนึ่ง)', 2),
  ('hsk2-l15', '遍', 'biàn', 'ครั้ง (รอบตั้งแต่เริ่มต้นจนจบ)', '请把这篇课文读两遍。 (กรุณาอ่านบทเรียนนี้สองรอบ)', 3),
  ('hsk2-l15', '出国', 'chū guó', 'ไปต่างประเทศ', '他下个月打算出国旅游。 (เดือนหน้าเขาวางแผนจะไปเที่ยวต่างประเทศ)', 4),
  ('hsk2-l15', '门票', 'ménpiào', 'ตั๋วผ่านประตู / บัตรเข้าชม', '故宫的门票贵不贵？ (ตั๋วเข้าชมพระราชวังต้องห้ามแพงไหม?)', 5),
  ('hsk2-l15', '姓名', 'xìngmíng', 'ชื่อและนามสกุล', '请在纸上写你的姓名。 (กรุณาเขียนชื่อ-นามสกุลของคุณลงบนกระดาษ)', 6),
  ('hsk2-l15', '打算', 'dǎsuàn', 'วางแผน / ตั้งใจ', '你明天打算做什么？ (พรุ่งนี้คุณวางแผนจะทำอะไร?)', 7);

-- 12. Seed Grammar Points for Lesson 15
INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order) VALUES
  ('hsk2-l15', '动量补语 (Complement of Frequency)', 'คำบอกจำนวนครั้งที่เกิดการกระทำขึ้น โดยใช้ 次 (เน้นจำนวนครั้งทั่วไป) หรือ 遍 (เน้นจำนวนรอบตั้งแต่เริ่มจนจบกระบวนการ) โครงสร้าง: 动词 + 动量词 (+ 宾语)', '我去过一次北京。 (ฉันเคยไปปักกิ่งมาหนึ่งครั้ง) | 这本小说我读了三遍。 (นิยายเล่มนี้ฉันอ่านจบไปแล้วสามรอบ)', 1),
  ('hsk2-l15', '"有"字句 (2) - Comparison with 没有', 'ประโยคเปรียบเทียบในรูปปฏิเสธโดยใช้ "没有" แสดงความหมายว่า A ไม่เท่ากับ B ในแง่ของคุณลักษณะหรือระดับ. โครงสร้าง: A + 没有 + B + Adj', '西安的冬天没有北京冷。 (ฤดูหนาวของซีอานไม่หนาวเท่าปักกิ่ง) | 我的中文没有他好。 (ภาษาจีนของฉันไม่เก่งเท่าเขา)', 2);

-- 13. Seed Dialogues for Lesson 15
INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order) VALUES
  ('hsk2-l15', '刘明', '杨同乐，你以前去过中国吗？', 'Yáng Tónglè, nǐ yǐqián qùguo Zhōngguó ma?', 'หยางถงเล่อ คุณเคยไปประเทศจีนมาก่อนไหมครับ?', 1),
  ('hsk2-l15', '杨同乐', '去过。去年我去过一次北京和上海。', 'Qùguo. Qùnián wǒ qùguo yīcì Běijīng hé Shànghǎi.', 'เคยครับ ปีที่แล้วผมเคยไปปักกิ่งและเซี่ยงไฮ้มาหนึ่งครั้ง', 2),
  ('hsk2-l15', '刘明', '你觉得那里怎么样？', 'Nǐ juéde nàlǐ zěnmeyàng?', 'คุณคิดว่าที่นั่นเป็นอย่างไรบ้างครับ?', 3),
  ('hsk2-l15', '杨同乐', '非常有意思！虽然时间很短，但我学到了很多。我想再去一次中国。', 'Fēicháng yǒu yìsi! Suīrán shíjiān hěn duǎn, dàn wǒ xuédào le hěnduō. Wǒ xiǎng zài qù yīcì Zhōngguó.', 'น่าสนใจมากเลยครับ! แม้ว่าเวลาจะสั้นมาก แต่ผมก็ได้เรียนรู้อะไรเยอะเลย ผมอยากไปประเทศจีนอีกสักครั้ง', 4),
  ('hsk2-l15', '刘明', '听说西安的历史很有名，你打算去那里看看吗？', 'Tīngshuō Xī''ān de lìshǐ hěn yǒumíng, nǐ dǎsuàn qù nàlǐ kànkan ma?', 'ได้ยินมาว่าประวัติศาสตร์ของซีอานมีชื่อเสียงมาก คุณวางแผนจะไปดูที่นั่นบ้างไหมครับ?', 5),
  ('hsk2-l15', '杨同乐', '是的。不过西安的冬天没有北京冷，我想秋天去，那里的门票也不贵。', 'Sì de. Bùguò Xī''ān de dōngtiān méiyǒu Běijīng lěng, wǒ xiǎng qiūtiān qù, nàlǐ de ménpiào yě bú guì.', 'ใช่ครับ แต่ฤดูหนาวของซีอานไม่หนาวเท่าปักกิ่ง ผมเลยอยากไปช่วงฤดูใบไม้ร่วง ตั๋วเข้าชมที่นั่นก็ไม่แพงด้วย', 6);

-- 14. Seed Quiz for Lesson 15
WITH q15_1 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l15', 'คำลักษณนาม "次" (cì) กับ "遍" (biàn) แตกต่างกันอย่างไร?', 1) 
  RETURNING id
), q15_2 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l15', 'ประโยค "西安的冬天没有北京冷" มีความหมายตรงกับข้อใด?', 2) 
  RETURNING id
), q15_3 AS (
  INSERT INTO quiz_questions (lesson_id, question, sort_order) 
  VALUES ('hsk2-l15', 'คำศัพท์ในข้อใดแปลว่า "ท่องเที่ยว" (To Travel)?', 3) 
  RETURNING id
)
INSERT INTO quiz_options (question_id, label, is_correct, sort_order) VALUES
  ((SELECT id FROM q15_1), '"遍" เน้นกระบวนการทำตั้งแต่ต้นจนจบ ส่วน "次" บอกจำนวนครั้งทั่วไป', true, 1),
  ((SELECT id FROM q15_1), '"次" เน้นรอบตั้งแต่ต้นจนจบ ส่วน "遍" บอกจำนวนครั้งทั่วไป', false, 2),
  ((SELECT id FROM q15_1), 'ทั้งสองคำใช้เหมือนกันทุกประการและแทนกันได้ตลอด', false, 3),
  ((SELECT id FROM q15_1), '"次" ใช้เฉพาะกับเวลาที่ทำอาหารเท่านั้น', false, 4),

  ((SELECT id FROM q15_2), 'ฤดูหนาวของซีอานไม่หนาวเท่าปักกิ่ง', true, 1),
  ((SELECT id FROM q15_2), 'ฤดูหนาวของซีอานหนาวกว่าปักกิ่งมาก', false, 2),
  ((SELECT id FROM q15_2), 'ปักกิ่งไม่หนาวเท่าซีอานในช่วงฤดูหนาว', false, 3),
  ((SELECT id FROM q15_2), 'ฤดูหนาวของซีอานหนาวเท่ากับปักกิ่ง', false, 4),

  ((SELECT id FROM q15_3), '旅游 (lǚyóu)', true, 1),
  ((SELECT id FROM q15_3), '门票 (ménpiào)', false, 2),
  ((SELECT id FROM q15_3), '姓名 (xìngmíng)', false, 3),
  ((SELECT id FROM q15_3), '出国 (chū guó)', false, 4);
