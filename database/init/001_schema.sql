-- ============================================================
-- China-v2 Schema — 5 กลุ่ม × 48 บท (HSK1+2+3)
-- ============================================================

-- หนังสือเรียน: HSK1, HSK2, HSK3
CREATE TABLE IF NOT EXISTS lesson_books (
  id          TEXT PRIMARY KEY,           -- 'HSK1', 'HSK2', 'HSK3'
  name        TEXT NOT NULL,
  total_lessons INTEGER NOT NULL DEFAULT 0,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

-- 48 บทเรียนรวมทั้ง 3 เล่ม
CREATE TABLE IF NOT EXISTS lessons (
  id            TEXT PRIMARY KEY,         -- 'hsk1-l1', 'hsk2-l3', ...
  book_id       TEXT NOT NULL REFERENCES lesson_books(id) ON DELETE RESTRICT,
  lesson_number INTEGER NOT NULL,
  title_zh      TEXT NOT NULL DEFAULT '', -- ชื่อบทภาษาจีน
  title_th      TEXT NOT NULL DEFAULT '', -- ความหมายภาษาไทย
  page_start    INTEGER NOT NULL DEFAULT 0,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5 กลุ่มตามธีมใหม่
CREATE TABLE IF NOT EXISTS project_groups (
  id            TEXT PRIMARY KEY,         -- 'group-1', ..., 'group-5'
  name          TEXT NOT NULL,
  theme         TEXT NOT NULL DEFAULT '',  -- ชื่อธีม เช่น 'การทักทาย & แนะนำตัว'
  member_count  INTEGER NOT NULL DEFAULT 3,
  lesson_count  INTEGER NOT NULL DEFAULT 0,
  status        TEXT NOT NULL DEFAULT 'not_started',
  sort_order    INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- mapping กลุ่ม ↔ บท (many-to-many)
CREATE TABLE IF NOT EXISTS group_lessons (
  group_id    TEXT NOT NULL REFERENCES project_groups(id) ON DELETE CASCADE,
  lesson_id   TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (group_id, lesson_id)
);

-- สมาชิกในกลุ่ม
CREATE TABLE IF NOT EXISTS group_members (
  id              BIGSERIAL PRIMARY KEY,
  group_id        TEXT NOT NULL REFERENCES project_groups(id) ON DELETE CASCADE,
  name            TEXT NOT NULL DEFAULT '',
  role            TEXT NOT NULL DEFAULT '',
  responsibility  TEXT NOT NULL DEFAULT '',
  sort_order      INTEGER NOT NULL DEFAULT 0
);

-- คำศัพท์ประจำบท
CREATE TABLE IF NOT EXISTS vocabulary (
  id          BIGSERIAL PRIMARY KEY,
  lesson_id   TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  hanzi       TEXT NOT NULL,
  pinyin      TEXT NOT NULL,
  thai        TEXT NOT NULL,
  example     TEXT NOT NULL DEFAULT '',
  sort_order  INTEGER NOT NULL DEFAULT 0
);

-- ไวยากรณ์ประจำบท
CREATE TABLE IF NOT EXISTS grammar_points (
  id          BIGSERIAL PRIMARY KEY,
  lesson_id   TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  pattern     TEXT NOT NULL,
  explanation TEXT NOT NULL,
  example     TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

-- บทสนทนาประจำบท
CREATE TABLE IF NOT EXISTS dialogues (
  id          BIGSERIAL PRIMARY KEY,
  lesson_id   TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  speaker     TEXT NOT NULL,
  hanzi       TEXT NOT NULL,
  pinyin      TEXT NOT NULL,
  thai        TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

-- ข้อสอบ
CREATE TABLE IF NOT EXISTS quiz_questions (
  id          BIGSERIAL PRIMARY KEY,
  lesson_id   TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  question    TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS quiz_options (
  id          BIGSERIAL PRIMARY KEY,
  question_id BIGINT NOT NULL REFERENCES quiz_questions(id) ON DELETE CASCADE,
  label       TEXT NOT NULL,
  is_correct  BOOLEAN NOT NULL DEFAULT false,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

-- Task ของแต่ละกลุ่ม (ไม่ผูกกับบทเดียวแล้ว)
CREATE TABLE IF NOT EXISTS group_tasks (
  id          BIGSERIAL PRIMARY KEY,
  group_id    TEXT NOT NULL REFERENCES project_groups(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  owner       TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'todo',  -- 'todo', 'in_progress', 'done'
  due_label   TEXT NOT NULL DEFAULT '',
  sort_order  INTEGER NOT NULL DEFAULT 0
);

-- สถานะ deploy
CREATE TABLE IF NOT EXISTS deployment_status (
  id          BIGSERIAL PRIMARY KEY,
  group_id    TEXT NOT NULL UNIQUE REFERENCES project_groups(id) ON DELETE CASCADE,
  port        INTEGER,
  url         TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'not_deployed',
  note        TEXT NOT NULL DEFAULT '',
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- Indexes
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_lessons_book        ON lessons(book_id);
CREATE INDEX IF NOT EXISTS idx_group_lessons_group ON group_lessons(group_id);
CREATE INDEX IF NOT EXISTS idx_group_lessons_lesson ON group_lessons(lesson_id);
CREATE INDEX IF NOT EXISTS idx_members_group        ON group_members(group_id);
CREATE INDEX IF NOT EXISTS idx_vocabulary_lesson    ON vocabulary(lesson_id);
CREATE INDEX IF NOT EXISTS idx_grammar_lesson       ON grammar_points(lesson_id);
CREATE INDEX IF NOT EXISTS idx_dialogues_lesson     ON dialogues(lesson_id);
CREATE INDEX IF NOT EXISTS idx_quiz_questions_lesson ON quiz_questions(lesson_id);
CREATE INDEX IF NOT EXISTS idx_group_tasks_group    ON group_tasks(group_id);

-- ============================================================
-- Issue Reports (User Feedback/Bugs)
-- ============================================================
CREATE TABLE IF NOT EXISTS issue_reports (
  id          BIGSERIAL PRIMARY KEY,
  category    TEXT NOT NULL
              CONSTRAINT issue_reports_category_check
              CHECK (category IN ('bug', 'content', 'design', 'suggestion')),
  severity    TEXT NOT NULL
              CONSTRAINT issue_reports_severity_check
              CHECK (severity IN ('low', 'medium', 'high')),
  description TEXT NOT NULL
              CONSTRAINT issue_reports_description_length_check
              CHECK (char_length(btrim(description)) BETWEEN 10 AND 4000),
  steps       TEXT
              CONSTRAINT issue_reports_steps_length_check
              CHECK (steps IS NULL OR char_length(btrim(steps)) <= 3000),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_issue_reports_created ON issue_reports(created_at DESC);
