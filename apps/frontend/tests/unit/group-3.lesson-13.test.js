import assert from "node:assert/strict";
import { test } from "node:test";

import { LESSON_13 } from "../../src/surfaces/group-3-8104/data/lesson-13.js";
import { FEATURED_LESSON, GROUP3_LESSONS, findLesson } from "../../src/surfaces/group-3-8104/data/lessons.js";

const LOCAL_PDF = /^docs\/references\/hsk\/sources\/hsk1-2\.pdf#printed-pages=.+&pdf-pages=.+$/;

test("Group 3 registry preserves Lesson 10 and features Lesson 13", () => {
  assert.deepEqual(GROUP3_LESSONS.map((lesson) => lesson.slug), ["lesson-10", "lesson-13"]);
  assert.equal(FEATURED_LESSON, LESSON_13);
  assert.equal(findLesson("hsk1", "lesson-10")?.number, 10);
  assert.equal(findLesson("hsk1", "lesson-13"), LESSON_13);
});

test("Lesson 13 matches the verified PDF content contract", () => {
  assert.equal(LESSON_13.title.zh, "请给我一杯茶");
  assert.equal(LESSON_13.source.printedPages, "95–102");
  assert.equal(LESSON_13.source.pdfPages, "111–118");
  assert.equal(LESSON_13.vocabulary.length, 20);
  assert.equal(LESSON_13.grammarFocus.length, 3);
  assert.deepEqual(LESSON_13.scenes.map((scene) => scene.lines.length), [4, 4, 6]);
  assert.deepEqual(LESSON_13.scenes.map((scene) => scene.qte.correct), ["那个小店卖不卖手机？", "牛奶", "茶"]);
  assert.deepEqual(LESSON_13.scenes.map((scene) => scene.builder.answer.join("")), [
    "你可以打电话问一下",
    "请给我一杯牛奶",
    "请给我一杯茶吧",
  ]);
});

test("every Lesson 13 learning row carries a local PDF source reference", () => {
  const rows = [
    LESSON_13,
    ...LESSON_13.objectives,
    ...LESSON_13.contents,
    ...LESSON_13.vocabulary,
    ...LESSON_13.grammarFocus,
    ...LESSON_13.scenes,
    ...LESSON_13.scenes.flatMap((scene) => [scene.qte, scene.builder, ...scene.lines]),
  ];
  for (const row of rows) assert.match(row.sourceRef, LOCAL_PDF);
});

test("Lesson 13 Thai content is explicitly editorial aid", () => {
  assert.equal(LESSON_13.translationPolicy.kind, "editorial-aid");
  assert.ok(LESSON_13.vocabulary.every((word) => word.translationKind === "editorial-aid"));
});

