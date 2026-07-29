-- Full-snapshot database assertions.
-- Test cases:
-- 1. The canonical taxonomy contains 48 lessons assigned exactly once.
-- 2. Group lesson counts are exactly 8/8/8/12/12.
-- 3. Source-backed HSK2 lessons 13-15 retain their audited row counts.
-- 4. Each HSK2 lesson 13-15 quiz has four options and one correct answer.
-- 5. Anonymous reports expose only the approved columns and validated checks.
-- 6. Retired learner progress storage is absent.
-- 7. Emit an ID-independent semantic checksum for fresh/legacy/idempotency comparison.

\set ON_ERROR_STOP on

DO $assertions$
DECLARE
  actual INTEGER[];
  report_columns TEXT[];
  invalid_quiz_count INTEGER;
  unvalidated_report_checks INTEGER;
BEGIN
  IF (SELECT count(*) FROM group_lessons) <> 48
     OR (SELECT count(DISTINCT lesson_id) FROM group_lessons) <> 48 THEN
    RAISE EXCEPTION 'canonical lesson ownership must contain 48 unique mappings';
  END IF;

  SELECT array_agg(lesson_count ORDER BY group_id)
  INTO actual
  FROM (
    SELECT group_id, count(*)::INTEGER AS lesson_count
    FROM group_lessons
    GROUP BY group_id
  ) AS counts;
  IF actual <> ARRAY[8, 8, 8, 12, 12] THEN
    RAISE EXCEPTION 'unexpected group mapping counts: %', actual;
  END IF;

  SELECT array_agg(row_count ORDER BY lesson_id, content_type)
  INTO actual
  FROM (
    SELECT lesson_id, 'dialogue' AS content_type, count(*)::INTEGER AS row_count
    FROM dialogues
    WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15')
    GROUP BY lesson_id
    UNION ALL
    SELECT lesson_id, 'grammar', count(*)::INTEGER
    FROM grammar_points
    WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15')
    GROUP BY lesson_id
    UNION ALL
    SELECT lesson_id, 'quiz', count(*)::INTEGER
    FROM quiz_questions
    WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15')
    GROUP BY lesson_id
    UNION ALL
    SELECT lesson_id, 'vocabulary', count(*)::INTEGER
    FROM vocabulary
    WHERE lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15')
    GROUP BY lesson_id
  ) AS lesson_counts;
  IF actual <> ARRAY[6, 3, 3, 13, 7, 3, 3, 12, 9, 3, 3, 11] THEN
    RAISE EXCEPTION 'unexpected HSK2 L13-L15 content counts: %', actual;
  END IF;

  SELECT count(*)
  INTO invalid_quiz_count
  FROM (
    SELECT question.id
    FROM quiz_questions AS question
    JOIN quiz_options AS option ON option.question_id = question.id
    WHERE question.lesson_id IN ('hsk2-l13', 'hsk2-l14', 'hsk2-l15')
    GROUP BY question.id
    HAVING count(*) <> 4 OR count(*) FILTER (WHERE option.is_correct) <> 1
  ) AS invalid_questions;
  IF invalid_quiz_count <> 0 THEN
    RAISE EXCEPTION 'HSK2 L13-L15 contain % invalid quiz questions', invalid_quiz_count;
  END IF;

  SELECT array_agg(column_name ORDER BY ordinal_position)
  INTO report_columns
  FROM information_schema.columns
  WHERE table_schema = 'public' AND table_name = 'issue_reports';
  IF report_columns <> ARRAY['id', 'category', 'severity', 'description', 'steps', 'created_at'] THEN
    RAISE EXCEPTION 'unexpected anonymous report columns: %', report_columns;
  END IF;

  SELECT count(*)
  INTO unvalidated_report_checks
  FROM pg_constraint
  WHERE conrelid = 'public.issue_reports'::regclass
    AND contype = 'c'
    AND (conname NOT IN (
      'issue_reports_category_check',
      'issue_reports_severity_check',
      'issue_reports_description_length_check',
      'issue_reports_steps_length_check'
    ) OR NOT convalidated);
  IF unvalidated_report_checks <> 0 THEN
    RAISE EXCEPTION 'anonymous report schema contains unexpected or unvalidated checks';
  END IF;

  IF (
    SELECT count(*)
    FROM pg_constraint
    WHERE conrelid = 'public.issue_reports'::regclass
      AND contype = 'c'
      AND conname IN (
        'issue_reports_category_check',
        'issue_reports_severity_check',
        'issue_reports_description_length_check',
        'issue_reports_steps_length_check'
      )
      AND convalidated
  ) <> 4 THEN
    RAISE EXCEPTION 'anonymous report schema is missing approved validated checks';
  END IF;

  IF to_regclass('public.learner_progress') IS NOT NULL THEN
    RAISE EXCEPTION 'retired learner_progress table still exists';
  END IF;
END
$assertions$;

WITH semantic_rows(payload) AS (
  SELECT concat_ws('|', 'book', id, name, total_lessons, sort_order)
  FROM lesson_books
  UNION ALL
  SELECT concat_ws('|', 'lesson', id, book_id, lesson_number, title_zh, title_th, page_start, sort_order)
  FROM lessons
  UNION ALL
  SELECT concat_ws('|', 'group', id, name, theme, member_count, lesson_count, status, sort_order)
  FROM project_groups
  UNION ALL
  SELECT concat_ws('|', 'mapping', group_id, lesson_id, sort_order)
  FROM group_lessons
  UNION ALL
  SELECT concat_ws('|', 'member', group_id, name, role, responsibility, sort_order)
  FROM group_members
  UNION ALL
  SELECT concat_ws('|', 'vocabulary', lesson_id, hanzi, pinyin, thai, example, sort_order)
  FROM vocabulary
  UNION ALL
  SELECT concat_ws('|', 'grammar', lesson_id, pattern, explanation, example, sort_order)
  FROM grammar_points
  UNION ALL
  SELECT concat_ws('|', 'dialogue', lesson_id, speaker, hanzi, pinyin, thai, sort_order)
  FROM dialogues
  UNION ALL
  SELECT concat_ws('|', 'quiz-question', lesson_id, question, sort_order)
  FROM quiz_questions
  UNION ALL
  SELECT concat_ws(
    '|',
    'quiz-option',
    question.lesson_id,
    question.sort_order,
    option.label,
    option.is_correct,
    option.sort_order
  )
  FROM quiz_options AS option
  JOIN quiz_questions AS question ON question.id = option.question_id
  UNION ALL
  SELECT concat_ws('|', 'task', group_id, title, owner, status, due_label, sort_order)
  FROM group_tasks
  UNION ALL
  SELECT concat_ws('|', 'deployment', group_id, port, url, status, note)
  FROM deployment_status
  UNION ALL
  SELECT concat_ws('|', 'report-column', column_name, data_type, is_nullable, ordinal_position)
  FROM information_schema.columns
  WHERE table_schema = 'public' AND table_name = 'issue_reports'
)
SELECT
  count(*) AS semantic_rows,
  md5(string_agg(payload, E'\n' ORDER BY payload)) AS semantic_checksum
FROM semantic_rows;
