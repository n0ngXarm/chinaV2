import { findLesson, lessonPath } from "./data/lessons.js";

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
  
  const home = parts[0]?.toLowerCase();
  const level = parts[1]?.toLowerCase();
  const slug = parts[2]?.toLowerCase();
  
  if (home === "home" && (level === "hsk1" || level === "hsk2" || level === "hsk3") && /^lesson-\d+$/i.test(slug || "")) {
    const lesson = findLesson(level, slug);
    if (!lesson) {
      return { name: "catalog" };
    }
    const leaf = parts[3]?.toLowerCase();
    if (leaf === "preface") return { name: "preface", level, lessonSlug: slug };
    if (leaf === "contents") return { name: "contents", level, lessonSlug: slug };
    if (leaf === "vocabulary") return { name: "vocabulary", level, lessonSlug: slug };
    if (leaf === "games") return { name: "games", level, lessonSlug: slug };
    
    const sceneCount = lesson.scenes ? lesson.scenes.length : GROUP3_SCENE_COUNT;
    return { 
      name: "reader", 
      level, 
      lessonSlug: slug, 
      scene: normalizeSceneIndex(location.search, sceneCount) 
    };
  }
  
  if (home === "home" && (level === "hsk1" || level === "hsk2" || level === "hsk3")) return { name: "catalog", level };
  return { name: "home" };
}

export function locationForRoute(path, { hash = "", location = window.location, scene = null, theme = "" } = {}) {
  const hasGroupPrefix = /^\/group3/i.test(location.pathname);
  const prefix = hasGroupPrefix ? "/group3" : "";
  
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const targetPath = `${prefix}${cleanPath}`;
  
  const params = new URLSearchParams();
  
  const activeTheme = theme || new URLSearchParams(location.search).get("theme");
  if (activeTheme === "light" || activeTheme === "dark") {
    params.set("theme", activeTheme);
  }
  
  if (scene !== null && scene !== undefined) {
    params.set("scene", String(scene));
  }
  
  const searchStr = params.toString() ? `?${params.toString()}` : "";
  const hashStr = hash ? (hash.startsWith("#") ? hash : `#${hash}`) : "";
  
  return `${targetPath}${searchStr}${hashStr}`;
}

export function frontMatterRoutes(lesson) {
  return [
    { name: "preface", path: lessonPath(lesson, "preface"), number: "I" },
    { name: "contents", path: lessonPath(lesson, "contents"), number: "II" },
    { name: "vocabulary", path: lessonPath(lesson, "vocabulary"), number: "III" },
  ];
}

