import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildListenQuestions,
  buildMatchPairs,
  buildSpeedQuestions,
  formatTime,
  groupVocabByLevel,
  scoreForTime,
  shuffle,
} from "../../src/surfaces/group-2-8103/games/gameData.js";
import { hasStrokeData, strokeCountOf } from "../../src/surfaces/group-2-8103/games/strokeCount.js";

const LESSONS = [
  {
    id: "hsk1-l4",
    book_id: "HSK1",
    lesson_number: 4,
    title_zh: "我有两个孩子",
    vocabulary: [
      { hanzi: "有", pinyin: "yǒu", thai: "มี", example: "我有一个家。" },
      { hanzi: "家", pinyin: "jiā", thai: "บ้าน", example: "这是我家。" },
    ],
  },
  {
    id: "hsk1-l5",
    book_id: "HSK1",
    lesson_number: 5,
    title_zh: "今天我休息",
    vocabulary: [
      { hanzi: "今天", pinyin: "jīntiān", thai: "วันนี้", example: "今天我休息。" },
    ],
  },
  {
    id: "hsk2-l6",
    book_id: "HSK2",
    lesson_number: 6,
    title_zh: "小雪，生日快乐！",
    vocabulary: [
      { hanzi: "生日", pinyin: "shēngrì", thai: "วันเกิด", example: "今天是我的生日。" },
      { hanzi: "快乐", pinyin: "kuàilè", thai: "มีความสุข", example: "生日快乐。" },
      { hanzi: "蛋糕", pinyin: "dàngāo", thai: "เค้ก", example: "这个蛋糕很大。" },
      { hanzi: "礼物", pinyin: "lǐwù", thai: "ของขวัญ", example: "这是你的礼物。" },
      { hanzi: "送", pinyin: "sòng", thai: "ส่ง", example: "我送你礼物。" },
    ],
  },
];

function seededRng() {
  let seed = 42;
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

test("groupVocabByLevel groups words by book_id and flattens vocabulary", () => {
  const byLevel = groupVocabByLevel(LESSONS);
  assert.deepEqual(Object.keys(byLevel), ["HSK1", "HSK2", "HSK3"]);
  assert.equal(byLevel.HSK1.length, 3);
  assert.equal(byLevel.HSK2.length, 5);
  assert.equal(byLevel.HSK1[0].book_id, "HSK1");
  assert.equal(byLevel.HSK1[0].lessonNumber, 4);
  assert.equal(byLevel.HSK2[2].hanzi, "蛋糕");
  assert.equal(byLevel.HSK3.length, 0);
});

test("groupVocabByLevel survives empty vocabulary and null lessons", () => {
  const byLevel = groupVocabByLevel([{ book_id: "HSK1", vocabulary: [] }, null]);
  assert.deepEqual(byLevel.HSK1, []);
  assert.deepEqual(byLevel.HSK3, []);
});

test("shuffle returns same items in random order", () => {
  const input = [1, 2, 3, 4, 5];
  const output = shuffle(input, seededRng());
  assert.deepEqual([...output].sort((a, b) => a - b), [1, 2, 3, 4, 5]);
  assert.notDeepEqual(output, input);
});

test("buildMatchPairs produces paired hanzi + meaning cards", () => {
  const cards = buildMatchPairs(groupVocabByLevel(LESSONS).HSK1, seededRng());
  assert.ok(cards.length % 2 === 0);
  const pairCount = cards.reduce((max, card) => Math.max(max, card.pairId), 0) + 1;
  assert.equal(cards.length, pairCount * 2);
  const hanziCards = cards.filter((card) => card.side === "hanzi");
  const meaningCards = cards.filter((card) => card.side === "meaning");
  assert.equal(hanziCards.length, meaningCards.length);
  assert.ok(hanziCards.every((card) => card.text && card.sub));
});

test("buildListenQuestions offers 4 thai options including the answer", () => {
  const questions = buildListenQuestions(groupVocabByLevel(LESSONS).HSK2, seededRng());
  assert.equal(questions.length, 5);
  for (const question of questions) {
    assert.equal(question.options.length, 4);
    assert.ok(question.options.includes(question.answer));
    assert.equal(question.answer, question.word.thai);
    assert.ok(question.word.pinyin);
  }
});

test("buildSpeedQuestions offers 4 options including the answer across 3 question types", () => {
  const questions = buildSpeedQuestions(groupVocabByLevel(LESSONS).HSK2, seededRng());
  assert.equal(questions.length, 5);
  for (const question of questions) {
    assert.equal(question.options.length, 4);
    assert.ok(question.options.includes(question.answer));
    assert.ok(question.promptText);
    assert.ok(question.answer);
  }
});

test("scoreForTime rewards fast answers and floors at base score", () => {
  const fast = scoreForTime(100);
  const slow = scoreForTime(10000);
  assert.ok(fast > slow);
  assert.equal(scoreForTime(99999), 100);
});

test("formatTime shows whole seconds", () => {
  assert.equal(formatTime(0), "0s");
  assert.equal(formatTime(1999), "2s");
  assert.equal(formatTime(30000), "30s");
});

test("strokeCountOf sums per-character stroke counts", () => {
  assert.equal(strokeCountOf("生日"), 9);
  assert.equal(strokeCountOf("家"), 10);
  assert.ok(strokeCountOf("") === 0);
});

test("hasStrokeData is true only when every character is known", () => {
  assert.equal(hasStrokeData("家"), true);
  assert.equal(hasStrokeData("生日"), true);
  assert.equal(hasStrokeData("家庭"), false);
});
