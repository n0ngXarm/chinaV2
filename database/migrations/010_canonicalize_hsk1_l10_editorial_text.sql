-- ============================================================
-- China-v2 Migration 010 — Canonical HSK1 L10 editorial text
-- ============================================================
--
-- Learning-content source:
--   docs/references/hsk/sources/hsk1-2.pdf
--   SHA-256:
--     0a7522345f38c2be4d1b868ef69a25ed9d9fe34a8749fd64ed6454e95f0684fb
--   Lesson 10: printed pp. 70-77 (PDF file pages 86-93)
--   Money expressions: printed p. 72 (PDF file page 88)
--   Fruit dialogue/vocabulary: printed p. 73 (PDF file page 89)
--   Adjectival-predicate grammar: printed p. 74 (PDF file page 90)
--
-- The textbook supports the shopping/price context and the lesson language
-- points, but it does not state the additional second Chinese example or
-- parenthesized metric conversions that appeared only in historical migration
-- 002. The Thai text remains an editorial learning aid; the canonical policy
-- is to keep it concise and avoid adding claims beyond the cited lesson pages.
--
-- This migration updates five text values across four rows in place. It does
-- not delete rows or change surrogate IDs. Stable lesson, order, pattern,
-- speaker, and Hanzi values identify the rows. Rerunning it is semantically
-- idempotent.

\set ON_ERROR_STOP on

BEGIN;

LOCK TABLE grammar_points, dialogues IN SHARE ROW EXCLUSIVE MODE;

UPDATE grammar_points
SET explanation = 'ใช้แสดงความคิดเห็นหรือความรู้สึกว่าสิ่งนั้นมีระดับที่สูงเกินไป',
    example = '这个苹果太贵了！ (แอปเปิ้ลลูกนี้แพงเกินไปแล้ว!)'
WHERE lesson_id = 'hsk1-l10'
  AND sort_order = 1
  AND pattern = '太 + Adj + 了';

UPDATE grammar_points
SET explanation = 'โครงสร้างถามราคาของสิ่งของ โดยระบุหน่วยชั่งหรือตวงท้ายประโยคได้'
WHERE lesson_id = 'hsk1-l10'
  AND sort_order = 2
  AND pattern = 'Noun + 多少钱 + (Measure Noun) ?';

UPDATE dialogues
SET thai = 'งั้นสองหยวนห้าสิบต่อครึ่งกิโลละกันครับ'
WHERE lesson_id = 'hsk1-l10'
  AND sort_order = 4
  AND speaker = 'B'
  AND hanzi = '那两块五一斤吧。';

UPDATE dialogues
SET thai = 'ตกลงครับ ผมเอาสามจิน'
WHERE lesson_id = 'hsk1-l10'
  AND sort_order = 5
  AND speaker = 'A'
  AND hanzi = '行，我要三斤。';

DO $$
BEGIN
  IF (
    SELECT count(*)
    FROM grammar_points
    WHERE lesson_id = 'hsk1-l10'
      AND sort_order = 1
      AND pattern = '太 + Adj + 了'
      AND explanation = 'ใช้แสดงความคิดเห็นหรือความรู้สึกว่าสิ่งนั้นมีระดับที่สูงเกินไป'
      AND example = '这个苹果太贵了！ (แอปเปิ้ลลูกนี้แพงเกินไปแล้ว!)'
  ) <> 1 THEN
    RAISE EXCEPTION 'HSK1 L10 grammar point 1 is not canonical';
  END IF;

  IF (
    SELECT count(*)
    FROM grammar_points
    WHERE lesson_id = 'hsk1-l10'
      AND sort_order = 2
      AND pattern = 'Noun + 多少钱 + (Measure Noun) ?'
      AND explanation = 'โครงสร้างถามราคาของสิ่งของ โดยระบุหน่วยชั่งหรือตวงท้ายประโยคได้'
  ) <> 1 THEN
    RAISE EXCEPTION 'HSK1 L10 grammar point 2 is not canonical';
  END IF;

  IF (
    SELECT count(*)
    FROM dialogues
    WHERE lesson_id = 'hsk1-l10'
      AND sort_order = 4
      AND speaker = 'B'
      AND hanzi = '那两块五一斤吧。'
      AND thai = 'งั้นสองหยวนห้าสิบต่อครึ่งกิโลละกันครับ'
  ) <> 1 THEN
    RAISE EXCEPTION 'HSK1 L10 dialogue 4 is not canonical';
  END IF;

  IF (
    SELECT count(*)
    FROM dialogues
    WHERE lesson_id = 'hsk1-l10'
      AND sort_order = 5
      AND speaker = 'A'
      AND hanzi = '行，我要三斤。'
      AND thai = 'ตกลงครับ ผมเอาสามจิน'
  ) <> 1 THEN
    RAISE EXCEPTION 'HSK1 L10 dialogue 5 is not canonical';
  END IF;
END
$$;

COMMIT;
