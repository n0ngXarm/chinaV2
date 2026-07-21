-- Archived migration marker.
--
-- The former contents described the retired 6-group / lesson-1..lesson-6
-- prototype and are intentionally no longer executable against the current
-- 5-group / 48-lesson HSK schema. New databases are initialized through:
--   database/init/001_schema.sql
--   database/init/002_seed.sql
--   database/init/003_current_data.sql
-- Existing databases should apply migrations 002 and 003 only.
SELECT 'Legacy central-hub migration skipped (current schema already supersedes it).' AS notice;
