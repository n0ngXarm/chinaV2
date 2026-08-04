import assert from "node:assert/strict";
import { test } from "node:test";

import { LESSON_13 } from "../../src/surfaces/group-3-8104/data/lesson-13.js";
import { FEATURED_LESSON, GROUP3_LESSONS, findLesson } from "../../src/surfaces/group-3-8104/data/lessons.js";

const LOCAL_PDF = /^docs\/references\/hsk\/sources\/hsk1-2\.pdf#printed-pages=.+&pdf-pages=.+$/;

test("Group 3 registry preserves Lesson 10 and features Lesson 13", () => {
  assert.deepEqual(GROUP3_LESSONS.map((lesson) => lesson.slug), [
    "lesson-10",
    "lesson-13",
    "lesson-1",
    "lesson-2",
    "lesson-3",
    "lesson-4",
    "lesson-5",
    "lesson-6",
    "lesson-7",
    "lesson-8",
    "lesson-9",
    "lesson-11",
    "lesson-1",
    "lesson-4",
    "lesson-9",
    "lesson-11",
    "lesson-2",
    "lesson-7",
  ]);
  assert.deepEqual(GROUP3_LESSONS.map((lesson) => lesson.level), [
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk1",
    "hsk2",
    "hsk2",
    "hsk2",
    "hsk2",
    "hsk3",
    "hsk3",
  ]);
  assert.equal(FEATURED_LESSON, LESSON_13);
  assert.equal(findLesson("hsk1", "lesson-10")?.number, 10);
  assert.equal(findLesson("hsk1", "lesson-13"), LESSON_13);
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 11]) assert.ok(findLesson("hsk1", `lesson-${n}`), `hsk1 lesson-${n} registered`);
  assert.ok(findLesson("hsk2", "lesson-1") && findLesson("hsk2", "lesson-11"));
  assert.ok(findLesson("hsk3", "lesson-2") && findLesson("hsk3", "lesson-7"));
});

const NEW_HSK1 = (item) => item.level === "hsk1" && item.number <= 9 && item.number !== 10;

test("every new HSK1 lesson carries the HSK1 content contract", () => {
  for (const lesson of GROUP3_LESSONS.filter(NEW_HSK1)) {
    assert.ok(lesson.vocabulary.length >= 10, `${lesson.id} vocabulary count`);
    assert.ok(lesson.grammarFocus.length >= 2, `${lesson.id} grammar focus count`);
    assert.equal(lesson.scenes.length, 3, `${lesson.id} scene count`);
    assert.equal(lesson.translationPolicy.kind, "editorial-aid", `${lesson.id} translation policy`);
    assert.ok(lesson.vocabulary.every((word) => word.translationKind === "editorial-aid"), `${lesson.id} vocab translations`);
    for (const [index, scene] of lesson.scenes.entries()) {
      assert.ok(
        scene.lines.length >= 2 && scene.lines.length <= 8,
        `${lesson.id} scene ${index + 1} has ${scene.lines.length} lines (2–8)`,
      );
      assert.ok(scene.qte && scene.builder && scene.lines.length > 0, `${lesson.id} scene ${index + 1} activities`);
    }
    assert.ok(lesson.source.file, `${lesson.id} source file`);
  }
});

test("every Group 3 lesson carries the shared content contract", () => {
  const legacy = findLesson("hsk1", "lesson-10");
  assert.ok(legacy.vocabulary.length > 0 && legacy.scenes.length > 0, "legacy Lesson 10 stays readable");
  const hsk1New = GROUP3_LESSONS.filter(NEW_HSK1);
  for (const lesson of GROUP3_LESSONS.filter((item) => item.level !== "hsk1")) {
    assert.equal(lesson.vocabulary.length, 20, `${lesson.id} vocabulary count`);
    assert.equal(lesson.grammarFocus.length, 3, `${lesson.id} grammar focus count`);
    assert.equal(lesson.scenes.length, 3, `${lesson.id} scene count`);
    assert.equal(lesson.translationPolicy.kind, "editorial-aid", `${lesson.id} translation policy`);
    for (const [index, scene] of lesson.scenes.entries()) {
      assert.ok(
        scene.lines.length >= 4 && scene.lines.length <= 8,
        `${lesson.id} scene ${index + 1} has ${scene.lines.length} lines (4–8)`,
      );
    }
    assert.ok(lesson.source.file, `${lesson.id} source file`);
  }
  for (const lesson of hsk1New) {
    assert.equal(lesson.source.file, "hsk1-2.pdf", `${lesson.id} source file`);
  }
});

test("every Group 3 learning row carries a local PDF source reference", () => {
  const pdfByLevel = {
    hsk1: /^docs\/references\/hsk\/sources\/hsk1-2\.pdf#printed-pages=.+&pdf-pages=.+$/,
    hsk2: /^docs\/references\/hsk\/sources\/hsk2\.pdf#printed-pages=.+&pdf-pages=.+$/,
    hsk3: /^docs\/references\/hsk\/sources\/hsk3\.pdf#printed-pages=.+&pdf-pages=.+$/,
  };
  for (const lesson of [
    ...GROUP3_LESSONS.filter((item) => item.level !== "hsk1"),
    ...GROUP3_LESSONS.filter(NEW_HSK1),
  ]) {
    const pattern = pdfByLevel[lesson.level];
    assert.ok(pattern, `${lesson.id} has a known level`);
    const rows = [
      lesson,
      ...lesson.objectives,
      ...lesson.contents,
      ...lesson.vocabulary,
      ...lesson.grammarFocus,
      ...lesson.scenes,
      ...lesson.scenes.flatMap((scene) => [scene.qte, scene.builder, ...scene.lines]),
    ];
    for (const row of rows) assert.match(row.sourceRef, pattern);
  }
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

