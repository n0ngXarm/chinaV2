import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

import { COPY as SHARED_COPY } from "../../src/shared/lib/copy.js";
import {
  GROUP_TEXT,
} from "../../src/shared/features/group-portal/data/group-content.js";
import { SPEECH_BATTLE_COPY } from "../../src/shared/features/group-portal/data/speech-battle-copy.js";
import {
  chineseOnly,
  localizedLesson,
} from "../../src/shared/features/group-portal/group.utils.js";
import { COPY as GROUP3_COPY } from "../../src/surfaces/group-3-8104/content/copy.js";
import {
  LESSON_CONTENTS,
  LESSON_OBJECTIVES,
  LESSON_VOCABULARY,
  SOURCE,
  STORY_SCENES,
} from "../../src/surfaces/group-3-8104/content/lessons/hsk1/lesson-10/content.js";

/*
Test cases:
1. TH/ZH/EN copy trees expose identical keys without undefined content.
2. All Group 3 learning rows carry a local PDF source reference.
3. Generic English lesson mode uses the verified-unavailable policy, not Thai fallback.
4. Thai and Chinese lesson modes localize only their intended fields.
5. Every main surface cycles TH -> ZH -> EN -> TH.
*/

function assertCopyShape(copy, label) {
  const languages = ["th", "zh", "en"];
  const keys = Object.keys(copy.th).sort();
  for (const language of languages) {
    assert.deepEqual(Object.keys(copy[language]).sort(), keys, `${label}.${language} keys`);
    for (const [key, value] of Object.entries(copy[language])) {
      assert.notEqual(value, undefined, `${label}.${language}.${key}`);
      assert.notEqual(value, null, `${label}.${language}.${key}`);
      if (typeof value === "string") {
        assert.equal(value.includes("undefined"), false, `${label}.${language}.${key}`);
        assert.notEqual(value.trim(), "", `${label}.${language}.${key}`);
      }
    }
  }
}

test("all public copy dictionaries have complete TH/ZH/EN key parity", () => {
  assertCopyShape(SHARED_COPY, "shared");
  assertCopyShape(GROUP_TEXT, "group");
  assertCopyShape(SPEECH_BATTLE_COPY, "speech");
  assertCopyShape(GROUP3_COPY, "group3");
});

test("Group 3 source-backed content points only to the local HSK PDF", () => {
  const sourceRows = [
    SOURCE,
    ...LESSON_OBJECTIVES,
    ...LESSON_CONTENTS,
    ...LESSON_VOCABULARY,
    ...STORY_SCENES,
  ];

  assert.equal(SOURCE.file, "hsk1-2.pdf");
  for (const row of sourceRows) {
    assert.equal(typeof row.sourceRef, "string");
    assert.match(
      row.sourceRef,
      /^docs\/references\/hsk\/sources\/hsk1-2\.pdf#printed-pages=.+&pdf-pages=.+$/,
    );
  }
});

test("English lesson policy removes unverified translated learning content", () => {
  const lesson = {
    id: "hsk9-test",
    sourceRef: "unverified",
    vocabulary: [{
      hanzi: "你好",
      thai: "สวัสดี",
      example: "你好。（สวัสดี）",
      sourceRef: "unverified",
    }],
    grammar: [{
      explanation: "คำอธิบาย",
      example: "你好。（สวัสดี）",
      sourceRef: "unverified",
    }],
    dialogues: [{
      hanzi: "你好。",
      thai: "สวัสดี",
      sourceRef: "unverified",
    }],
    quiz: [{ id: 1, question: "คำถาม", options: [] }],
  };

  const localized = localizedLesson(lesson, "en");
  assert.equal(localized.sourceRef, null);
  assert.equal(localized.vocabulary[0].meaning, GROUP_TEXT.en.educationalUnavailable);
  assert.equal(localized.vocabulary[0].example, "你好。");
  assert.equal(localized.vocabulary[0].sourceRef, null);
  assert.equal(localized.grammar[0].explanation, GROUP_TEXT.en.educationalUnavailable);
  assert.equal(localized.grammar[0].example, "你好。");
  assert.equal(localized.dialogues[0].translation, GROUP_TEXT.en.educationalUnavailable);
  assert.deepEqual(localized.quiz, []);
  assert.equal(
    [
      localized.vocabulary[0].meaning,
      localized.vocabulary[0].example,
      localized.grammar[0].explanation,
      localized.grammar[0].example,
      localized.dialogues[0].translation,
    ].some((value) => value.includes("สวัสดี")),
    false,
  );
});

test("Thai and Chinese localization preserve intended source fields and reject unknown languages", () => {
  const lesson = {
    id: "hsk1-l10",
    vocabulary: [{
      hanzi: "苹果",
      thai: "แอปเปิล",
      example: "苹果。（แอปเปิล）",
    }],
    grammar: [{
      explanation: "คำอธิบาย",
      example: "苹果。（แอปเปิล）",
    }],
    dialogues: [{ hanzi: "苹果。", thai: "แอปเปิล" }],
    quiz: [],
  };

  assert.equal(localizedLesson(lesson, "th").vocabulary[0].meaning, "แอปเปิล");
  assert.equal(localizedLesson(lesson, "zh").vocabulary[0].meaning, "一种常见水果");
  assert.equal(chineseOnly("苹果。（แอปเปิล）"), "苹果。");
  assert.throws(() => localizedLesson(lesson, "fr"), RangeError);
});

test("central and generic controls cycle languages while Group 3 exposes direct language controls", async () => {
  const [centralSource, genericGroupSource, group3AppSource, group3LayoutSource] = await Promise.all([
    readFile(new URL("../../src/surfaces/central-8101/CentralApp.jsx", import.meta.url), "utf8"),
    readFile(new URL("../../src/shared/features/group-portal/GroupPortalApp.jsx", import.meta.url), "utf8"),
    readFile(new URL("../../src/surfaces/group-3-8104/app/Group3App.jsx", import.meta.url), "utf8"),
    readFile(new URL("../../src/surfaces/group-3-8104/shared/components/StoryLayout.jsx", import.meta.url), "utf8"),
  ]);

  for (const source of [centralSource, genericGroupSource]) {
    assert.match(source, /current === "th"\) return "zh"/);
    assert.match(source, /current === "zh"\) return "en"/);
    assert.match(source, /return "th"/);
  }

  assert.match(group3AppSource, /onLanguage=\{setLanguage\}/);
  assert.match(
    group3LayoutSource,
    /if \(event\.key !== "Enter" && event\.key !== " "\) return;\s*event\.preventDefault\(\);\s*onLanguage\(nextLanguage\);/,
  );
  for (const language of ["th", "zh", "en"]) {
    assert.match(
      group3LayoutSource,
      new RegExp(
        `onClick=\\{\\(\\) => onLanguage\\("${language}"\\)\\}[\\s\\S]*?role="button"[\\s\\S]*?aria-pressed=\\{language === "${language}"\\}[\\s\\S]*?onKeyDown=\\{\\(event\\) => activateLanguageOnKeyDown\\(event, "${language}"\\)\\}`,
      ),
    );
  }
});
