-- ============================================================
-- China-v2 Migration 009 — Remove legacy learner progress storage
-- ============================================================
--
-- DESTRUCTIVE: this permanently deletes every legacy progress row.
-- The application has no login/level/progress persistence and all legacy
-- /api/progress routes return HTTP 410. Run this on an existing deployment
-- only after an explicit production approval and a verified backup.

\set ON_ERROR_STOP on

BEGIN;

DROP TABLE IF EXISTS learner_progress;

DO $$
BEGIN
  IF to_regclass('public.learner_progress') IS NOT NULL THEN
    RAISE EXCEPTION 'learner_progress still exists after migration 009';
  END IF;
END
$$;

COMMIT;
