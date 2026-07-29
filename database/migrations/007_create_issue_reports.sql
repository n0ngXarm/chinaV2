-- ============================================================
-- China-v2 Migration — Anonymous issue reports
-- ============================================================

BEGIN;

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

ALTER TABLE issue_reports
  DROP COLUMN IF EXISTS name,
  DROP COLUMN IF EXISTS attachment;

-- Existing deployments may contain legacy rows outside the new application
-- contract. NOT VALID preserves those rows while enforcing each constraint for
-- all new or updated reports. Fresh tables already have validated constraints.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'issue_reports'::regclass
      AND conname = 'issue_reports_category_check'
  ) THEN
    ALTER TABLE issue_reports
      ADD CONSTRAINT issue_reports_category_check
      CHECK (category IN ('bug', 'content', 'design', 'suggestion')) NOT VALID;
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'issue_reports'::regclass
      AND conname = 'issue_reports_severity_check'
  ) THEN
    ALTER TABLE issue_reports
      ADD CONSTRAINT issue_reports_severity_check
      CHECK (severity IN ('low', 'medium', 'high')) NOT VALID;
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'issue_reports'::regclass
      AND conname = 'issue_reports_description_length_check'
  ) THEN
    ALTER TABLE issue_reports
      ADD CONSTRAINT issue_reports_description_length_check
      CHECK (char_length(btrim(description)) BETWEEN 10 AND 4000) NOT VALID;
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'issue_reports'::regclass
      AND conname = 'issue_reports_steps_length_check'
  ) THEN
    ALTER TABLE issue_reports
      ADD CONSTRAINT issue_reports_steps_length_check
      CHECK (steps IS NULL OR char_length(btrim(steps)) <= 3000) NOT VALID;
  END IF;
END
$$;

CREATE INDEX IF NOT EXISTS idx_issue_reports_created ON issue_reports(created_at DESC);

COMMIT;
