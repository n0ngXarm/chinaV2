export function getInitialTheme() {
  const queryTheme = new URLSearchParams(window.location.search).get("theme");
  if (queryTheme === "light" || queryTheme === "dark") return queryTheme;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function routeFromLocation() {
  const parts = window.location.pathname.split("/").filter(Boolean);
  const scene = Number(new URLSearchParams(window.location.search).get("scene") || 1);
  if (parts[0]?.toLowerCase() === "home" && parts[1]?.toLowerCase() === "hsk1" && /^lesson-10$/i.test(parts[2] || "")) {
    const leaf = parts[3]?.toLowerCase();
    if (leaf === "preface") return { name: "preface" };
    if (leaf === "contents") return { name: "contents" };
    if (leaf === "vocabulary") return { name: "vocabulary" };
    return { name: "reader", scene: Math.min(3, Math.max(1, scene)) - 1 };
  }
  if (parts[0]?.toLowerCase() === "home" && parts[1]?.toLowerCase() === "hsk1") return { name: "catalog" };
  return { name: "home" };
}


export const FRONT_MATTER_ROUTES = [
  { name: "preface", path: "/home/hsk1/lesson-10/preface/", number: "I" },
  { name: "contents", path: "/home/hsk1/lesson-10/contents/", number: "II" },
  { name: "vocabulary", path: "/home/hsk1/lesson-10/vocabulary/", number: "III" },
];


