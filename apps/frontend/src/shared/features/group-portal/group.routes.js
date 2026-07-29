import { canonicalSurfaceLocation } from "../../lib/surface-url.js";

export function getInitialTheme() {
  const queryTheme = new URLSearchParams(window.location.search).get("theme");
  if (queryTheme === "light" || queryTheme === "dark") return queryTheme;
  return "dark";
}


export function screenFromLocation(group) {
  const path = window.location.pathname
    .split("/")
    .filter(Boolean)
    .map((part) => decodeURIComponent(part));

  if (path[0] && /^group\d+$/i.test(path[0])) {
    path.shift();
  }

  if (path[0]?.toLowerCase() === "home") {
    const level = path[1]?.toUpperCase();
    const hasLevel = level && group.lessons?.some((item) => item.book_id === level);

    if (hasLevel) {
      const lessonMatch = path[2]?.match(/^lesson-(\d+)$/i);
      const lessonNumber = lessonMatch ? Number(lessonMatch[1]) : null;
      const lesson = lessonNumber
        ? group.lessons.find((item) => item.book_id === level && Number(item.lesson_number) === lessonNumber)
        : null;

      if (lesson) return { name: "lesson", level, lesson };
      return { name: "level", level };
    }

    return { name: "overview" };
  }

  return { name: "overview" };
}

export function locationForScreen(screen, groupId) {
  let targetPath = "/home/";
  if (screen.name === "level") targetPath = `/home/${screen.level.toLowerCase()}/`;
  if (screen.name === "lesson") {
    targetPath = `/home/${screen.level.toLowerCase()}/lesson-${screen.lesson.lesson_number}/`;
  }

  return canonicalSurfaceLocation(groupId, targetPath, {
    hash: window.location.hash,
    theme: getInitialTheme(),
  });
}

