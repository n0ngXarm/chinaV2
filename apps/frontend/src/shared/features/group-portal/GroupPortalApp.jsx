import { cloneElement, useEffect, useState } from "react";
import { Footer } from "../../components/layout/index.js";
import { ScrollReveal } from "../../components/ui/index.js";
import { useTheme } from "../../hooks/index.js";
import { surfaceHref } from "../../lib/surface-url.js";
import { request } from "./group.api.js";
import { GROUP_META, GROUP_TEXT, LESSON_COVER_META } from "./data/group-content.js";
import { locationForScreen, screenFromLocation } from "./group.routes.js";
import { GroupHeader, GroupOverview, LessonDetail, LessonList } from "./components/index.js";

export default function GroupApp({ groupId, config, gameHub }) {
  const meta = { ...(GROUP_META[groupId] || GROUP_META[1]), ...(config || {}) };
  const [group, setGroup] = useState(null);
  const [screen, setScreen] = useState({ name: "overview" });
  const [error, setError] = useState("");
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState("th");
  const text = GROUP_TEXT[language];
  const routeOptions = { games: Boolean(gameHub) };

  const centralHome = () => {
    window.location.href = surfaceHref("central", "/", {
      sourceGroupId: groupId,
      theme,
    });
  };

  useEffect(() => {
    document.documentElement.lang = { th: "th", zh: "zh-CN", en: "en" }[language];
  }, [language]);

  useEffect(() => {
    request(`/api/groups/group-${groupId}`)
      .then((loadedGroup) => {
        setGroup(loadedGroup);
        setScreen(screenFromLocation(loadedGroup, routeOptions));
      })
      .catch((loadError) => setError(loadError.message));
  }, [groupId]);

  useEffect(() => {
    if (!group) return undefined;

    const syncScreen = () => setScreen(screenFromLocation(group, routeOptions));
    const initialScreen = screenFromLocation(group, routeOptions);
    const currentDepth = history.state?.huayunGroup ? Number(history.state.depth || 0) : 0;

    setScreen(initialScreen);
    history.replaceState(
      { ...(history.state || {}), huayunGroup: true, depth: currentDepth },
      "",
      locationForScreen(initialScreen, groupId, theme, routeOptions),
    );
    window.addEventListener("popstate", syncScreen);
    return () => window.removeEventListener("popstate", syncScreen);
  }, [group, groupId, theme]);

  useEffect(() => {
    if (!group) return undefined;
    const frame = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }));
    return () => cancelAnimationFrame(frame);
  }, [group, screen.name, screen.level, screen.lesson?.id]);

  useEffect(() => {
    if (!group) return;
    const siteName = "华韵 HuaYun";
    const groupTitle = {
      th: group.name || meta.labelTh,
      zh: meta.labelZh,
      en: meta.labelEn,
    }[language];
    let pageTitle = `${groupTitle} · ${siteName}`;
    let description = {
      th: `พื้นที่เรียนภาษาจีน HSK 1–3 ของกลุ่ม ${groupId}: ${group.name || meta.labelTh}`,
      zh: `第 ${groupId} 组 HSK 1–3 中文学习空间：${meta.labelZh}`,
      en: `Group ${groupId} Chinese learning space for HSK 1–3: ${meta.labelEn}`,
    }[language];

    if (screen.name === "level") {
      pageTitle = {
        th: `${screen.level} · กลุ่ม ${groupId} · ${siteName}`,
        zh: `${screen.level} · 第 ${groupId} 组 · ${siteName}`,
        en: `${screen.level} · Group ${groupId} · ${siteName}`,
      }[language];
      description = {
        th: `รายการบทเรียน ${screen.level} ที่กลุ่ม ${groupId} รับผิดชอบ`,
        zh: `第 ${groupId} 组负责的 ${screen.level} 课程列表`,
        en: `${screen.level} lesson list maintained by Group ${groupId}`,
      }[language];
    }
    if (screen.name === "lesson") {
      pageTitle = {
        th: `บทที่ ${screen.lesson.lesson_number}: ${screen.lesson.title_zh || screen.level} · ${siteName}`,
        zh: `第 ${screen.lesson.lesson_number} 课：${screen.lesson.title_zh || screen.level} · ${siteName}`,
        en: `Lesson ${screen.lesson.lesson_number}: ${screen.lesson.title_zh || screen.level} · ${siteName}`,
      }[language];
      description = {
        th: screen.lesson.title_th || `บทเรียน ${screen.level} บทที่ ${screen.lesson.lesson_number}`,
        zh: LESSON_COVER_META[screen.lesson.id]?.subtitleZh || `${screen.level} 第 ${screen.lesson.lesson_number} 课`,
        en: text.educationalUnavailable,
      }[language];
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
      locationForScreen(nextScreen, groupId, theme, routeOptions),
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
        onToggleTheme={toggleTheme}
        language={language}
        onToggleLanguage={() => setLanguage((current) => {
          if (current === "th") return "zh";
          if (current === "zh") return "en";
          return "th";
        })}
        onOpenGames={gameHub ? () => navigateScreen({ name: "games" }) : undefined}
        gamesActive={screen.name === "games"}
        gamesLabel={{ th: "เกม", zh: "游戏", en: "Games" }[language]}
      />
      <div id="group-main-content" tabIndex="-1">
        {screen.name === "overview" && gameHub && (
          <ScrollReveal animation="animate-fade-up">
            {cloneElement(gameHub, { onExit: () => navigateScreen({ name: "overview" }, { replace: false }) })}
          </ScrollReveal>
        )}
        {screen.name === "overview" && !gameHub && (
          <ScrollReveal animation="animate-fade-up">
            <GroupOverview group={group} groupId={groupId} meta={meta} onSelectLevel={(level) => navigateScreen({ name: "level", level })} onSelectLesson={(lesson) => navigateScreen({ name: "lesson", level: lesson.book_id, lesson })} language={language} />
          </ScrollReveal>
        )}
        <ScrollReveal animation="animate-fade-up">{screen.name === "level" && <LessonList level={screen.level} lessons={levelLessons} onBack={() => backTo({ name: "overview" })} onSelect={(lesson) => navigateScreen({ name: "lesson", level: screen.level, lesson })} language={language} />}</ScrollReveal>
        <ScrollReveal animation="animate-fade-up">{screen.name === "lesson" && <LessonDetail summary={screen.lesson} groupId={groupId} onBack={() => backTo({ name: "level", level: screen.level })} language={language} />}</ScrollReveal>
        {screen.name === "games" && gameHub && (
          <ScrollReveal animation="animate-fade-up">
            {cloneElement(gameHub, { onExit: () => navigateScreen({ name: "overview" }, { replace: false }) })}
          </ScrollReveal>
        )}
      </div>
      <Footer language={language} unitId={groupId} />
    </div>
  );
}
