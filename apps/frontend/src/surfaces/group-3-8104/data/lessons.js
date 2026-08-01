import { LESSON_13 } from "./lesson-13.js";
import { LESSON_10 } from "./story.js";

export const GROUP3_LESSONS = [LESSON_10, LESSON_13];
export const FEATURED_LESSON = LESSON_13;

export function findLesson(level, slug) {
  return GROUP3_LESSONS.find((lesson) => lesson.level === level && lesson.slug === slug) || null;
}

export function lessonPath(lesson, leaf = "") {
  const suffix = leaf ? `${leaf.replace(/^\/+|\/+$/g, "")}/` : "";
  return `/home/${lesson.level}/${lesson.slug}/${suffix}`;
}

