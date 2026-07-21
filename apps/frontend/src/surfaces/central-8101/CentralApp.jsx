import { useCallback, useEffect, useState } from "react";

import { Toast } from "../../shared/components/index.js";
import { Footer, Navbar } from "../../shared/components/layout/index.js";
import { parseRoute } from "./central.routes.js";
import {
  AboutDetail,
  DictionaryDetail,
  FinalDetail,
  HeroSection,
  LearningBoard,
  PracticeDetail,
  ReviewDetail,
  SettingsDetail,
  StatsBar,
  UnitDetail,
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
    ])
      .then(([dashboardData, groupsData]) => {
        setDashboard(dashboardData);
        setProjectGroups(Array.isArray(groupsData) ? groupsData : []);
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
    document.documentElement.lang = language === "th" ? "th" : "zh-CN";
  }, [language]);

  const closeToast = useCallback(() => setToast({ visible: false, message: "" }), []);
  const toggleTheme = useCallback(() => setTheme((current) => (current === "dark" ? "light" : "dark")), []);
  const toggleLanguage = useCallback(() => setLanguage((current) => (current === "zh" ? "th" : "zh")), []);

  const applyRoute = useCallback((route, scrollBehavior = "smooth") => {
    if (route.view === "unit" && route.unitId >= 1 && route.unitId <= 5) {
      const targetPort = 8101 + route.unitId;
      window.location.href = `${window.location.protocol}//${window.location.hostname}:${targetPort}/home/?theme=${theme}`;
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
    const targetPort = 8101 + groupId;
    window.location.href = `${window.location.protocol}//${window.location.hostname}:${targetPort}/home/?theme=${theme}`;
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

  return (
    <div className="app-shell min-h-screen">
      <a className="app-skip-link" href="#main-content">
        {language === "th" ? "ข้ามไปยังเนื้อหาหลัก" : "跳到主要内容"}
      </a>
      <div className="relative z-10">
        <Navbar
          currentView={view}
          onHome={goHome}
          onUnits={goUnits}
          onAbout={goAbout}
          onPractice={goPractice}
          onDictionary={goDictionary}
          onSettings={goSettings}
          theme={theme}
          onToggleTheme={toggleTheme}
          language={language}
          onToggleLanguage={toggleLanguage}
        />
        <Toast message={toast.message} visible={toast.visible} onClose={closeToast} />
        <main id="main-content" tabIndex="-1">
        <div key={`${view}-${selectedUnit ?? ""}-${selectedSubUnit ?? ""}`} className="route-transition">
        {view === "home" ? (
          <>
            <HeroSection onStart={goUnits} language={language} />
            <StatsBar dashboard={dashboard} projectGroups={projectGroups} language={language} />
            <div id="units-section">
              <LearningBoard
                dashboard={dashboard}
                language={language}
                theme={theme}
                onSelectUnit={goUnit}
                onReview={goReview}
                onFinal={goFinal}
                onPractice={goPractice}
                onDictionary={goDictionary}
              />
            </div>
          </>
        ) : view === "unit" ? (
          <UnitDetail
            key={selectedUnit}
            unitId={selectedUnit}
            subUnitId={selectedSubUnit}
            onBack={goHome}
            onSubUnitSelect={goSubUnit}
            onProgressUpdate={() => {}}
            onToast={(message) => setToast({ visible: true, message })}
            language={language}
          />
        ) : view === "review" ? (
          <ReviewDetail onBack={goHome} language={language} />
        ) : view === "final" ? (
          <FinalDetail onBack={goHome} onToast={(message) => setToast({ visible: true, message })} language={language} />
        ) : view === "practice" ? (
          <PracticeDetail onBack={goHome} onReview={goReview} onFinal={goFinal} language={language} />
        ) : view === "dictionary" ? (
          <DictionaryDetail onBack={goHome} language={language} />
        ) : view === "about" ? (
          <AboutDetail onBack={goHome} language={language} />
        ) : view === "settings" ? (
          <SettingsDetail
            onBack={goHome}
            onToggleTheme={toggleTheme}
            onToggleLanguage={toggleLanguage}
            language={language}
          />
        ) : (
          <AboutDetail onBack={goHome} language={language} />
        )}
        </div>
        </main>
        <Footer language={language} unitId={view === "unit" ? selectedUnit : null} />
      </div>
    </div>
  );
}

export default App;

