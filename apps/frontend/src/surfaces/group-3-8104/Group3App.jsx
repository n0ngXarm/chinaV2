import { useEffect, useMemo, useState } from "react";
import "./group-3-story.css";

import { COPY } from "./data/copy.js";
import { STORY_SCENES } from "./data/story.js";
import { getInitialTheme, routeFromLocation } from "./group-3.routes.js";
import {
  ContentsPage,
  PrefacePage,
  ReadingTheatre,
  StoryCatalog,
  StoryFooter,
  StoryHeader,
  StoryHome,
  VocabularyPage,
} from "./components/index.js";

export default function Group3App() {
  const [route, setRoute] = useState(routeFromLocation);
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState("th");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.experience = "group3-reading";
    return () => { delete document.documentElement.dataset.experience; };
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "th";
  }, [language]);

  useEffect(() => {
    const sync = () => setRoute(routeFromLocation());
    const initial = routeFromLocation();
    setRoute(initial);
    const canonicalUrl = new URL(window.location.href);
    if (canonicalUrl.pathname === "/") canonicalUrl.pathname = "/home/";
    history.replaceState({ ...(history.state || {}), g3: true }, "", `${canonicalUrl.pathname}${canonicalUrl.search}${canonicalUrl.hash}`);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    const text = COPY[language];
    const sceneTitle = language === "th" ? STORY_SCENES[route.scene]?.titleTh : STORY_SCENES[route.scene]?.title;
    const frontTitles = { preface: text.prefaceTitle, contents: text.contentsTitle, vocabulary: text.vocabularyTitle };
    const title = route.name === "reader" ? `${sceneTitle} · ${text.brand}` : route.name === "catalog" ? `${text.catalogTitle} · ${text.brand}` : frontTitles[route.name] ? `${frontTitles[route.name]} · ${text.brand}` : `${text.brand} · 华韵`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", COPY[language].sourceOnly);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [language, route]);

  const navigate = (pathname, scene = null) => {
    const url = new URL(window.location.href);
    url.pathname = pathname;
    url.search = "";
    url.searchParams.set("theme", theme);
    if (scene) url.searchParams.set("scene", String(scene));
    history.pushState({ g3: true }, "", `${url.pathname}${url.search}`);
    setRoute(routeFromLocation());
  };

  const centralHome = () => {
    const port = window.location.port && window.location.port !== "80" && window.location.port !== "443" ? ":8101" : "";
    window.location.href = `${window.location.protocol}//${window.location.hostname}${port}/?theme=${theme}`;
  };

  const content = useMemo(() => {
    if (route.name === "reader") return <ReadingTheatre initialScene={route.scene} language={language} navigate={navigate} />;
    if (route.name === "catalog") return <StoryCatalog language={language} navigate={navigate} />;
    if (route.name === "preface") return <PrefacePage language={language} navigate={navigate} />;
    if (route.name === "contents") return <ContentsPage language={language} navigate={navigate} />;
    if (route.name === "vocabulary") return <VocabularyPage language={language} navigate={navigate} />;
    return <StoryHome language={language} navigate={navigate} />;
  }, [language, route, theme]);

  return (
    <div className="g3-story-shell">
      <a className="g3-skip-link" href="#g3-main">{language === "th" ? "ไปยังเนื้อหา" : "跳到内容"}</a>
      <StoryHeader
        route={route}
        theme={theme}
        language={language}
        onTheme={() => setTheme((value) => value === "dark" ? "light" : "dark")}
        onLanguage={() => setLanguage((value) => value === "th" ? "zh" : "th")}
        onHome={() => navigate("/home/")}
        onCentral={centralHome}
      />
      <div id="g3-main" tabIndex="-1">{content}</div>
      {route.name !== "reader" && route.name !== "catalog" && <StoryFooter language={language} />}
    </div>
  );
}

