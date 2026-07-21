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

  // Keep old query links working, then replace them with the canonical path.
  const params = new URLSearchParams(window.location.search);
  const lessonId = params.get("lesson");
  const lesson = group.lessons?.find((item) => item.id === lessonId);

  if (lesson) return { name: "lesson", level: lesson.book_id, lesson };

  const level = params.get("level");
  if (level && group.lessons?.some((item) => item.book_id === level)) {
    return { name: "level", level };
  }

  return { name: "overview" };
}

export function locationForScreen(screen) {
  const url = new URL(window.location.href);
  url.searchParams.delete("learner");
  url.searchParams.delete("level");
  url.searchParams.delete("lesson");

  url.pathname = "/home/";
  if (screen.name === "level") url.pathname = `/home/${screen.level.toLowerCase()}/`;
  if (screen.name === "lesson") {
    url.pathname = `/home/${screen.level.toLowerCase()}/lesson-${screen.lesson.lesson_number}/`;
  }

  return `${url.pathname}${url.search}${url.hash}`;
}


