/**
 * Group 3 Arcade Games - Data Engine & Scoring Standards
 */

// ============ Scoring Standards ============

export const THAI_GRADE_TABLE = [
  { min: 80, grade: "A",  gpa: 4.0, th: "ดีเยี่ยม",  en: "Excellent" },
  { min: 75, grade: "B+", gpa: 3.5, th: "ดีมาก",    en: "Very Good" },
  { min: 70, grade: "B",  gpa: 3.0, th: "ดี",       en: "Good" },
  { min: 65, grade: "C+", gpa: 2.5, th: "ดีพอใช้",  en: "Fairly Good" },
  { min: 60, grade: "C",  gpa: 2.0, th: "พอใช้",    en: "Fair" },
  { min: 55, grade: "D+", gpa: 1.5, th: "อ่อน",     en: "Poor" },
  { min: 50, grade: "D",  gpa: 1.0, th: "อ่อนมาก",  en: "Very Poor" },
  { min: 0,  grade: "F",  gpa: 0.0, th: "ตก",       en: "Fail" },
];

export const HSK_BAND_TABLE = [
  { min: 90, zh: "优秀", pinyin: "yōuxiù",   th: "ดีเยี่ยม", en: "Excellent" },
  { min: 75, zh: "良好", pinyin: "liánghǎo", th: "ดี",       en: "Good" },
  { min: 60, zh: "及格", pinyin: "jígé",      th: "ผ่าน",     en: "Pass" },
  { min: 0,  zh: "不及格", pinyin: "bù jígé", th: "ไม่ผ่าน",  en: "Fail" },
];

const CEFR_MAP = { hsk1: "A1", hsk2: "A2", hsk3: "B1" };

export function evaluateScore(correct, total, hskLevel = "hsk1") {
  const accuracy = total > 0 ? (correct / total) * 100 : 0;

  const thaiGrade = THAI_GRADE_TABLE.find((t) => accuracy >= t.min) || THAI_GRADE_TABLE[THAI_GRADE_TABLE.length - 1];
  const hskBand = HSK_BAND_TABLE.find((t) => accuracy >= t.min) || HSK_BAND_TABLE[HSK_BAND_TABLE.length - 1];

  const stars =
    accuracy >= 95 ? 3 :
    accuracy >= 80 ? 2 :
    accuracy >= 60 ? 1 : 0;

  const cefr = CEFR_MAP[hskLevel] || "A1";

  const hskMaxScore = hskLevel === "hsk3" ? 300 : 200;
  const hskPassScore = hskLevel === "hsk3" ? 180 : 120;
  const hskSimulatedScore = Math.round((accuracy / 100) * hskMaxScore);
  const hskPassed = hskSimulatedScore >= hskPassScore;

  return {
    accuracy: Math.round(accuracy * 10) / 10,
    correct,
    total,
    thaiGrade,
    hskBand,
    stars,
    cefr,
    hskRef: {
      level: hskLevel.toUpperCase(),
      simulatedScore: hskSimulatedScore,
      maxScore: hskMaxScore,
      passScore: hskPassScore,
      passed: hskPassed,
    },
  };
}

// ============ Utility ============

export function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ============ Game Data Builders ============

function getRandomDistractors(options, target, count, key) {
  const filtered = options.filter(opt => opt[key] !== target[key]);
  return shuffle(filtered).slice(0, count);
}

export function buildBlitzQuestions(vocabulary) {
  const questions = [];
  const words = Object.values(vocabulary);
  if (words.length < 4) return [];

  // Generate 100 random questions for "endless" feel (we can generate more if needed on the fly, but 100 is plenty for one run)
  for (let i = 0; i < 100; i++) {
    const target = words[Math.floor(Math.random() * words.length)];
    const distractors = getRandomDistractors(words, target, 3, "th");
    const options = shuffle([
      { text: target.th, isCorrect: true },
      ...distractors.map(d => ({ text: d.th, isCorrect: false }))
    ]);
    questions.push({
      hanzi: target.hanzi,
      pinyin: target.pinyin,
      th: target.th,
      options
    });
  }
  return questions;
}

export function buildMatchCards(vocabulary, pairCount) {
  const words = shuffle(Object.values(vocabulary)).slice(0, pairCount);
  const cards = [];
  
  words.forEach((word, index) => {
    // Chinese card
    cards.push({
      id: `zh-${index}`,
      matchId: index,
      type: 'zh',
      content: word.hanzi,
      pinyin: word.pinyin
    });
    // Thai card
    cards.push({
      id: `th-${index}`,
      matchId: index,
      type: 'th',
      content: word.th
    });
  });
  
  return shuffle(cards);
}

export function buildListenQuestions(vocabulary, optionCount) {
  const words = Object.values(vocabulary);
  const target = words[Math.floor(Math.random() * words.length)];
  const distractors = getRandomDistractors(words, target, Math.max(3, optionCount - 1), "th");
  const options = shuffle([
    { text: target.th, isCorrect: true },
    ...distractors.map(d => ({ text: d.th, isCorrect: false }))
  ]);
  
  return {
    hanzi: target.hanzi,
    pinyin: target.pinyin,
    th: target.th,
    options
  };
}

export function buildPinyinQuestions(vocabulary) {
  const questions = [];
  const words = Object.values(vocabulary);
  if (words.length < 4) return [];

  // Generate 50 questions
  for (let i = 0; i < 50; i++) {
    const target = words[Math.floor(Math.random() * words.length)];
    const distractors = getRandomDistractors(words, target, 3, "pinyin");
    const options = shuffle([
      { text: target.pinyin, isCorrect: true },
      ...distractors.map(d => ({ text: d.pinyin, isCorrect: false }))
    ]);
    questions.push({
      hanzi: target.hanzi,
      pinyin: target.pinyin,
      th: target.th,
      options
    });
  }
  return questions;
}

export function loadHighScores(gameKey) {
  try {
    const data = localStorage.getItem(`huayun_g3_${gameKey}`);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function saveHighScore(gameKey, scoreData) {
  const scores = loadHighScores(gameKey);
  scores.push(scoreData);
  scores.sort((a, b) => b.score - a.score);
  const top5 = scores.slice(0, 5);
  try {
    localStorage.setItem(`huayun_g3_${gameKey}`, JSON.stringify(top5));
  } catch (e) {
    // Ignore storage errors
  }
  return top5;
}
