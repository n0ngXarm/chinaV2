export function groupVocabByLevel(lessons) {
  const levels = { HSK1: [], HSK2: [], HSK3: [] };
  const seen = new Set();
  for (const lesson of lessons || []) {
    const bookId = lesson?.book_id;
    if (!levels[bookId]) continue;
    for (const item of lesson.vocabulary || []) {
      const key = `${bookId}-${item.hanzi}`;
      if (seen.has(key)) continue;
      seen.add(key);
      levels[bookId].push({
        hanzi: item.hanzi,
        pinyin: item.pinyin,
        thai: item.thai,
        example: item.example || "",
        book_id: bookId,
        lessonId: lesson.id,
        lessonNumber: lesson.lesson_number,
        titleZh: lesson.title_zh,
      });
    }
  }
  return levels;
}

export function shuffle(items, rng = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function pick(items, count, rng = Math.random) {
  return shuffle(items, rng).slice(0, count);
}

const HSK1_EMOJI = {
  你: "👤", 好: "👍", 你好: "👋", 您: "🙏", 你们: "👥", 老师: "👨‍🏫",
  我: "🙋", 叫: "📢", 名字: "📛", 什么: "❓", 李: "🌳", 文: "📝",
  是: "✅", 人: "🧑", 中国: "🇨🇳", 泰国: "🇹🇭", 学生: "🎒", 国籍: "🌐",
  有: "🎒", 个: "🔢", 两: "✌️", 孩子: "👶", 家: "🏠", 口: "👄",
  今天: "📅", 休息: "😴", 工作: "💼", 星期: "📆", 天: "☀️",
  手机: "📱", 号: "🔢", 多少: "❓", 号码: "📞", 这: "👉",
  晚上: "🌙", 六点: "🕕", 半: "⏰", 下班: "🏃", 上班: "👔", 时间: "⌚",
  爸爸: "👨", 妈妈: "👩", 也: "➕", 医院: "🏥", 医生: "👨‍⚕️",
  明天: "🗓️", 上午: "🌅", 在: "📍", 学校: "🏫", 学习: "📖",
  苹果: "🍎", 便宜: "💰", 钱: "💵", 斤: "⚖️", 太: "❗",
  读: "📚", 大学: "🎓", 呢: "💬", 专业: "🔬", 听: "🎧",
  昨天: "⏪", 下雪: "❄️", 冷: "🥶", 天气: "🌤️", 了: "⏳", 热: "🔥",
  请: "🙏", 给: "🎁", 杯: "☕", 茶: "🍵", 水: "💧", 喝: "🥤",
  看: "👀", 电影: "🎬", 影院: "🎦", 喜欢: "❤️", 觉得: "🤔", 好看: "😍",
  机场: "✈️", 见: "🤝", 再见: "👋", 坐: "🪑", 去: "🚶", 飞机: "🛩️",
};

function getEmoji(word) {
  return HSK1_EMOJI[word.hanzi] || "📖";
}

export function buildMatchPairs(words, rng = Math.random) {
  const picked = pick(words, Math.min(8, words.length), rng);
  const cards = picked.flatMap((word, index) => [
    { id: `${word.hanzi}-${index}-a`, pairId: index, side: "hanzi", text: word.hanzi, sub: word.pinyin, emoji: getEmoji(word), word },
    { id: `${word.hanzi}-${index}-b`, pairId: index, side: "meaning", text: word.thai, sub: word.pinyin, emoji: getEmoji(word), word },
  ]);
  return shuffle(cards, rng);
}

function distinctDistractors(words, word, count, rng) {
  const candidates = shuffle(words.filter((other) => other.hanzi !== word.hanzi), rng);
  const result = candidates.slice(0, count);
  if (result.length < count) {
    const rest = shuffle(words, rng).filter(
      (other) => other.hanzi !== word.hanzi && !result.some((r) => r.hanzi === other.hanzi),
    );
    result.push(...rest.slice(0, count - result.length));
  }
  return result;
}

export function buildListenQuestions(words, rng = Math.random) {
  return shuffle(words, rng).map((word) => {
    const distractors = distinctDistractors(words, word, 3, rng);
    const options = shuffle([word, ...distractors], rng).map((option) => option.thai);
    return { word, answer: word.thai, options };
  });
}

export function buildSpeedQuestions(words, rng = Math.random) {
  return shuffle(words, rng).map((word, index) => {
    const distractors = distinctDistractors(words, word, 3, rng);
    const typeMod = index % 3;
    let type = "hanzi_to_thai";
    let promptText = word.hanzi;
    let promptSub = `${word.pinyin} · บทที่ ${word.lessonNumber}`;
    let answer = word.thai;
    let options = [];

    if (typeMod === 0) {
      // Type 1: โจทย์อักษรจีน ➔ ตอบความหมายภาษาไทย
      type = "hanzi_to_thai";
      promptText = word.hanzi;
      promptSub = `${word.pinyin} · บทที่ ${word.lessonNumber}`;
      answer = word.thai;
      options = shuffle([word.thai, ...distractors.map((d) => d.thai)], rng);
    } else if (typeMod === 1) {
      // Type 2: โจทย์ความหมายภาษาไทย ➔ ตอบอักษรจีน
      type = "thai_to_hanzi";
      promptText = word.thai;
      promptSub = `บทที่ ${word.lessonNumber}`;
      answer = word.hanzi;
      options = shuffle([word.hanzi, ...distractors.map((d) => d.hanzi)], rng);
    } else {
      // Type 3: โจทย์พินอิน (Pinyin) ➔ ตอบความหมายภาษาไทย
      type = "pinyin_to_meaning";
      promptText = word.pinyin;
      promptSub = `พินอิน (Pinyin) · บทที่ ${word.lessonNumber}`;
      answer = word.thai;
      options = shuffle([word.thai, ...distractors.map((d) => d.thai)], rng);
    }

    return {
      word,
      type,
      typeLabel:
        type === "hanzi_to_thai"
          ? "ตัวอักษรจีน ➔ เลือกความหมายภาษาไทย"
          : type === "thai_to_hanzi"
          ? "ความหมายภาษาไทย ➔ เลือกตัวอักษรจีน"
          : "พินอิน Pinyin ➔ เลือกความหมายภาษาไทย",
      promptText,
      promptSub,
      answer,
      options,
    };
  });
}

export function scoreForTime(elapsedMs, base = 100) {
  const bonus = Math.max(0, 500 - elapsedMs);
  return base + Math.round(bonus / 10);
}

export function formatTime(totalMs) {
  const seconds = Math.max(0, Math.ceil(totalMs / 1000));
  return `${seconds}s`;
}
