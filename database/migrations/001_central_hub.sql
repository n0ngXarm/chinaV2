CREATE TABLE IF NOT EXISTS project_groups (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  lesson_id TEXT REFERENCES lessons(id) ON DELETE SET NULL,
  concept TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'not_started',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS group_members (
  id BIGSERIAL PRIMARY KEY,
  group_id TEXT NOT NULL REFERENCES project_groups(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT '',
  responsibility TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS lesson_tasks (
  id BIGSERIAL PRIMARY KEY,
  lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  group_id TEXT REFERENCES project_groups(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  owner TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'todo',
  due_label TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS prompt_logs (
  id BIGSERIAL PRIMARY KEY,
  group_id TEXT REFERENCES project_groups(id) ON DELETE SET NULL,
  lesson_id TEXT REFERENCES lessons(id) ON DELETE SET NULL,
  ai_tool TEXT NOT NULL,
  purpose TEXT NOT NULL,
  prompt_text TEXT NOT NULL,
  result_summary TEXT NOT NULL DEFAULT '',
  used_for TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS deployment_status (
  id BIGSERIAL PRIMARY KEY,
  lesson_id TEXT NOT NULL UNIQUE REFERENCES lessons(id) ON DELETE CASCADE,
  port INTEGER,
  url TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'not_deployed',
  note TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_project_groups_lesson ON project_groups(lesson_id);
CREATE INDEX IF NOT EXISTS idx_group_members_group ON group_members(group_id);
CREATE INDEX IF NOT EXISTS idx_lesson_tasks_lesson ON lesson_tasks(lesson_id);
CREATE INDEX IF NOT EXISTS idx_lesson_tasks_group ON lesson_tasks(group_id);
CREATE INDEX IF NOT EXISTS idx_prompt_logs_group ON prompt_logs(group_id);
CREATE INDEX IF NOT EXISTS idx_prompt_logs_lesson ON prompt_logs(lesson_id);

INSERT INTO lessons (id, code, title, subtitle, theme, description, owner_note, sort_order)
VALUES
  ('lesson-1', 'L1', 'พื้นฐานการออกเสียงภาษาจีนและการเขียนอักษรจีน', 'ฝึกพินอิน เสียงวรรณยุกต์ เส้นขีด และลำดับการเขียน', 'Pronunciation / Character Writing', 'บทพื้นฐานสำหรับปูระบบเสียงภาษาจีนและการเขียนอักษรจีน', 'เติมตัวอย่างเสียง พินอิน เส้นขีด และแบบฝึกเขียน', 1),
  ('lesson-2', 'L2', 'สวัสดีครับ / ค่ะ', 'ฝึกทักทาย บอกลา และใช้ประโยคสุภาพ', 'Greeting / Dialogue', 'บทสำหรับฝึกคำทักทายพื้นฐานและการเริ่มบทสนทนา', 'เติมบทสนทนาทักทายและ quiz คำสุภาพ', 2),
  ('lesson-3', 'L3', 'บ้านคุณมีกี่คน', 'ฝึกถามจำนวนคนในบ้านและแนะนำสมาชิกครอบครัว', 'Family / Counting People', 'บทสำหรับคำศัพท์ครอบครัวและโครงสร้าง “你家有几口人？”', 'เติมผังครอบครัวและแบบฝึกถามตอบ', 3),
  ('lesson-4', 'L4', 'ตอนนี้กี่โมงแล้ว', 'ฝึกถามและตอบเวลาเป็นภาษาจีน', 'Time / Clock Practice', 'บทสำหรับถามเวลาและอ่านเวลาในชีวิตประจำวัน', 'เติมนาฬิกา interactive และ quiz เวลา', 4),
  ('lesson-5', 'L5', 'ประเทศจีนมีกี่ฤดู', 'ฝึกคำศัพท์ฤดูกาลและสภาพอากาศ', 'Seasons / Weather', 'บทสำหรับเรียนรู้ฤดูกาลในประเทศจีนและคำบรรยายอากาศ', 'เติมภาพฤดูกาลและแบบฝึกจับคู่', 5),
  ('lesson-6', 'L6', 'ห้องน้ำอยู่ที่ไหน', 'ฝึกถามทางและคำบอกตำแหน่งพื้นฐาน', 'Direction / Location', 'บทสำหรับถามตำแหน่งห้องน้ำและใช้คำบอกทิศทาง', 'เติมแผนที่จำลองและบทสนทนาถามทาง', 6),
  ('lesson-template', 'TMP', 'Template บทเรียนใหม่', 'โครงเปล่าสำหรับคัดลอกไปใช้กับบทอื่น', 'เลือกแนวคิดสร้างสรรค์', 'ใช้บทนี้เป็นตัวอย่างข้อมูลตั้งต้น หากต้องเพิ่มบทใหม่ให้ copy row แล้วเปลี่ยน id/title/content', 'รอแบ่งงานในกลุ่ม', 99)
ON CONFLICT (id) DO UPDATE SET
  code = EXCLUDED.code,
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  theme = EXCLUDED.theme,
  description = EXCLUDED.description,
  owner_note = EXCLUDED.owner_note,
  sort_order = EXCLUDED.sort_order;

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

DELETE FROM project_groups WHERE id IN ('group-7', 'group-8', 'group-9');
DELETE FROM lessons WHERE id IN ('lesson-7', 'lesson-8', 'lesson-9');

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
