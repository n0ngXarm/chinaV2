import { useCallback, useEffect, useState } from "react";

import { ScrollReveal, Toast } from "../../shared/components/index.js";
import { Footer, Navbar } from "../../shared/components/layout/index.js";
import { surfaceHref } from "../../shared/lib/surface-url.js";
import { parseRoute } from "./central.routes.js";
import {
  AboutDetail,
  DictionaryDetail,
  FeatureCards,
  FinalDetail,
  HeroSection,
  LearningBoard,
  PracticeDetail,
  ReviewDetail,
  SettingsDetail,
  UnitDetail,
  ReportDetail,
} from "./components/index.js";

const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

function App() {
  const initialRoute = parseRoute(window.location.pathname);
  const [view, setView] = useState(initialRoute.view);
  const [selectedUnit, setSelectedUnit] = useState(initialRoute.unitId);
  const [selectedSubUnit, setSelectedSubUnit] = useState(initialRoute.subUnitId);
  const [theme, setTheme] = useState(() => {
    const queryTheme = new URLSearchParams(window.location.search).get("theme");
    if (queryTheme === "light" || queryTheme === "dark") return queryTheme;
    return "dark";
  });
  const [language, setLanguage] = useState("th");
  const [toast, setToast] = useState({ visible: false, message: "" });
  const [dashboard, setDashboard] = useState(null);
  const [projectGroups, setProjectGroups] = useState([]);
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      fetch(`${API_BASE}/api/dashboard`, { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new Error(`Dashboard HTTP ${response.status}`);
        return response.json();
      }),
      fetch(`${API_BASE}/api/groups`, { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new Error(`Groups HTTP ${response.status}`);
        return response.json();
      }),
      fetch(`${API_BASE}/api/lessons`, { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new Error(`Lessons HTTP ${response.status}`);
        return response.json();
      }),
    ])
      .then(([dashboardData, groupsData, lessonsData]) => {
        setDashboard(dashboardData);
        setProjectGroups(Array.isArray(groupsData) ? groupsData : []);
        setLessons(Array.isArray(lessonsData) ? lessonsData : []);
      })
      .catch((error) => {
        if (error.name !== "AbortError") console.warn("Project data unavailable; using built-in current data.", error);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === "th" ? "th" : language === "zh" ? "zh-CN" : "en";
  }, [language]);

  const closeToast = useCallback(() => setToast({ visible: false, message: "" }), []);
  const toggleTheme = useCallback(() => setTheme((current) => (current === "dark" ? "light" : "dark")), []);
  const toggleLanguage = useCallback(() => setLanguage((current) => {
    if (current === "th") return "zh";
    if (current === "zh") return "en";
    return "th";
  }), []);

  const applyRoute = useCallback((route, scrollBehavior = "smooth") => {
    if (route.view === "unit" && route.unitId >= 1 && route.unitId <= 5) {
      if (import.meta.env.DEV) {
        const targetPort = 8101 + route.unitId;
        setToast({
          visible: true,
          message: `[Local Dev] ระบบจริงจะไปที่พอร์ต ${targetPort} (ในโหมดพัฒนา กรุณาเปลี่ยน VITE_GROUP_ID=${route.unitId} ใน Terminal เพื่อเข้ากลุ่ม)`
        });
        return;
      }
      window.location.href = surfaceHref(route.unitId, "/home/", {
        sourceGroupId: "central",
        theme,
      });
      return;
    }

    setView(route.view);
    setSelectedUnit(route.unitId);
    setSelectedSubUnit(route.subUnitId);

    if (route.scrollToUnits) {
      setTimeout(() => document.getElementById("units-section")?.scrollIntoView({ behavior: scrollBehavior }), 0);
    } else {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    }
  }, [theme]);

  const navigateTo = useCallback((path, options = {}) => {
    const route = parseRoute(path);
    const nextPath = path.replace(/\/+$/, "") || "/";
    if (window.location.pathname !== nextPath) {
      const method = options.replace ? "replaceState" : "pushState";
      window.history[method]({}, "", nextPath);
    }
    applyRoute(route, options.scrollBehavior ?? "smooth");
  }, [applyRoute]);

  useEffect(() => {
    const handlePopState = () => applyRoute(parseRoute(window.location.pathname), "auto");
    window.addEventListener("popstate", handlePopState);

    if (initialRoute.view === "unit") {
      applyRoute(initialRoute, "auto");
    } else if (initialRoute.scrollToUnits) {
      setTimeout(() => document.getElementById("units-section")?.scrollIntoView({ behavior: "auto" }), 0);
    }

    return () => window.removeEventListener("popstate", handlePopState);
  }, [applyRoute, initialRoute.scrollToUnits, initialRoute.unitId, initialRoute.view]);

  const goHome = () => {
    navigateTo("/");
  };

  const goUnits = () => {
    navigateTo("/units");
  };

  const goAbout = () => {
    navigateTo("/about");
  };

  const goUnit = (id) => {
    const groupId = Number(id);
    if (!Number.isInteger(groupId) || groupId < 1 || groupId > 5) return;
    if (import.meta.env.DEV) {
      const targetPort = 8101 + groupId;
      setToast({
        visible: true,
        message: `[Local Dev] ระบบจริงจะไปที่พอร์ต ${targetPort} (ในโหมดพัฒนา กรุณาเปลี่ยน VITE_GROUP_ID=${groupId} ใน Terminal เพื่อเข้ากลุ่ม)`
      });
      return;
    }
    window.location.href = surfaceHref(groupId, "/home/", {
      sourceGroupId: "central",
      theme,
    });
  };

  const goSubUnit = (unitId, subUnitId) => {
    navigateTo(`/units/${unitId}/${subUnitId}`);
  };

  const goReview = () => {
    navigateTo("/review");
  };

  const goFinal = () => {
    navigateTo("/final");
  };

  const goPractice = () => {
    navigateTo("/practice");
  };

  const goDictionary = () => {
    navigateTo("/dictionary");
  };

  const goSettings = () => {
    navigateTo("/settings");
  };

  const goReport = () => {
    navigateTo("/report");
  };

  return (
    <div className="app-shell min-h-screen">
      <a className="app-skip-link" href="#main-content">
        {language === "th" ? "ข้ามไปยังเนื้อหาหลัก" : "跳到主要内容"}
      </a>
      <div className="relative z-10">
        <Navbar
          currentView={view}
          onHome={goHome}
          onAbout={goAbout}
          onReport={goReport}
          onSettings={goSettings}
          theme={theme}
          onToggleTheme={toggleTheme}
          language={language}
          onToggleLanguage={toggleLanguage}
        />
        <Toast message={toast.message} visible={toast.visible} onClose={closeToast} />
        <main id="main-content" tabIndex="-1" className="relative z-20">
        <div key={`${view}-${selectedUnit ?? ""}-${selectedSubUnit ?? ""}`} className="route-transition">
        {view === "home" ? (
          <>
            <HeroSection onStart={goUnits} language={language} />
            <ScrollReveal animation="animate-fade-up"><FeatureCards language={language} /></ScrollReveal>
            <ScrollReveal animation="animate-fade-up" delay={150}><div id="units-section">
              <LearningBoard
                dashboard={dashboard}
                lessons={lessons}
                language={language}
                theme={theme}
                onSelectUnit={goUnit}
                onReview={goReview}
                onFinal={goFinal}
                onPractice={goPractice}
                onDictionary={goDictionary}
              />
            </div></ScrollReveal>
          </>
        ) : view === "unit" ? (
          <ScrollReveal animation="animate-fade-up"><UnitDetail
            key={selectedUnit}
            unitId={selectedUnit}
            subUnitId={selectedSubUnit}
            onBack={goHome}
            onSubUnitSelect={goSubUnit}
            onProgressUpdate={() => {}}
            onToast={(message) => setToast({ visible: true, message })}
            language={language}
          /></ScrollReveal>
        ) : view === "review" ? (
          <ScrollReveal animation="animate-fade-up"><ReviewDetail onBack={goHome} language={language} /></ScrollReveal>
        ) : view === "final" ? (
          <ScrollReveal animation="animate-fade-up"><FinalDetail onBack={goHome} onToast={(message) => setToast({ visible: true, message })} language={language} /></ScrollReveal>
        ) : view === "practice" ? (
          <ScrollReveal animation="animate-fade-up"><PracticeDetail onBack={goHome} onReview={goReview} onFinal={goFinal} language={language} /></ScrollReveal>
        ) : view === "dictionary" ? (
          <ScrollReveal animation="animate-fade-up"><DictionaryDetail onBack={goHome} language={language} /></ScrollReveal>
        ) : view === "report" ? (
          <ScrollReveal animation="animate-fade-up"><ReportDetail onBack={goHome} language={language} /></ScrollReveal>
        ) : view === "about" ? (
          <ScrollReveal animation="animate-fade-up"><AboutDetail onBack={goHome} language={language} /></ScrollReveal>
        ) : view === "settings" ? (
          <ScrollReveal animation="animate-fade-up"><SettingsDetail
            onBack={goHome}
            onToggleTheme={toggleTheme}
            onToggleLanguage={toggleLanguage}
            theme={theme}
            language={language}
          /></ScrollReveal>
        ) : (
          <ScrollReveal animation="animate-fade-up"><AboutDetail onBack={goHome} language={language} /></ScrollReveal>
        )}
        </div>
        </main>
        <Footer language={language} unitId={view === "unit" ? selectedUnit : null} />
      </div>
    </div>
  );
}

export default App;
