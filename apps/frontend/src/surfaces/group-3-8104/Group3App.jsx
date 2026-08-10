import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";

import { ScrollReveal } from "../../shared/components/ui/index.js";
import { getBrowserAdaptiveThreePolicy } from "../../shared/lib/adaptive-performance.js";
import {
  canonicalSurfaceLocation,
  surfaceAssetPath,
  surfaceHref,
} from "../../shared/lib/surface-url.js";
import { COPY } from "./data/copy.js";
import { getInitialTheme, routeFromLocation } from "./group-3.routes.js";
import { stopChineseVoice } from "./group-3.audio.js";
import { findLesson, FEATURED_LESSON, GROUP3_CATALOG_PATH } from "./data/lessons.js";
import { ContentsPage, PrefacePage, VocabularyPage } from "./components/front-matter.jsx";
import { AboutModal, StoryFooter, StoryHeader } from "./components/layout.jsx";
import { StoryCatalog, StoryHome } from "./components/story.jsx";

const Group3GameHub = lazy(() => import("./games/Group3GameHub.jsx").catch(() => ({
  default: StoryCatalog,
})));
const ReadingTheatre = lazy(() => import("./ReadingTheatre.jsx").then((module) => ({
  default: module.ReadingTheatre,
})).catch(() => ({
  default: StoryCatalog,
})));

const LESSON_ROUTE_NAMES = new Set(["reader", "preface", "contents", "vocabulary", "games"]);

export default function Group3App() {
  const [route, setRoute] = useState(routeFromLocation);
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState("th");
  const [aboutOpen, setAboutOpen] = useState(false);
  const lowData = useMemo(() => {
    const policy = getBrowserAdaptiveThreePolicy();
    return policy.saveData || policy.lowEnd;
  }, []);
  const requestedLesson = useMemo(
    () => (route.level && route.lessonSlug
      ? findLesson(route.level, route.lessonSlug) || FEATURED_LESSON
      : FEATURED_LESSON),
    [route.level, route.lessonSlug],
  );
  const requestedLessonKey = `${requestedLesson.level}:${requestedLesson.slug}`;
  const [lessonLoadAttempt, setLessonLoadAttempt] = useState(0);
  const [lessonRequest, setLessonRequest] = useState(() => ({
    data: FEATURED_LESSON,
    error: null,
    key: `${FEATURED_LESSON.level}:${FEATURED_LESSON.slug}`,
    status: "ready",
  }));

  useEffect(() => {
    let active = true;
    if (!requestedLesson.load) {
      setLessonRequest({ data: requestedLesson, error: null, key: requestedLessonKey, status: "ready" });
      return () => { active = false; };
    }

    setLessonRequest({ data: requestedLesson, error: null, key: requestedLessonKey, status: "loading" });
    Promise.resolve()
      .then(() => requestedLesson.load())
      .then((data) => {
        if (active) setLessonRequest({ data, error: null, key: requestedLessonKey, status: "ready" });
      })
      .catch((error) => {
        if (active) setLessonRequest({ data: requestedLesson, error, key: requestedLessonKey, status: "error" });
      });

    return () => { active = false; };
  }, [lessonLoadAttempt, requestedLesson, requestedLessonKey]);

  const lessonRequestMatches = lessonRequest.key === requestedLessonKey;
  const lessonStatus = lessonRequestMatches
    ? lessonRequest.status
    : requestedLesson.load ? "loading" : "ready";
  const lesson = lessonRequestMatches ? lessonRequest.data : requestedLesson;
  const retryLesson = useCallback(() => setLessonLoadAttempt((attempt) => attempt + 1), []);
  const routeNeedsLesson = LESSON_ROUTE_NAMES.has(route.name);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.experience = "group3-reading";
    document.documentElement.dataset.lowData = String(lowData);
    if (lowData) {
      document.documentElement.style.removeProperty("--g3-reading-background");
    } else {
      document.documentElement.style.setProperty(
        "--g3-reading-background",
        `url("${surfaceAssetPath(3, "/assets/group3/reading-background-v1.webp")}")`,
      );
    }
    return () => {
      delete document.documentElement.dataset.experience;
      delete document.documentElement.dataset.lowData;
      document.documentElement.style.removeProperty("--g3-reading-background");
    };
  }, [lowData, theme]);

  useEffect(() => {
    document.documentElement.lang = { th: "th", zh: "zh-CN", en: "en" }[language];
  }, [language]);

  useEffect(() => {
    stopChineseVoice();
    return () => stopChineseVoice();
  }, [language, route.name, route.scene]);

  useEffect(() => {
    const sync = () => setRoute(routeFromLocation());
    const initial = routeFromLocation();
    setRoute(initial);
    const pathWithoutMount = window.location.pathname.replace(/^\/group3(?=\/|$)/i, "") || "/";
    if (pathWithoutMount === "/") {
      history.replaceState(
        { ...(history.state || {}), g3: true },
        "",
        canonicalSurfaceLocation(3, "/home/", { theme: getInitialTheme() }),
      );
    } else {
      history.replaceState(
        { ...(history.state || {}), g3: true },
        "",
        canonicalSurfaceLocation(3, pathWithoutMount, {
          hash: window.location.hash,
          scene: initial.name === "reader" ? initial.scene + 1 : null,
          theme: getInitialTheme(),
        }),
      );
    }
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    const header = document.querySelector(".g3-header");
    if (!header) return undefined;
    let ticking = false;
    const update = () => {
      ticking = false;
      const progress = Math.min(window.scrollY / 160, 1);
      const opacity = 1 - progress;
      header.style.opacity = String(opacity);
      header.style.transform = `translateY(${-14 * progress}px)`;
      header.style.pointerEvents = opacity < 0.05 ? "none" : "";
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      header.style.opacity = "";
      header.style.transform = "";
      header.style.pointerEvents = "";
    };
  }, []);

  useEffect(() => {
    const text = COPY[language];
    const lessonTitle = {
      th: lesson.title?.thAid,
      zh: lesson.title?.zh,
      en: lesson.title?.en,
    }[language];
    const loadedScene = lessonStatus === "ready" ? lesson.scenes?.[route.scene] : null;
    const sceneTitle = loadedScene ? {
      th: loadedScene.titleTh,
      zh: loadedScene.title,
      en: loadedScene.titleEn || loadedScene.title,
    }[language] : lessonTitle;
    const frontTitles = { preface: text.prefaceTitle, contents: text.contentsTitle, vocabulary: text.vocabularyTitle };
    const title = route.name === "reader"
      ? `${sceneTitle} · ${text.brand}`
      : route.name === "catalog"
        ? `${text.catalogTitle} · ${text.brand}`
        : frontTitles[route.name]
          ? `${frontTitles[route.name]} · ${lessonTitle} · ${text.brand}`
          : route.name === "games"
            ? `${lessonTitle} · ${text.brand}`
            : `${text.brand} · 华韵`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", COPY[language].sourceOnly);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [language, lesson, lessonStatus, route]);

  const navigate = (pathname, scene = null) => {
    history.pushState(
      { g3: true },
      "",
      canonicalSurfaceLocation(3, pathname, { scene, theme }),
    );
    setRoute(routeFromLocation());
  };

  const centralHome = () => {
    window.location.href = surfaceHref("central", "/", {
      sourceGroupId: 3,
      theme,
    });
  };

  const content = useMemo(() => {
    if (routeNeedsLesson && lessonStatus !== "ready") {
      return <StoryCatalog key={`lesson-fallback-${requestedLessonKey}`} initialLessonId={requestedLesson.id} language={language} level={route.level} navigate={navigate} lowData={lowData} onRetry={retryLesson} />;
    }
    if (route.name === "reader") return <ReadingTheatre key={lesson.id} initialLessonId={lesson.id} initialScene={route.scene} language={language} lesson={lesson} navigate={navigate} lowData={lowData} level={route.level} />;
    if (route.name === "catalog") return <StoryCatalog key={route.level} language={language} level={route.level} navigate={navigate} lowData={lowData} />;
    if (route.name === "preface") return <PrefacePage language={language} lesson={lesson} navigate={navigate} />;
    if (route.name === "contents") return <ContentsPage language={language} lesson={lesson} navigate={navigate} />;
    if (route.name === "vocabulary") return <VocabularyPage language={language} lesson={lesson} navigate={navigate} />;
    if (route.name === "games") return <Group3GameHub initialLessonId={lesson.id} lesson={lesson} language={language} level={route.level} navigate={navigate} lowData={lowData} onBack={() => navigate(GROUP3_CATALOG_PATH)} />;
    return <StoryHome language={language} navigate={navigate} lowData={lowData} />;
  }, [language, lowData, route, theme, lesson, lessonStatus, requestedLesson, requestedLessonKey, retryLesson, routeNeedsLesson]);

  return (
    <div className="g3-story-shell">
      <a className="g3-skip-link" href="#g3-main">{COPY[language].skip}</a>
      <StoryHeader
        route={route}
        theme={theme}
        language={language}
        lesson={lesson}
        onTheme={() => setTheme((value) => value === "dark" ? "light" : "dark")}
        onLanguage={setLanguage}
        onHome={() => navigate("/home/")}
        onCentral={centralHome}
        onAbout={() => setAboutOpen(true)}
      />
      <div id="g3-main" tabIndex="-1" aria-busy={routeNeedsLesson && lessonStatus === "loading" ? "true" : undefined}><ScrollReveal animation="animate-fade-up"><Suspense fallback={<StoryCatalog key={`chunk-fallback-${requestedLessonKey}`} initialLessonId={requestedLesson.id} language={language} level={requestedLesson.level} navigate={navigate} lowData={lowData} onRetry={retryLesson} />}>{content}</Suspense></ScrollReveal></div>
      {route.name !== "reader" && route.name !== "catalog" && (
        <StoryFooter language={language} lesson={lesson} />
      )}
      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} language={language} />
    </div>
  );
}
