-- ============================================================
-- China-v2 Migration 008 — Canonical lesson ownership and HSK2 L13-L15
-- ============================================================
--
-- Product taxonomy sources:
--   .agent/TASKS.md
--   docs/project/group-worksheet.md
--   docs/lessons/unit-*.md
--   database/init/002_seed.sql
--
-- Learning-content source:
--   docs/references/hsk/sources/hsk2.pdf
--   SHA-256:
--     18eace170816b0a1d6c3d580bfcbe4b380fe659b2892f6b4514ec20b4f2c569d
--   Lesson 13: printed pp. 112-120 (PDF file pages 126-134)
--   Lesson 14: printed pp. 121-129 (PDF file pages 135-143)
--   Lesson 15: printed pp. 130-137 (PDF file pages 144-151)
--
-- Vocabulary is transcribed from each lesson's "New Words" boxes. Dialogues
-- and grammar examples are transcribed from the cited textbook pages. Thai
-- text is a direct translation of that source text. Quiz questions are
-- derived only from the cited vocabulary, dialogues, and grammar examples.
--
-- This finalizer intentionally runs after migrations 005 and 006. It replaces
-- their HSK2 L13-L15 rows and repairs migration 005's conflicting group map.
-- It is semantically idempotent: surrogate IDs may change, but rerunning it
-- produces the same mapping and learning rows.

\set ON_ERROR_STOP on

BEGIN;

LOCK TABLE group_lessons IN SHARE ROW EXCLUSIVE MODE;

-- Keep the canonical 48-row taxonomy in one relation inside this migration so
-- insertion and assertions use exactly the same source rows.
CREATE TEMP TABLE canonical_group_lessons (
  group_id   TEXT NOT NULL,
  lesson_id  TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  PRIMARY KEY (group_id, lesson_id),
  UNIQUE (lesson_id)
) ON COMMIT DROP;

INSERT INTO canonical_group_lessons (group_id, lesson_id, sort_order) VALUES
  ('group-1', 'hsk1-l1',  1),
  ('group-1', 'hsk1-l2',  2),
  ('group-1', 'hsk1-l3',  3),
  ('group-1', 'hsk1-l12', 4),
  ('group-1', 'hsk1-l14', 5),
  ('group-1', 'hsk2-l13', 6),
  ('group-1', 'hsk3-l15', 7),
  ('group-1', 'hsk3-l17', 8),

  ('group-2', 'hsk1-l4',  1),
  ('group-2', 'hsk1-l5',  2),
  ('group-2', 'hsk1-l8',  3),
  ('group-2', 'hsk2-l6',  4),
  ('group-2', 'hsk2-l14', 5),
  ('group-2', 'hsk3-l3',  6),
  ('group-2', 'hsk3-l13', 7),
  ('group-2', 'hsk3-l18', 8),

  ('group-3', 'hsk1-l10', 1),
  ('group-3', 'hsk1-l13', 2),
  ('group-3', 'hsk2-l1',  3),
  ('group-3', 'hsk2-l4',  4),
  ('group-3', 'hsk2-l9',  5),
  ('group-3', 'hsk2-l11', 6),
  ('group-3', 'hsk3-l2',  7),
  ('group-3', 'hsk3-l7',  8),

  ('group-4', 'hsk1-l6',  1),
  ('group-4', 'hsk1-l7',  2),
  ('group-4', 'hsk1-l9',  3),
  ('group-4', 'hsk2-l7',  4),
  ('group-4', 'hsk2-l8',  5),
  ('group-4', 'hsk2-l10', 6),
  ('group-4', 'hsk2-l15', 7),
  ('group-4', 'hsk3-l9',  8),
  ('group-4', 'hsk3-l10', 9),
  ('group-4', 'hsk3-l11', 10),
  ('group-4', 'hsk3-l12', 11),
  ('group-4', 'hsk3-l14', 12),

  ('group-5', 'hsk1-l11', 1),
  ('group-5', 'hsk1-l15', 2),
  ('group-5', 'hsk2-l2',  3),
  ('group-5', 'hsk2-l3',  4),
  ('group-5', 'hsk2-l5',  5),
  ('group-5', 'hsk2-l12', 6),
  ('group-5', 'hsk3-l1',  7),
  ('group-5', 'hsk3-l4',  8),
  ('group-5', 'hsk3-l5',  9),
  ('group-5', 'hsk3-l6',  10),
  ('group-5', 'hsk3-l8',  11),
  ('group-5', 'hsk3-l16', 12);

DELETE FROM group_lessons;

INSERT INTO group_lessons (group_id, lesson_id, sort_order)
SELECT group_id, lesson_id, sort_order
FROM canonical_group_lessons
ORDER BY group_id, sort_order;

-- The documented product taxonomy assigns every lesson to exactly one group.
-- This prevents a future migration from silently creating API duplicates.
CREATE UNIQUE INDEX IF NOT EXISTS uq_group_lessons_one_group_per_lesson
  ON group_lessons (lesson_id);

UPDATE project_groups AS g
SET lesson_count = counts.lesson_count
FROM (
  SELECT group_id, count(*)::INTEGER AS lesson_count
  FROM canonical_group_lessons
  GROUP BY group_id
) AS counts
WHERE counts.group_id = g.id;

-- Replace only the three lessons audited against the local HSK2 textbook.
DELETE FROM quiz_questions
WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');

DELETE FROM dialogues
WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');

DELETE FROM grammar_points
WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');

DELETE FROM vocabulary
WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15');

-- --------------------------------------------------------------------------
-- HSK2 Lesson 13 — 我们爱上中文课
-- New Words: printed pp. 113, 115, 117, 119 (PDF pp. 127, 129, 131, 133)
-- Examples below are sentences from printed pp. 113-119 (PDF pp. 127-133).
-- --------------------------------------------------------------------------
INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order) VALUES
  ('hsk2-l13', '新年',   'xīnnián',   'ปีใหม่',                 '时间过得真快呀！新年就要到了。 (เวลาผ่านไปเร็วจริง ๆ! ปีใหม่ใกล้จะมาถึงแล้ว)', 1),
  ('hsk2-l13', '教',     'jiāo',       'สอน',                    '这一年王老师教我们中文，每天工作都很累。 (ปีนี้อาจารย์หวังสอนภาษาจีนให้พวกเรา และทำงานเหนื่อยทุกวัน)', 2),
  ('hsk2-l13', '花',     'huā',        'ดอกไม้',                 '王老师喜欢花，就送给她花吧。 (อาจารย์หวังชอบดอกไม้ งั้นมอบดอกไม้ให้เธอกันเถอะ)', 3),
  ('hsk2-l13', '希望',   'xīwàng',     'หวัง / ความหวัง',        '希望花店还有漂亮的花。 (หวังว่าร้านดอกไม้จะยังมีดอกไม้สวย ๆ อยู่)', 4),
  ('hsk2-l13', '上面',   'shàngmiàn',  'ด้านบน / บนสิ่งนั้น',    '现在我来说，你们在本子上面写。 (ตอนนี้ฉันจะพูด พวกเธอเขียนลงบนสมุด)', 5),
  ('hsk2-l13', '洗手间', 'xǐshǒujiān', 'ห้องน้ำ',                '同学们，“洗手间”的“间”字写错了。 (นักเรียน ตัวอักษร 间 ในคำว่า 洗手间 เขียนผิดแล้ว)', 6),
  ('hsk2-l13', '里面',   'lǐmiàn',     'ด้านใน / ข้างใน',        '它的里面是“日”，不是“口”。 (ด้านในของตัวอักษรนี้คือ 日 ไม่ใช่ 口)', 7),
  ('hsk2-l13', '笔',     'bǐ',         'ขีดของตัวอักษร',         '“日”比“口”多一笔。 (ตัว 日 มีมากกว่าตัว 口 หนึ่งขีด)', 8),
  ('hsk2-l13', '可能',   'kěnéng',     'อาจ / เป็นไปได้',        '这么漂亮的本子，不可能贵一点儿吧？ (สมุดสวยขนาดนี้ เป็นไปไม่ได้ที่จะราคาแพงกว่าเพียงนิดเดียวใช่ไหม)', 9),
  ('hsk2-l13', '上网',   'shàngwǎng',  'ใช้อินเทอร์เน็ต / ออนไลน์', '我是上网买的，真没那么贵。 (ฉันซื้อทางออนไลน์ จริง ๆ แล้วไม่ได้แพงขนาดนั้น)', 10),
  ('hsk2-l13', '那样',   'nàyàng',     'อย่างนั้น / แบบนั้น',     '好，那样我们就都有新年礼物了！ (ดี แบบนั้นพวกเราก็จะมีของขวัญปีใหม่กันทั้งคู่แล้ว)', 11),
  ('hsk2-l13', '告诉',   'gàosu',      'บอก',                     '她告诉我是在网上买的。 (เธอบอกฉันว่าซื้อทางออนไลน์)', 12),
  ('hsk2-l13', '班',     'bān',        'ชั้นเรียน / ห้องเรียน',   '我们班同学也送了王老师漂亮的花。 (เพื่อนร่วมชั้นของพวกเราก็มอบดอกไม้สวย ๆ ให้อาจารย์หวัง)', 13);

-- Grammar: printed pp. 114, 116, 118 (PDF pp. 128, 130, 132).
-- Explanations translate the textbook rules;
-- every example is transcribed from the corresponding grammar box.
INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order) VALUES
  ('hsk2-l13', '双宾语句（2）', 'ประโยคกรรมสองตัวมีกริยาที่ตามด้วยกรรมสองส่วน โดยกรรมแรกมักเป็นคนและกรรมที่สองมักเป็นสิ่งของ บทนี้ใช้ 拿、送 และ 卖 ร่วมกับ 给', '王老师喜欢花，就送给她花吧。 | 她拿给我一杯水。 | 他卖给我一本中文书。', 1),
  ('hsk2-l13', '比较句（7）', 'ในประโยคเปรียบเทียบที่ใช้ 比 ให้วางวลีจำนวนและลักษณนามหลังคำคุณศัพท์เพื่อบอกความต่างที่ชัดเจน โครงสร้าง: A 比 B + คำคุณศัพท์ + จำนวน + ลักษณนาม', '今天的词比昨天多了十个。 | 姐姐比我大三岁。 | 坐飞机比坐火车快五个多小时。', 2),
  ('hsk2-l13', '比较句（8）', 'ในประโยคเปรียบเทียบที่ใช้ 比 ให้ใช้ 一点儿 หรือ 一些 หลังคำคุณศัพท์เมื่อความแตกต่างไม่มาก โครงสร้าง: A 比 B + คำคุณศัพท์ + 一点儿/一些', '比我们一起买的那个本子贵一点儿。 | 姐姐比我高一点儿。 | 那间教室比这间大一些。', 3);

-- Dialogue: Text 1, printed p. 113 (PDF p. 127).
INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order) VALUES
  ('hsk2-l13', '白家月', '时间过得真快呀！新年就要到了。', 'Shíjiān guò de zhēn kuài ya! Xīnnián jiù yào dào le.', 'เวลาผ่านไปเร็วจริง ๆ! ปีใหม่ใกล้จะมาถึงแล้ว', 1),
  ('hsk2-l13', '陈天中', '这一年王老师教我们中文，每天工作都很累。', 'Zhè yì nián Wáng lǎoshī jiāo wǒmen Zhōngwén, měitiān gōngzuò dōu hěn lèi.', 'ปีนี้อาจารย์หวังสอนภาษาจีนให้พวกเรา และทำงานเหนื่อยทุกวัน', 2),
  ('hsk2-l13', '白家月', '是啊，她教得很好。因为她，我们都非常爱上中文课。', 'Shì a, tā jiāo de hěn hǎo. Yīnwèi tā, wǒmen dōu fēicháng ài shàng Zhōngwén kè.', 'ใช่ เธอสอนได้ดีมาก เพราะเธอ พวกเราทุกคนจึงชอบเรียนวิชาภาษาจีนมาก', 3),
  ('hsk2-l13', '陈天中', '我们给她准备个新年礼物吧。你觉得送给她什么好呢？', 'Wǒmen gěi tā zhǔnbèi ge xīnnián lǐwù ba. Nǐ juéde sòng gěi tā shénme hǎo ne?', 'พวกเราเตรียมของขวัญปีใหม่ให้เธอกันเถอะ คุณคิดว่ามอบอะไรให้เธอดี', 4),
  ('hsk2-l13', '白家月', '王老师喜欢花，就送给她花吧。', 'Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba.', 'อาจารย์หวังชอบดอกไม้ งั้นมอบดอกไม้ให้เธอกันเถอะ', 5),
  ('hsk2-l13', '陈天中', '那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。', 'Nà wǒmen qù huādiàn kànkan, xiànzài mǎi huā de rén duō, xīwàng huādiàn hái yǒu piàoliang de huā.', 'งั้นพวกเราไปดูที่ร้านดอกไม้กัน ตอนนี้คนซื้อดอกไม้เยอะ หวังว่าร้านจะยังมีดอกไม้สวย ๆ อยู่', 6);

-- --------------------------------------------------------------------------
-- HSK2 Lesson 14 — 一个人过年多没意思啊
-- New Words: printed pp. 122, 124, 126, 128 (PDF pp. 136, 138, 140, 142)
-- Examples below are sentences from printed pp. 122-128 (PDF pp. 136-142).
-- --------------------------------------------------------------------------
INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order) VALUES
  ('hsk2-l14', '站',     'zhàn',      'ยืน',                         '王老师，你家楼下站着一个人。 (อาจารย์หวัง มีคนคนหนึ่งยืนอยู่ชั้นล่างบ้านคุณ)', 1),
  ('hsk2-l14', '包',     'bāo',       'กระเป๋า / ห่อ',                '那个人手里还拿着一个黑色的包。 (คนนั้นยังถือกระเป๋าสีดำอยู่ในมือ)', 2),
  ('hsk2-l14', '过年',   'guònián',   'ฉลองเทศกาลตรุษจีน',           '就要过年了，你一个人在这儿多没意思啊！ (ใกล้จะถึงตรุษจีนแล้ว คุณอยู่ที่นี่คนเดียวช่างน่าเบื่อจริง ๆ)', 3),
  ('hsk2-l14', '没意思', 'méi yìsi',  'น่าเบื่อ / ไม่น่าสนใจ',        '你一个人在这儿多没意思啊！ (คุณอยู่ที่นี่คนเดียวช่างน่าเบื่อจริง ๆ)', 4),
  ('hsk2-l14', '位',     'wèi',       'ท่าน (ลักษณนามสุภาพสำหรับคน)', '一飞，你旁边这位是？ (อี้เฟย ท่านที่อยู่ข้างคุณคือใคร)', 5),
  ('hsk2-l14', '前面',   'qiánmiàn',  'ด้านหน้า / ข้างหน้า',          '我家就在前面那个楼，有时间来玩。 (บ้านฉันอยู่ตึกข้างหน้านั้นเอง ว่าง ๆ มาเที่ยวได้นะ)', 6),
  ('hsk2-l14', '房子',   'fángzi',    'บ้าน / ที่พัก',                 '一飞，你住的房子真不错，很大，离学校也不远。 (อี้เฟย บ้านที่คุณอยู่ดีจริง ๆ ใหญ่มากและไม่ไกลจากโรงเรียน)', 7),
  ('hsk2-l14', '小孩儿', 'xiǎoháir',  'เด็ก',                          '我也帮他们家的小孩儿学中文。 (ฉันก็ช่วยเด็กบ้านเขาเรียนภาษาจีน)', 8),
  ('hsk2-l14', '女孩儿', 'nǚháir',    'เด็กผู้หญิง',                    '是个女孩儿，学得也很好。 (เป็นเด็กผู้หญิง และเรียนได้ดีมาก)', 9),
  ('hsk2-l14', '姓',     'xìng',      'แซ่ / นามสกุล',                 '我男朋友姓杨，叫杨同乐。 (แฟนของฉันแซ่หยาง ชื่อหยางถงเล่อ)', 10),
  ('hsk2-l14', '眼睛',   'yǎnjing',   'ดวงตา',                         '他高个子，大眼睛，唱歌唱得很好。 (เขาตัวสูง ตาโต และร้องเพลงได้ดี)', 11),
  ('hsk2-l14', '跳舞',   'tiàowǔ',    'เต้นรำ',                        '跳舞跳得也不错。 (เขาเต้นรำได้ไม่เลวเช่นกัน)', 12);

-- Grammar: printed pp. 123, 125, 127 (PDF pp. 137, 139, 141).
INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order) VALUES
  ('hsk2-l14', '存现句（2）', 'วาง 着 หลังกริยาเพื่อสร้างประโยคบอกการมีอยู่ วลีหน้ากริยาระบุสถานที่ ส่วนหลังมักเป็นคนหรือสิ่งของที่ไม่ชี้เฉพาะ โครงสร้าง: สถานที่ + กริยา + 着 + คน/สิ่งของ', '你家楼下站着一个人。 | 爸爸手里拿着一杯咖啡。 | 那间教室里坐着不少学生。', 1),
  ('hsk2-l14', '程度副词“多”', 'ใช้ 多 ในประโยคอุทานเพื่อแสดงระดับที่สูง', '你一个人在这儿多没意思啊！ | 我们一起去多好啊！ | 多好看啊！买这件吧。', 2),
  ('hsk2-l14', '复合趋向补语', 'ใช้ 上、下、进、出、回、过 ร่วมกับ 来/去 หรือใช้ 起来 หลังกริยาเพื่อบอกทิศทาง หากกรรมเป็นสถานที่ให้วางก่อน 来/去; หากเป็นสิ่งของวางได้ทั้งก่อนหรือหลัง 来/去', '她经常跑上来找我玩。 | 楼不高，我们走上去吧。 | 白家月从书包里找出来一个漂亮的本子。', 3);

-- Dialogue: Text 2, printed p. 124 (PDF p. 138).
INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order) VALUES
  ('hsk2-l14', '王一飞', '同乐，真是你啊！上次打电话，你说有时间过来看我，没想到这么快就来了！', 'Tónglè, zhēn shì nǐ a! Shàng cì dǎ diànhuà, nǐ shuō yǒu shíjiān guòlái kàn wǒ, méi xiǎngdào zhème kuài jiù lái le!', 'ถงเล่อ เป็นคุณจริง ๆ! ครั้งก่อนที่โทรกัน คุณบอกว่าถ้ามีเวลาจะมาเยี่ยมฉัน ไม่คิดเลยว่าจะมาเร็วขนาดนี้', 1),
  ('hsk2-l14', '杨同乐', '就要过年了，你一个人在这儿多没意思啊，所以我就早早过来了。', 'Jiù yào guònián le, nǐ yí ge rén zài zhèr duō méi yìsi a, suǒyǐ wǒ jiù zǎozǎo guòlái le.', 'ใกล้จะถึงตรุษจีนแล้ว คุณอยู่ที่นี่คนเดียวช่างน่าเบื่อจริง ๆ เพราะอย่างนั้นฉันจึงรีบมาแต่เนิ่น ๆ', 2),
  ('hsk2-l14', '王一飞', '你能来，我太高兴了！', 'Nǐ néng lái, wǒ tài gāoxìng le!', 'คุณมาได้ ฉันดีใจมาก', 3),
  ('hsk2-l14', '杨同乐', '一飞，你旁边这位是？', 'Yīfēi, nǐ pángbiān zhè wèi shì?', 'อี้เฟย ท่านที่อยู่ข้างคุณคือใคร', 4),
  ('hsk2-l14', '王一飞', '同乐，这是李文，他在我们学校学医。李文，这是我男朋友杨同乐。', 'Tónglè, zhè shì Lǐ Wén, tā zài wǒmen xuéxiào xué yī. Lǐ Wén, zhè shì wǒ nánpéngyou Yáng Tónglè.', 'ถงเล่อ นี่คือหลี่เหวิน เขาเรียนแพทย์ที่โรงเรียนของเรา หลี่เหวิน นี่คือแฟนของฉัน หยางถงเล่อ', 5),
  ('hsk2-l14', '李文', '杨同乐，很高兴认识你！', 'Yáng Tónglè, hěn gāoxìng rènshi nǐ!', 'หยางถงเล่อ ยินดีที่ได้รู้จัก', 6),
  ('hsk2-l14', '李文', '认识你我也很高兴！我家就在前面那个楼，有时间来玩。', 'Rènshi nǐ, wǒ yě hěn gāoxìng! Wǒ jiā jiù zài qiánmiàn nà ge lóu, yǒu shíjiān lái wán.', 'ฉันก็ยินดีที่ได้รู้จักคุณ บ้านฉันอยู่ตึกข้างหน้านั้นเอง ว่าง ๆ มาเที่ยวได้นะ', 7);

-- --------------------------------------------------------------------------
-- HSK2 Lesson 15 — 我想再去一次中国
-- New Words: printed pp. 131, 133, 135, 137 (PDF pp. 145, 147, 149, 151)
-- Examples below are sentences from printed pp. 131-137 (PDF pp. 145-151).
-- --------------------------------------------------------------------------
INSERT INTO vocabulary (lesson_id, hanzi, pinyin, thai, example, sort_order) VALUES
  ('hsk2-l15', '姓名', 'xìngmíng', 'ชื่อและนามสกุล',   '请大家写上姓名，写好以后就可以做题了。 (กรุณาเขียนชื่อและนามสกุล เมื่อเขียนเสร็จแล้วจึงเริ่มทำข้อสอบได้)', 1),
  ('hsk2-l15', '出国', 'chūguó',   'ไปต่างประเทศ',      '考完试了，我现在可以出国旅游了。 (สอบเสร็จแล้ว ตอนนี้ฉันสามารถไปเที่ยวต่างประเทศได้)', 2),
  ('hsk2-l15', '门票', 'ménpiào',  'บัตรผ่านประตู',     '我还在网上买好颐和园的门票了呢。 (ฉันซื้อตั๋วเข้าพระราชวังฤดูร้อนทางออนไลน์ไว้แล้ว)', 3),
  ('hsk2-l15', '高中', 'gāozhōng', 'มัธยมปลาย',         '我的高中同学就在颐和园上班。 (เพื่อนสมัยมัธยมปลายของฉันทำงานอยู่ที่พระราชวังฤดูร้อน)', 4),
  ('hsk2-l15', '出门', 'chūmén',   'ออกจากบ้าน / เดินทาง', '出门旅游，多一个朋友多条路。 (เมื่อออกเดินทางท่องเที่ยว มีเพื่อนเพิ่มหนึ่งคนก็มีทางเพิ่มอีกหนึ่งสาย)', 5),
  ('hsk2-l15', '路',   'lù',       'ถนน / เส้นทาง',      '出门旅游，多一个朋友多条路。 (เมื่อออกเดินทางท่องเที่ยว มีเพื่อนเพิ่มหนึ่งคนก็มีทางเพิ่มอีกหนึ่งสาย)', 6),
  ('hsk2-l15', '机场', 'jīchǎng',  'สนามบิน',            '我怎么忘了？还是我送你去的机场呢。 (ฉันลืมได้อย่างไร ตอนนั้นฉันเป็นคนไปส่งคุณที่สนามบิน)', 7),
  ('hsk2-l15', '机票', 'jīpiào',   'ตั๋วเครื่องบิน',     '我记得你那次的机票很便宜。 (ฉันจำได้ว่าตั๋วเครื่องบินครั้งนั้นของคุณถูกมาก)', 8),
  ('hsk2-l15', '飞',   'fēi',      'บิน',                '一起飞到北京，再一起飞回这里。 (บินไปปักกิ่งด้วยกัน แล้วบินกลับมาที่นี่ด้วยกัน)', 9),
  ('hsk2-l15', '好像', 'hǎoxiàng', 'ดูเหมือน / เหมือนกับ', '家月说我们好像小鸟。 (เจียเยว่บอกว่าพวกเราเหมือนนกตัวเล็ก ๆ)', 10),
  ('hsk2-l15', '鸟',   'niǎo',     'นก',                 '家月说我们好像小鸟。 (เจียเยว่บอกว่าพวกเราเหมือนนกตัวเล็ก ๆ)', 11);

-- Grammar: printed pp. 132, 134, 136 (PDF pp. 146, 148, 150).
INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order) VALUES
  ('hsk2-l15', '动量补语（1）', 'ใช้วลีจำนวนที่มี 次 หลังกริยาเพื่อบอกจำนวนครั้งที่การกระทำเกิดขึ้น หากกริยามีกรรมเป็นชื่อคนหรือสถานที่ ให้วางกรรมก่อนหรือหลังบทเสริมจำนวนครั้งได้', '我想去中国，虽然去过一次，但是很想再去一次。 | 安妮去过一次北京。 | 李文见了杨同乐两次。', 1),
  ('hsk2-l15', '动量补语（2）', 'เมื่อกริยามีทั้งบทเสริมจำนวนครั้งและกรรม หากกรรมเป็นคำนามสิ่งของมักวางหลังบทเสริมจำนวนครั้ง แต่หากเป็นคำสรรพนามให้วางก่อนบทเสริมจำนวนครั้ง', '因为我想再吃一次烤鸭，再喝一次奶茶。 | 我想找他一次。 | 安妮来过这儿两次。', 2),
  ('hsk2-l15', '“有”字句（2）', 'ใช้ 有 ตามด้วยวลีจำนวนและลักษณนามเพื่อบอกว่าปริมาณหรือระยะเวลาถึงจำนวนหนึ่งแล้ว โครงสร้าง: 有 + จำนวน + ลักษณนาม', '你有一年没回国了吧？ | 你女儿今年有10岁了吧？ | 我有一个月没给家里打电话了。', 3);

-- Dialogue: Text 2, printed p. 133 (PDF p. 147).
INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order) VALUES
  ('hsk2-l15', '白家月', '考完试了，我现在可以出国旅游了。', 'Kǎowán shì le, wǒ xiànzài kěyǐ chūguó lǚyóu le.', 'สอบเสร็จแล้ว ตอนนี้ฉันสามารถไปเที่ยวต่างประเทศได้', 1),
  ('hsk2-l15', '李文', '你要去哪儿？', 'Nǐ yào qù nǎr?', 'คุณจะไปที่ไหน', 2),
  ('hsk2-l15', '白家月', '我要再去一次北京。', 'Wǒ yào zài qù yí cì Běijīng.', 'ฉันจะไปปักกิ่งอีกครั้ง', 3),
  ('hsk2-l15', '李文', '为什么还去北京？', 'Wèishénme hái qù Běijīng?', 'ทำไมยังไปปักกิ่งอีก', 4),
  ('hsk2-l15', '白家月', '因为我想再吃一次烤鸭，再喝一次奶茶，再去北京大学看一次电影……', 'Yīnwèi wǒ xiǎng zài chī yí cì kǎoyā, zài hē yí cì nǎichá, zài qù Běijīng Dàxué kàn yí cì diànyǐng...', 'เพราะฉันอยากกินเป็ดปักกิ่งอีกครั้ง ดื่มชานมอีกครั้ง และไปมหาวิทยาลัยปักกิ่งดูหนังอีกครั้ง', 5),
  ('hsk2-l15', '李文', '你想做的事情很多啊！', 'Nǐ xiǎng zuò de shìqing hěn duō a!', 'สิ่งที่คุณอยากทำมีเยอะมาก', 6),
  ('hsk2-l15', '白家月', '是啊。你看，我还在网上买好颐和园的门票了呢。', 'Shì a. Nǐ kàn, wǒ hái zài wǎngshàng mǎihǎo Yíhéyuán de ménpiào le ne.', 'ใช่ ดูสิ ฉันซื้อตั๋วเข้าพระราชวังฤดูร้อนทางออนไลน์ไว้แล้วด้วย', 7),
  ('hsk2-l15', '李文', '我的高中同学就在颐和园上班，可以让他给你好好介绍介绍。', 'Wǒ de gāozhōng tóngxué jiù zài Yíhéyuán shàngbān, kěyǐ ràng tā gěi nǐ hǎohāo jièshao jièshao.', 'เพื่อนสมัยมัธยมปลายของฉันทำงานที่พระราชวังฤดูร้อน ให้เขาแนะนำให้คุณอย่างละเอียดได้', 8),
  ('hsk2-l15', '白家月', '太好了！出门旅游，多一个朋友多条路。', 'Tài hǎo le! Chūmén lǚyóu, duō yí ge péngyou duō tiáo lù.', 'ดีมาก! เมื่อออกเดินทางท่องเที่ยว มีเพื่อนเพิ่มหนึ่งคนก็มีทางเพิ่มอีกหนึ่งสาย', 9);

-- Quizzes are derived solely from the cited textbook rows above. Distractors
-- are also words, sentences, or sentence parts present on those pages.
INSERT INTO quiz_questions (lesson_id, question, sort_order) VALUES
  ('hsk2-l13', 'คำว่า “新年” ในหน้า 113 หมายถึงข้อใด?', 1),
  ('hsk2-l13', 'ในประโยค “王老师喜欢花，就送给她花吧。” คำใดเป็นกรรมที่หมายถึงผู้รับ?', 2),
  ('hsk2-l13', 'คำใดในหน้า 118 ใช้หลังคำคุณศัพท์เพื่อบอกว่าต่างกันเพียงเล็กน้อย?', 3),

  ('hsk2-l14', 'คำว่า “过年” ในหน้า 124 หมายถึงข้อใด?', 1),
  ('hsk2-l14', 'ประโยคใดเป็นประโยคบอกการมีอยู่ตามไวยากรณ์หน้า 123?', 2),
  ('hsk2-l14', 'ในประโยค “她经常跑上来找我玩。” ส่วนใดเป็นบทเสริมบอกทิศทางแบบประสม?', 3),

  ('hsk2-l15', 'คำว่า “姓名” ในหน้า 131 หมายถึงข้อใด?', 1),
  ('hsk2-l15', 'ในวลี “再吃一次烤鸭” ส่วนใดเป็นบทเสริมบอกจำนวนครั้ง?', 2),
  ('hsk2-l15', 'ประโยคใดใช้โครงสร้าง “有” + จำนวน + ลักษณนามตามหน้า 136?', 3);

INSERT INTO quiz_options (question_id, label, is_correct, sort_order)
SELECT q.id, source.label, source.is_correct, source.option_order
FROM (
  VALUES
    ('hsk2-l13', 1, 'ปีใหม่', true, 1),
    ('hsk2-l13', 1, 'ห้องน้ำ', false, 2),
    ('hsk2-l13', 1, 'ขีดของตัวอักษร', false, 3),
    ('hsk2-l13', 1, 'ชั้นเรียน', false, 4),
    ('hsk2-l13', 2, '她', true, 1),
    ('hsk2-l13', 2, '王老师', false, 2),
    ('hsk2-l13', 2, '花', false, 3),
    ('hsk2-l13', 2, '送', false, 4),
    ('hsk2-l13', 3, '一点儿 / 一些', true, 1),
    ('hsk2-l13', 3, '十个', false, 2),
    ('hsk2-l13', 3, '五个多小时', false, 3),
    ('hsk2-l13', 3, '三岁', false, 4),

    ('hsk2-l14', 1, 'ฉลองเทศกาลตรุษจีน', true, 1),
    ('hsk2-l14', 1, 'เต้นรำ', false, 2),
    ('hsk2-l14', 1, 'บ้าน', false, 3),
    ('hsk2-l14', 1, 'ดวงตา', false, 4),
    ('hsk2-l14', 2, '你家楼下站着一个人。', true, 1),
    ('hsk2-l14', 2, '你能来，我太高兴了！', false, 2),
    ('hsk2-l14', 2, '我男朋友姓杨，叫杨同乐。', false, 3),
    ('hsk2-l14', 2, '跳舞跳得也不错。', false, 4),
    ('hsk2-l14', 3, '跑上来', true, 1),
    ('hsk2-l14', 3, '经常', false, 2),
    ('hsk2-l14', 3, '找我', false, 3),
    ('hsk2-l14', 3, '玩', false, 4),

    ('hsk2-l15', 1, 'ชื่อและนามสกุล', true, 1),
    ('hsk2-l15', 1, 'สนามบิน', false, 2),
    ('hsk2-l15', 1, 'ตั๋วเครื่องบิน', false, 3),
    ('hsk2-l15', 1, 'ถนน', false, 4),
    ('hsk2-l15', 2, '一次', true, 1),
    ('hsk2-l15', 2, '再', false, 2),
    ('hsk2-l15', 2, '烤鸭', false, 3),
    ('hsk2-l15', 2, '我', false, 4),
    ('hsk2-l15', 3, '你有一年没回国了吧？', true, 1),
    ('hsk2-l15', 3, '我六月的时候回去了一次。', false, 2),
    ('hsk2-l15', 3, '我记得你那次的机票很便宜。', false, 3),
    ('hsk2-l15', 3, '出门旅游，多一个朋友多条路。', false, 4)
) AS source(lesson_id, question_order, label, is_correct, option_order)
JOIN quiz_questions AS q
  ON q.lesson_id = source.lesson_id
 AND q.sort_order = source.question_order
ORDER BY source.lesson_id, source.question_order, source.option_order;

-- Fail the migration rather than commit a partial or ambiguous canonical state.
DO $$
DECLARE
  expected_count INTEGER;
  actual_count   INTEGER;
BEGIN
  SELECT count(*) INTO expected_count FROM canonical_group_lessons;
  SELECT count(*) INTO actual_count FROM group_lessons;

  IF expected_count <> 48 OR actual_count <> expected_count THEN
    RAISE EXCEPTION 'canonical group mapping must contain exactly 48 rows (expected %, actual %)',
      expected_count, actual_count;
  END IF;

  IF EXISTS (
    SELECT lesson_id
    FROM group_lessons
    GROUP BY lesson_id
    HAVING count(*) <> 1
  ) THEN
    RAISE EXCEPTION 'every lesson must belong to exactly one canonical group';
  END IF;

  IF EXISTS (
    SELECT group_id, lesson_id, sort_order FROM group_lessons
    EXCEPT
    SELECT group_id, lesson_id, sort_order FROM canonical_group_lessons
  ) OR EXISTS (
    SELECT group_id, lesson_id, sort_order FROM canonical_group_lessons
    EXCEPT
    SELECT group_id, lesson_id, sort_order FROM group_lessons
  ) THEN
    RAISE EXCEPTION 'stored group mapping differs from canonical taxonomy';
  END IF;

  IF EXISTS (
    SELECT g.id
    FROM project_groups AS g
    LEFT JOIN group_lessons AS gl ON gl.group_id = g.id
    GROUP BY g.id, g.lesson_count
    HAVING g.lesson_count <> count(gl.lesson_id)
       OR (g.id IN ('group-1', 'group-2', 'group-3') AND count(gl.lesson_id) <> 8)
       OR (g.id IN ('group-4', 'group-5') AND count(gl.lesson_id) <> 12)
  ) THEN
    RAISE EXCEPTION 'project_groups.lesson_count is not synchronized to 8/8/8/12/12';
  END IF;

  IF EXISTS (
    SELECT expected.lesson_id
    FROM (
      VALUES
        ('hsk2-l13'::TEXT, 13::BIGINT, 3::BIGINT, 6::BIGINT, 3::BIGINT),
        ('hsk2-l14'::TEXT, 12::BIGINT, 3::BIGINT, 7::BIGINT, 3::BIGINT),
        ('hsk2-l15'::TEXT, 11::BIGINT, 3::BIGINT, 9::BIGINT, 3::BIGINT)
    ) AS expected(lesson_id, vocabulary_count, grammar_count, dialogue_count, quiz_count)
    LEFT JOIN (
      SELECT
        l.id AS lesson_id,
        (SELECT count(*) FROM vocabulary v WHERE v.lesson_id = l.id) AS vocabulary_count,
        (SELECT count(*) FROM grammar_points gp WHERE gp.lesson_id = l.id) AS grammar_count,
        (SELECT count(*) FROM dialogues d WHERE d.lesson_id = l.id) AS dialogue_count,
        (SELECT count(*) FROM quiz_questions q WHERE q.lesson_id = l.id) AS quiz_count
      FROM lessons l
      WHERE l.id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15')
    ) AS actual USING (lesson_id)
    WHERE actual.lesson_id IS NULL
       OR actual.vocabulary_count <> expected.vocabulary_count
       OR actual.grammar_count <> expected.grammar_count
       OR actual.dialogue_count <> expected.dialogue_count
       OR actual.quiz_count <> expected.quiz_count
  ) THEN
    RAISE EXCEPTION 'HSK2 L13-L15 canonical content counts do not match the PDF-backed seed';
  END IF;

  IF EXISTS (
    SELECT q.id
    FROM quiz_questions q
    JOIN quiz_options o ON o.question_id = q.id
    WHERE q.lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15')
    GROUP BY q.id
    HAVING count(*) <> 4 OR count(*) FILTER (WHERE o.is_correct) <> 1
  ) THEN
    RAISE EXCEPTION 'each canonical quiz question must have four options and one correct answer';
  END IF;
END
$$;

COMMIT;
