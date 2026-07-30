-- ============================================================
-- China-v2 fresh-init canonical migration runner
-- ============================================================
--
-- This file contains no copied schema or learning data. PostgreSQL's init
-- process should run database/init/001-003 first, then mount this file as:
--   /docker-entrypoint-initdb.d/004_apply_canonical_migrations.sql
--
-- Infra must also mount database/migrations read-only at:
--   /canonical-migrations
--
-- The historical order matters: 008 is the authoritative finalizer for the
-- group taxonomy and HSK2 L13-L15 after 005/006. Migration 009 is harmless on
-- a fresh schema (learner_progress is absent) and remains separately gated by
-- backup + explicit approval when applied to any existing production database.
-- Migration 010 then makes the HSK1 L10 editorial text identical on fresh and
-- historically upgraded databases.

\set ON_ERROR_STOP on

\ir /canonical-migrations/004_correct_lesson_catalog.sql
\ir /canonical-migrations/005_populate_unit5_lessons.sql
\ir /canonical-migrations/006_populate_all_vocabularies.sql
\ir /canonical-migrations/007_create_issue_reports.sql
\ir /canonical-migrations/008_canonicalize_learning_data.sql
\ir /canonical-migrations/009_drop_learner_progress.sql
\ir /canonical-migrations/010_canonicalize_hsk1_l10_editorial_text.sql
