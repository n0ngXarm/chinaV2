export function getInitialTheme() {
  const queryTheme = new URLSearchParams(window.location.search).get("theme");
  if (queryTheme === "light" || queryTheme === "dark") return queryTheme;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

const GROUP3_SCENE_COUNT = 3;

export function normalizeSceneIndex(search, sceneCount = GROUP3_SCENE_COUNT) {
  const rawScene = new URLSearchParams(search).get("scene");
  const parsedScene = rawScene === null || rawScene.trim() === "" ? 1 : Number(rawScene);
  const scene = Number.isInteger(parsedScene) ? parsedScene : 1;
  const safeSceneCount = Number.isInteger(sceneCount) && sceneCount > 0 ? sceneCount : GROUP3_SCENE_COUNT;
  return Math.min(safeSceneCount, Math.max(1, scene)) - 1;
}

export function routeFromLocation(location = window.location) {
  const parts = location.pathname.split("/").filter(Boolean);
  if (parts[0] && /^group\d+$/i.test(parts[0])) {
    parts.shift();
  }
  if (parts[0]?.toLowerCase() === "home" && parts[1]?.toLowerCase() === "hsk1" && /^lesson-10$/i.test(parts[2] || "")) {
    const leaf = parts[3]?.toLowerCase();
    if (leaf === "preface") return { name: "preface" };
    if (leaf === "contents") return { name: "contents" };
    if (leaf === "vocabulary") return { name: "vocabulary" };
    return { name: "reader", scene: normalizeSceneIndex(location.search) };
  }
  if (parts[0]?.toLowerCase() === "home" && parts[1]?.toLowerCase() === "hsk1") return { name: "catalog" };
  return { name: "home" };
}


export const FRONT_MATTER_ROUTES = [
  { name: "preface", path: "/home/hsk1/lesson-10/preface/", number: "I" },
  { name: "contents", path: "/home/hsk1/lesson-10/contents/", number: "II" },
  { name: "vocabulary", path: "/home/hsk1/lesson-10/vocabulary/", number: "III" },
];

