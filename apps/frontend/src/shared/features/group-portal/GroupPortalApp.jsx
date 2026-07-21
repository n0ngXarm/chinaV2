import { useEffect, useState } from "react";

import { Footer } from "../../components/layout/index.js";
import { request } from "./group.api.js";
import { GROUP_META, GROUP_TEXT, LESSON_COVER_META } from "./data/group-content.js";
import { getInitialTheme, locationForScreen, screenFromLocation } from "./group.routes.js";
import { GroupHeader, GroupOverview, LessonDetail, LessonList } from "./components/index.js";

export default function GroupApp({ groupId, config }) {
  const meta = config || GROUP_META[groupId] || GROUP_META[1];
  const [group, setGroup] = useState(null);
  const [screen, setScreen] = useState({ name: "overview" });
  const [error, setError] = useState("");
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState("th");
  const text = GROUP_TEXT[language];

  const centralHome = () => {
    const port = window.location.port && window.location.port !== "80" && window.location.port !== "443" ? ":8101" : "";
    window.location.href = `${window.location.protocol}//${window.location.hostname}${port}/?theme=${theme}`;
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "th";
  }, [language]);

  useEffect(() => {
    request(`/api/groups/group-${groupId}`)
      .then((loadedGroup) => {
        setGroup(loadedGroup);
        setScreen(screenFromLocation(loadedGroup));
      })
      .catch((loadError) => setError(loadError.message));
  }, [groupId]);

  useEffect(() => {
    if (!group) return undefined;

    const syncScreen = () => setScreen(screenFromLocation(group));
    const initialScreen = screenFromLocation(group);
    const currentDepth = history.state?.huayunGroup ? Number(history.state.depth || 0) : 0;

    setScreen(initialScreen);
    history.replaceState(
      { ...(history.state || {}), huayunGroup: true, depth: currentDepth },
      "",
      locationForScreen(initialScreen),
    );
    window.addEventListener("popstate", syncScreen);
    return () => window.removeEventListener("popstate", syncScreen);
  }, [group]);

  useEffect(() => {
    if (!group) return undefined;
    const frame = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }));
    return () => cancelAnimationFrame(frame);
  }, [group, screen.name, screen.level, screen.lesson?.id]);

  useEffect(() => {
    if (!group) return;
    const siteName = "华韵 HuaYun";
    const groupTitle = language === "zh" ? meta.labelZh : (group.name || meta.labelTh);
    let pageTitle = `${groupTitle} · ${siteName}`;
    let description = language === "zh"
      ? `第 ${groupId} 组 HSK 1–3 中文学习空间：${meta.labelZh}`
      : `พื้นที่เรียนภาษาจีน HSK 1–3 ของกลุ่ม ${groupId}: ${group.name || meta.labelTh}`;

    if (screen.name === "level") {
      pageTitle = language === "zh" ? `${screen.level} · 第 ${groupId} 组 · ${siteName}` : `${screen.level} · กลุ่ม ${groupId} · ${siteName}`;
      description = language === "zh" ? `第 ${groupId} 组负责的 ${screen.level} 课程列表` : `รายการบทเรียน ${screen.level} ที่กลุ่ม ${groupId} รับผิดชอบ`;
    }
    if (screen.name === "lesson") {
      pageTitle = language === "zh"
        ? `第 ${screen.lesson.lesson_number} 课：${screen.lesson.title_zh || screen.level} · ${siteName}`
        : `บทที่ ${screen.lesson.lesson_number}: ${screen.lesson.title_zh || screen.level} · ${siteName}`;
      description = language === "zh"
        ? (LESSON_COVER_META[screen.lesson.id]?.subtitleZh || `${screen.level} 第 ${screen.lesson.lesson_number} 课`)
        : (screen.lesson.title_th || `บทเรียน ${screen.level} บทที่ ${screen.lesson.lesson_number}`);
    }

    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [group, groupId, language, meta.labelTh, meta.labelZh, screen]);

  if (error) return <main className="group-shell group-state is-error"><b>{text.groupLoadFailed}</b><span>{error}</span><button type="button" onClick={() => window.location.reload()}>{text.reload}</button></main>;
  if (!group) return <main className="group-shell group-state" aria-live="polite"><span className="group-spinner" />{text.loadingGroup(groupId)}</main>;

  const navigateScreen = (nextScreen, { replace = false } = {}) => {
    const currentDepth = history.state?.huayunGroup ? Number(history.state.depth || 0) : 0;
    const nextDepth = replace ? currentDepth : currentDepth + 1;
    history[replace ? "replaceState" : "pushState"](
      { ...(history.state || {}), huayunGroup: true, depth: nextDepth },
      "",
      locationForScreen(nextScreen),
    );
    setScreen(nextScreen);
  };

  const backTo = (fallbackScreen) => {
    if (history.state?.huayunGroup && Number(history.state.depth || 0) > 0) {
      history.back();
      return;
    }
    navigateScreen(fallbackScreen, { replace: true });
  };

  const levelLessons = screen.level ? group.lessons.filter((lesson) => lesson.book_id === screen.level) : [];
  return (
    <div className={`group-shell group-shell-${meta.visual || "standard"}`} style={{ "--group-accent": meta.color }}>
      <a className="group-skip-link" href="#group-main-content">{text.skip}</a>
      <GroupHeader
        groupId={groupId}
        meta={meta}
        onGroupHome={() => navigateScreen({ name: "overview" }, { replace: screen.name === "overview" })}
        onCentralHome={centralHome}
        theme={theme}
        onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")}
        language={language}
        onToggleLanguage={() => setLanguage((current) => current === "zh" ? "th" : "zh")}
      />
      <div id="group-main-content" tabIndex="-1">
        {screen.name === "overview" && <GroupOverview group={group} groupId={groupId} meta={meta} onSelectLevel={(level) => navigateScreen({ name: "level", level })} onSelectLesson={(lesson) => navigateScreen({ name: "lesson", level: lesson.book_id, lesson })} language={language} />}
        {screen.name === "level" && <LessonList level={screen.level} lessons={levelLessons} onBack={() => backTo({ name: "overview" })} onSelect={(lesson) => navigateScreen({ name: "lesson", level: screen.level, lesson })} language={language} />}
        {screen.name === "lesson" && <LessonDetail summary={screen.lesson} groupId={groupId} onBack={() => backTo({ name: "level", level: screen.level })} language={language} />}
      </div>
      <Footer language={language} unitId={groupId} />
    </div>
  );
}

