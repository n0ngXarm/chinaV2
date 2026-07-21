import { LESSON_ZH_CONTENT } from "./data/group-content.js";

export function chineseOnly(value = "") {
  return value.split(/\s*[（(]/u)[0].trim();
}

export function localizedLesson(lesson, language) {
  if (language === "th") {
    return {
      ...lesson,
      vocabulary: lesson.vocabulary.map((item) => ({ ...item, meaning: item.thai })),
      dialogues: lesson.dialogues.map((item) => ({ ...item, translation: item.thai })),
    };
  }

  const content = LESSON_ZH_CONTENT[lesson.id] || {};
  return {
    ...lesson,
    vocabulary: lesson.vocabulary.map((item) => ({
      ...item,
      meaning: content.vocabulary?.[item.hanzi]?.meaning || "中文词语",
      example: content.vocabulary?.[item.hanzi]?.example || chineseOnly(item.example),
    })),
    grammar: lesson.grammar.map((item, index) => ({
      ...item,
      explanation: content.grammar?.[index]?.explanation || "本语法点的中文说明正在准备中。",
      example: content.grammar?.[index]?.example || chineseOnly(item.example),
    })),
    dialogues: lesson.dialogues.map((item) => ({ ...item, translation: null })),
    quiz: lesson.quiz.map((question) => {
      const translated = content.quiz?.[question.id];
      return {
        ...question,
        question: translated?.question || question.question,
        options: question.options.map((option) => ({
          ...option,
          label: translated?.options?.[option.id] || option.label,
        })),
      };
    }),
  };
}


export function contentCount(lesson) {
  return ["vocab_count", "grammar_count", "dialogue_count", "quiz_count"].reduce(
    (sum, key) => sum + Number(lesson?.[key] || 0),
    0,
  );
}


