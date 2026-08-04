import { LESSON_13 } from "./lesson-13.js";
import { LESSON_10 } from "./story.js";
import { LESSON_HSK1_L1 } from "./lesson-hsk1-l1.js";
import { LESSON_HSK1_L2 } from "./lesson-hsk1-l2.js";
import { LESSON_HSK1_L3 } from "./lesson-hsk1-l3.js";
import { LESSON_HSK1_L4 } from "./lesson-hsk1-l4.js";
import { LESSON_HSK1_L5 } from "./lesson-hsk1-l5.js";
import { LESSON_HSK1_L6 } from "./lesson-hsk1-l6.js";
import { LESSON_HSK1_L7 } from "./lesson-hsk1-l7.js";
import { LESSON_HSK1_L8 } from "./lesson-hsk1-l8.js";
import { LESSON_HSK1_L9 } from "./lesson-hsk1-l9.js";
import { LESSON_HSK1_L11 } from "./lesson-hsk1-l11.js";
import { LESSON_HSK2_L1 } from "./lesson-hsk2-l1.js";
import { LESSON_HSK2_L4 } from "./lesson-hsk2-l4.js";
import { LESSON_HSK2_L9 } from "./lesson-hsk2-l9.js";
import { LESSON_HSK2_L11 } from "./lesson-hsk2-l11.js";
import { LESSON_HSK3_L2 } from "./lesson-hsk3-l2.js";
import { LESSON_HSK3_L7 } from "./lesson-hsk3-l7.js";

export const GROUP3_LESSONS = [
  LESSON_10,
  LESSON_13,
  LESSON_HSK1_L1,
  LESSON_HSK1_L2,
  LESSON_HSK1_L3,
  LESSON_HSK1_L4,
  LESSON_HSK1_L5,
  LESSON_HSK1_L6,
  LESSON_HSK1_L7,
  LESSON_HSK1_L8,
  LESSON_HSK1_L9,
  LESSON_HSK1_L11,
  LESSON_HSK2_L1,
  LESSON_HSK2_L4,
  LESSON_HSK2_L9,
  LESSON_HSK2_L11,
  LESSON_HSK3_L2,
  LESSON_HSK3_L7,
];
export const FEATURED_LESSON = LESSON_13;
export const GROUP3_CATALOG_PATH = "/home/hsk1/";

export function findLesson(level, slug) {
  return GROUP3_LESSONS.find((lesson) => lesson.level === level && lesson.slug === slug) || null;
}

export function lessonPath(lesson, leaf = "") {
  const suffix = leaf ? `${leaf.replace(/^\/+|\/+$/g, "")}/` : "";
  return `/home/${lesson.level}/${lesson.slug}/${suffix}`;
}

