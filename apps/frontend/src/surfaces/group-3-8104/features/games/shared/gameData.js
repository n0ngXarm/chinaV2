/**
 * Group 3 Arcade data, scoring, localization, and storage contracts.
 */

export const GAME_ROUND_LIMITS = Object.freeze({ blitz: 15, dash: 15, sprint: 12 });

export const GAME_DEFINITIONS = Object.freeze([
  { id: "blitz", slug: "vocab-blitz", icon: "速", asset: "vocab-blitz" },
  { id: "frenzy", slug: "card-frenzy", icon: "对", asset: "card-frenzy" },
  { id: "sprint", slug: "sound-sprint", icon: "听", asset: "sound-sprint" },
  { id: "dash", slug: "pinyin-dash", icon: "音", asset: "pinyin-dash" },
]);

export const GAME_COPY = Object.freeze({
  th: {
    arcadeTitle: "เกมเสริม Arcade",
    arcadeIntro: "เลือกเกมสั้นจากคำศัพท์ของบทนี้ แล้วฝึกซ้ำได้ตามจังหวะของคุณ",
    backLesson: "กลับไปบทเรียน",
    backHub: "ออกจากเกม",
    bestScore: "สถิติสูงสุด",
    noScore: "ยังไม่มีคะแนน",
    play: "เลือกเกมนี้",
    start: "เริ่มเกม",
    rulesTitle: "วิธีเล่น",
    readyHint: "ตัวจับเวลาจะเริ่มหลังจากกดเริ่ม",
    paused: "หยุดชั่วคราวเพราะแท็บนี้ไม่แสดงอยู่",
    score: "คะแนน",
    lives: "โอกาส",
    combo: "คอมโบ",
    moves: "จำนวนครั้ง",
    progress: "ความคืบหน้า",
    time: "เวลาเหลือ",
    playSound: "เล่นเสียงคำศัพท์",
    replaySound: "ฟังอีกครั้ง",
    soundPlaying: "กำลังเล่นเสียง",
    soundReady: "ฟังจบแล้ว เลือกคำตอบได้",
    soundBlocked: "เบราว์เซอร์ไม่อนุญาตให้เล่นเสียง กดฟังอีกครั้ง",
    soundUnavailable: "ไม่สามารถเล่นเสียงได้ในขณะนี้ ลองอีกครั้ง",
    turbo: "โหมดเทอร์โบ",
    resultTitle: "ผลการเล่น",
    practiceNote: "คะแนนนี้ใช้เพื่อฝึกซ้อมในบทเรียน ไม่ใช่ผลสอบ HSK อย่างเป็นทางการ",
    accuracy: "ความแม่นยำ",
    grade: "ระดับการฝึก",
    hskPractice: "คะแนนฝึกเทียบสเกล HSK",
    cefrReference: "ระดับเนื้อหาอ้างอิง",
    totalScore: "คะแนนรวม",
    correct: "ตอบถูก",
    maxCombo: "คอมโบสูงสุด",
    rounds: "รอบที่เล่น",
    leaderboard: "สถิติของบทนี้ · 5 อันดับ",
    emptyLeaderboard: "ยังไม่มีสถิติของบทนี้",
    playAgain: "เล่นอีกครั้ง",
    guest: "ผู้เรียน",
    correctStatus: "ถูกต้อง",
    wrongStatus: "ยังไม่ถูก",
    timeoutStatus: "หมดเวลา",
    games: {
      blitz: { title: "Vocab Blitz · ความหมาย", desc: "เลือกความหมายให้ถูกก่อนหมดเวลา", rules: ["เลือกความหมายของคำจีน", "มี 3 โอกาสและทั้งหมด 15 ข้อ", "ตอบต่อเนื่องเพื่อเพิ่มคอมโบ"] },
      frenzy: { title: "Card Frenzy · จับคู่", desc: "จับคู่คำศัพท์จีนกับความหมายไทย", rules: ["เปิดไพ่ครั้งละ 2 ใบ", "จับคู่คำจีนกับความหมายไทย", "จับคู่ครบ 6 คู่ด้วยจำนวนครั้งให้น้อยที่สุด"] },
      sprint: { title: "Sound Sprint · ฟังเสียง", desc: "ฟังคำจีนแล้วเลือกความหมายที่ได้ยิน", rules: ["กดเล่นเสียงก่อนทุกข้อ", "เลือกความหมายหลังเสียงจบ", "มี 3 โอกาสและทั้งหมด 12 ข้อ"] },
      dash: { title: "Pinyin Dash · พินอิน", desc: "เลือกพินอินให้ตรงกับอักษรจีน", rules: ["เลือกพินอินของคำที่แสดง", "มี 3 โอกาสและทั้งหมด 15 ข้อ", "ตอบต่อเนื่อง 5 ข้อเพื่อเปิดเทอร์โบ"] },
    },
  },
  zh: {
    arcadeTitle: "课后小游戏",
    arcadeIntro: "用本课词语进行短时练习，可按自己的节奏重复挑战。",
    backLesson: "返回课文",
    backHub: "退出游戏",
    bestScore: "最高记录",
    noScore: "暂无成绩",
    play: "选择此游戏",
    start: "开始游戏",
    rulesTitle: "玩法",
    readyHint: "点击开始后才会计时",
    paused: "页面暂时不可见，游戏已暂停",
    score: "得分",
    lives: "机会",
    combo: "连击",
    moves: "翻牌次数",
    progress: "进度",
    time: "剩余时间",
    playSound: "播放词语",
    replaySound: "再听一次",
    soundPlaying: "正在播放",
    soundReady: "播放完毕，可以作答",
    soundBlocked: "浏览器阻止了音频，请再点一次",
    soundUnavailable: "暂时无法播放，请重试",
    turbo: "加速模式",
    resultTitle: "练习结果",
    practiceNote: "本成绩仅供课内练习，不是官方 HSK 考试成绩。",
    accuracy: "正确率",
    grade: "练习等级",
    hskPractice: "HSK 比例练习分",
    cefrReference: "内容参考等级",
    totalScore: "总分",
    correct: "答对",
    maxCombo: "最高连击",
    rounds: "完成轮数",
    leaderboard: "本课记录 · 前五名",
    emptyLeaderboard: "本课还没有记录",
    playAgain: "再玩一次",
    guest: "学习者",
    correctStatus: "回答正确",
    wrongStatus: "回答错误",
    timeoutStatus: "时间到",
    games: {
      blitz: { title: "Vocab Blitz · 词义快选", desc: "在倒计时结束前选出正确词义", rules: ["选择汉字的正确意思", "共有 15 题和 3 次机会", "连续答对可提高连击"] },
      frenzy: { title: "Card Frenzy · 翻牌配对", desc: "把中文词语与泰语词义配成一组", rules: ["每次翻开两张牌", "配对中文和泰语词义", "用尽量少的次数完成 6 组"] },
      sprint: { title: "Sound Sprint · 听音快选", desc: "听中文发音并选择正确词义", rules: ["每题先点击播放", "声音结束后才能作答", "共有 12 题和 3 次机会"] },
      dash: { title: "Pinyin Dash · 拼音冲刺", desc: "为汉字选择正确的拼音", rules: ["选择屏幕汉字的拼音", "共有 15 题和 3 次机会", "连续答对 5 题进入加速模式"] },
    },
  },
  en: {
    arcadeTitle: "Bonus Arcade",
    arcadeIntro: "Choose a short game built from this lesson, then practise again at your own pace.",
    backLesson: "Back to lesson",
    backHub: "Exit game",
    bestScore: "Best score",
    noScore: "No score yet",
    play: "Choose this game",
    start: "Start game",
    rulesTitle: "How to play",
    readyHint: "The timer starts only after you press Start",
    paused: "Game paused while this tab is hidden",
    score: "Score",
    lives: "Lives",
    combo: "Combo",
    moves: "Moves",
    progress: "Progress",
    time: "Time left",
    playSound: "Play word audio",
    replaySound: "Play audio again",
    soundPlaying: "Audio is playing",
    soundReady: "Audio finished. Choose an answer.",
    soundBlocked: "The browser blocked audio. Try playing it again.",
    soundUnavailable: "Audio is unavailable right now. Try again.",
    turbo: "Turbo mode",
    resultTitle: "Game results",
    practiceNote: "This is a lesson practice score, not an official HSK examination result.",
    accuracy: "Accuracy",
    grade: "Practice band",
    hskPractice: "HSK-scale practice score",
    cefrReference: "Content reference",
    totalScore: "Total score",
    correct: "Correct",
    maxCombo: "Best combo",
    rounds: "Rounds played",
    leaderboard: "This lesson · Top 5",
    emptyLeaderboard: "No records for this lesson yet",
    playAgain: "Play again",
    guest: "Learner",
    correctStatus: "Correct",
    wrongStatus: "Not quite",
    timeoutStatus: "Time is up",
    games: {
      blitz: { title: "Vocab Blitz · Meaning", desc: "Pick the right meaning before time runs out", rules: ["Choose the meaning of the Chinese word", "Complete 15 prompts with 3 lives", "Build a combo with consecutive answers"] },
      frenzy: { title: "Card Frenzy · Match", desc: "Match Chinese vocabulary with its Thai meaning", rules: ["Turn over two cards at a time", "Match each Chinese word to its Thai meaning", "Complete 6 pairs in as few moves as possible"] },
      sprint: { title: "Sound Sprint · Listen", desc: "Hear a Chinese word and choose its meaning", rules: ["Play the audio before every answer", "Answer only after the audio finishes", "Complete 12 prompts with 3 lives"] },
      dash: { title: "Pinyin Dash", desc: "Choose the pinyin that matches each Chinese word", rules: ["Choose the pinyin for the shown word", "Complete 15 prompts with 3 lives", "Reach a 5-answer combo to activate Turbo"] },
    },
  },
});

export const THAI_GRADE_TABLE = Object.freeze([
  { min: 80, grade: "A", gpa: 4.0, th: "ดีเยี่ยม", en: "Excellent", zh: "优秀" },
  { min: 75, grade: "B+", gpa: 3.5, th: "ดีมาก", en: "Very good", zh: "很好" },
  { min: 70, grade: "B", gpa: 3.0, th: "ดี", en: "Good", zh: "良好" },
  { min: 65, grade: "C+", gpa: 2.5, th: "ดีพอใช้", en: "Fairly good", zh: "较好" },
  { min: 60, grade: "C", gpa: 2.0, th: "พอใช้", en: "Fair", zh: "合格" },
  { min: 55, grade: "D+", gpa: 1.5, th: "ควรฝึกเพิ่ม", en: "Keep practising", zh: "继续练习" },
  { min: 50, grade: "D", gpa: 1.0, th: "ควรทบทวน", en: "Review needed", zh: "需要复习" },
  { min: 0, grade: "F", gpa: 0, th: "เริ่มใหม่ได้", en: "Try again", zh: "再试一次" },
]);

export const HSK_BAND_TABLE = Object.freeze([
  { min: 90, zh: "优秀", pinyin: "yōuxiù", th: "ดีเยี่ยม", en: "Excellent" },
  { min: 75, zh: "良好", pinyin: "liánghǎo", th: "ดี", en: "Good" },
  { min: 60, zh: "及格", pinyin: "jígé", th: "ผ่านเกณฑ์ฝึก", en: "Practice target met" },
  { min: 0, zh: "继续练习", pinyin: "jìxù liànxí", th: "ฝึกต่ออีกนิด", en: "Keep practising" },
]);

const CEFR_MAP = Object.freeze({ hsk1: "A1", hsk2: "A2", hsk3: "B1" });

const finiteNumber = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function languageCopy(language = "th") {
  return GAME_COPY[language] || GAME_COPY.th;
}

export function lessonTitle(lesson, language = "th") {
  const title = lesson?.title || {};
  return ({ th: title.thAid, zh: title.zh, en: title.en }[language] || title.thAid || title.zh || title.en || "—").trim();
}

export function evaluateScore(correct, total, hskLevel = "hsk1") {
  const safeTotal = Math.max(0, Math.floor(finiteNumber(total)));
  const safeCorrect = clamp(Math.floor(finiteNumber(correct)), 0, safeTotal);
  const accuracy = clamp(safeTotal > 0 ? (safeCorrect / safeTotal) * 100 : 0, 0, 100);
  const thaiGrade = THAI_GRADE_TABLE.find((item) => accuracy >= item.min) || THAI_GRADE_TABLE.at(-1);
  const hskBand = HSK_BAND_TABLE.find((item) => accuracy >= item.min) || HSK_BAND_TABLE.at(-1);
  const stars = accuracy >= 95 ? 3 : accuracy >= 80 ? 2 : accuracy >= 60 ? 1 : 0;
  const level = Object.hasOwn(CEFR_MAP, hskLevel) ? hskLevel : "hsk1";
  const hskMaxScore = level === "hsk3" ? 300 : 200;
  const hskPassScore = level === "hsk3" ? 180 : 120;
  const hskSimulatedScore = clamp(Math.round((accuracy / 100) * hskMaxScore), 0, hskMaxScore);
  return {
    accuracy: Math.round(accuracy * 10) / 10,
    correct: safeCorrect,
    total: safeTotal,
    thaiGrade,
    hskBand,
    stars,
    cefr: CEFR_MAP[level],
    hskRef: { level: level.toUpperCase(), simulatedScore: hskSimulatedScore, maxScore: hskMaxScore, passScore: hskPassScore, passed: hskSimulatedScore >= hskPassScore },
  };
}

export function shuffle(array, rng = Math.random) {
  const arr = Array.isArray(array) ? [...array] : [];
  const random = typeof rng === "function" ? rng : Math.random;
  for (let index = arr.length - 1; index > 0; index -= 1) {
    const swapIndex = clamp(Math.floor(random() * (index + 1)), 0, index);
    [arr[index], arr[swapIndex]] = [arr[swapIndex], arr[index]];
  }
  return arr;
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeVocabulary(vocabulary) {
  const unique = new Map();
  Object.values(vocabulary || {}).forEach((entry) => {
    const word = {
      hanzi: cleanText(entry?.hanzi),
      pinyin: cleanText(entry?.pinyin),
      th: cleanText(entry?.th || entry?.thAid),
      en: cleanText(entry?.en),
    };
    if (!word.hanzi || !word.pinyin || !word.th) return;
    const key = [word.hanzi, word.pinyin.toLocaleLowerCase(), word.th.toLocaleLowerCase()].join("|");
    if (!unique.has(key)) unique.set(key, word);
  });
  return [...unique.values()];
}

function distinctBy(words, field) {
  const seen = new Set();
  return words.filter((word) => {
    const value = cleanText(word[field]).toLocaleLowerCase();
    if (!value || seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

function makeChoiceQuestion(target, words, answerField, rng) {
  const candidates = distinctBy(words.filter((word) => word !== target && word[answerField] !== target[answerField]), answerField);
  const distractors = shuffle(candidates, rng).slice(0, 3);
  if (distractors.length < 3) return null;
  return {
    hanzi: target.hanzi,
    pinyin: target.pinyin,
    th: target.th,
    options: shuffle([
      { text: target[answerField], isCorrect: true },
      ...distractors.map((word) => ({ text: word[answerField], isCorrect: false })),
    ], rng),
  };
}

function buildQuestionSet(vocabulary, answerField, count, rng) {
  const words = normalizeVocabulary(vocabulary);
  if (distinctBy(words, answerField).length < 4) return [];
  const targets = [];
  while (targets.length < count) targets.push(...shuffle(words, rng));
  return targets.slice(0, count).map((target) => makeChoiceQuestion(target, words, answerField, rng)).filter(Boolean);
}

export function buildBlitzQuestions(vocabulary, count = GAME_ROUND_LIMITS.blitz, rng = Math.random) {
  if (typeof count === "function") return buildQuestionSet(vocabulary, "th", GAME_ROUND_LIMITS.blitz, count);
  return buildQuestionSet(vocabulary, "th", Math.max(1, Math.floor(finiteNumber(count, GAME_ROUND_LIMITS.blitz))), rng);
}

export function buildMatchCards(vocabulary, pairCount = 6, rng = Math.random) {
  const unique = distinctBy(distinctBy(normalizeVocabulary(vocabulary), "hanzi"), "th");
  const count = clamp(Math.floor(finiteNumber(pairCount, 6)), 1, unique.length);
  const words = shuffle(unique, rng).slice(0, count);
  return shuffle(words.flatMap((word, index) => [
    { id: `zh-${index}`, matchId: `pair-${index}`, type: "zh", content: word.hanzi, pinyin: word.pinyin },
    { id: `th-${index}`, matchId: `pair-${index}`, type: "th", content: word.th },
  ]), rng);
}

export function buildListenQuestions(vocabulary, optionCount = 4, rng = Math.random) {
  const words = normalizeVocabulary(vocabulary);
  if (words.length < optionCount) return null;
  const target = shuffle(words, rng)[0];
  const question = makeChoiceQuestion(target, words, "th", rng);
  if (!question) return null;
  return { ...question, options: question.options.slice(0, Math.max(2, optionCount)) };
}

export function buildListenQuestionSet(vocabulary, count = GAME_ROUND_LIMITS.sprint, rng = Math.random) {
  return buildQuestionSet(vocabulary, "th", Math.max(1, Math.floor(finiteNumber(count, GAME_ROUND_LIMITS.sprint))), rng);
}

export function buildPinyinQuestions(vocabulary, count = GAME_ROUND_LIMITS.dash, rng = Math.random) {
  if (typeof count === "function") return buildQuestionSet(vocabulary, "pinyin", GAME_ROUND_LIMITS.dash, count);
  return buildQuestionSet(vocabulary, "pinyin", Math.max(1, Math.floor(finiteNumber(count, GAME_ROUND_LIMITS.dash))), rng);
}

function storage() {
  try {
    return globalThis.localStorage || null;
  } catch {
    return null;
  }
}

function safeSegment(value, fallback) {
  const segment = String(value || fallback).toLocaleLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
  return segment || fallback;
}

export function highScoreStorageKey(scope) {
  if (typeof scope === "string") return `huayun_g3_${safeSegment(scope, "game")}`;
  const level = safeSegment(scope?.level, "hsk1");
  const lesson = safeSegment(scope?.lessonId || scope?.lesson || scope?.slug, "lesson");
  const game = safeSegment(scope?.game || scope?.gameId, "game");
  return `huayun_g3_score_v2_${level}_${lesson}_${game}`;
}

function validScore(entry, index = 0) {
  if (!entry || typeof entry !== "object") return null;
  const score = Math.max(0, Math.floor(finiteNumber(entry.score)));
  const stars = clamp(Math.floor(finiteNumber(entry.stars)), 0, 3);
  const accuracy = clamp(finiteNumber(entry.accuracy), 0, 100);
  return {
    runId: cleanText(entry.runId) || `legacy-${index}-${score}-${cleanText(entry.date)}`,
    name: cleanText(entry.name).slice(0, 32) || "Learner",
    score,
    stars,
    accuracy,
    date: Number.isNaN(Date.parse(entry.date)) ? "1970-01-01T00:00:00.000Z" : new Date(entry.date).toISOString(),
  };
}

export function rankHighScores(scores) {
  const byRun = new Map();
  (Array.isArray(scores) ? scores : []).forEach((entry, index) => {
    const valid = validScore(entry, index);
    if (!valid) return;
    const previous = byRun.get(valid.runId);
    if (!previous || valid.score > previous.score) byRun.set(valid.runId, valid);
  });
  return [...byRun.values()].sort((left, right) =>
    right.score - left.score || right.stars - left.stars || right.accuracy - left.accuracy || left.date.localeCompare(right.date) || left.runId.localeCompare(right.runId)
  ).slice(0, 5);
}

export function loadHighScores(scope) {
  try {
    const raw = storage()?.getItem(highScoreStorageKey(scope));
    return rankHighScores(raw ? JSON.parse(raw) : []);
  } catch {
    return [];
  }
}

export function saveHighScore(scope, scoreData) {
  const scores = rankHighScores([...loadHighScores(scope), scoreData]);
  try {
    storage()?.setItem(highScoreStorageKey(scope), JSON.stringify(scores));
  } catch {
    // Private browsing and storage policies must not break game completion.
  }
  return scores;
}

export function loadPlayerName(fallback = "Learner") {
  try {
    return cleanText(storage()?.getItem("huayun_g3_player_name")).slice(0, 32) || fallback;
  } catch {
    return fallback;
  }
}

export function createGameRunId(gameId = "game") {
  const random = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${safeSegment(gameId, "game")}-${random}`;
}
