export function groupVocabByLevel(lessons) {
  const levels = { HSK1: [], HSK2: [], HSK3: [] };
  for (const lesson of lessons || []) {
    const bookId = lesson?.book_id;
    if (!levels[bookId]) continue;
    for (const item of lesson.vocabulary || []) {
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

export function buildMatchPairs(words, rng = Math.random) {
  const picked = pick(words, Math.min(8, words.length), rng);
  const cards = picked.flatMap((word, index) => [
    { id: `${word.hanzi}-${index}-a`, pairId: index, side: "hanzi", text: word.hanzi, sub: word.pinyin, word },
    { id: `${word.hanzi}-${index}-b`, pairId: index, side: "meaning", text: word.thai, sub: word.pinyin, word },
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
    const options = shuffle([word, ...distractors], rng).map((option) => option.pinyin);
    return { word, answer: word.pinyin, options };
  });
}

export function buildSpeedQuestions(words, rng = Math.random) {
  return shuffle(words, rng).map((word) => {
    const distractors = distinctDistractors(words, word, 3, rng);
    const options = shuffle([word, ...distractors], rng).map((option) => option.hanzi);
    return { word, answer: word.hanzi, options };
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
