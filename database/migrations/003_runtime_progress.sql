-- Safe to run on an existing China-v2 database.
CREATE TABLE IF NOT EXISTS learner_progress (
  learner_id  TEXT NOT NULL,
  lesson_id   TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed   BOOLEAN NOT NULL DEFAULT false,
  score       INTEGER CHECK (score IS NULL OR score >= 0),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (learner_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_learner_progress_lesson ON learner_progress(lesson_id);
CREATE INDEX IF NOT EXISTS idx_learner_progress_updated ON learner_progress(learner_id, updated_at DESC);

UPDATE deployment_status AS d
SET port = v.port,
    url = v.url,
    status = 'running',
    note = 'Docker Compose group frontend',
    updated_at = now()
FROM (VALUES
  ('group-1', 8102, 'http://localhost:8102'),
  ('group-2', 8103, 'http://localhost:8103'),
  ('group-3', 8104, 'http://localhost:8104'),
  ('group-4', 8105, 'http://localhost:8105'),
  ('group-5', 8106, 'http://localhost:8106')
) AS v(group_id, port, url)
WHERE d.group_id = v.group_id;
