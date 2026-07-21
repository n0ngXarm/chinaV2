import { useEffect, useRef, useState } from "react";
import { TEXT } from "../../data/constants.js";

export default function Navbar({
  currentView,
  onHome,
  onUnits,
  onAbout,
  onPractice,
  onDictionary,
  onSettings,
  theme,
  onToggleTheme,
  language,
  onToggleLanguage,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const text = TEXT[language];

  const openRoute = (action) => {
    setMenuOpen(false);
    action();
  };
  const isActive = (views) => views.includes(currentView);
  const moreActive = isActive(["settings", "review", "final"]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const compactNavigation = window.matchMedia?.("(max-width: 1180px)").matches;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnOutsidePress = (event) => {
      if (!navRef.current?.contains(event.target)) setMenuOpen(false);
    };

    if (compactNavigation) {
      document.body.style.overflow = "hidden";
      document.body.classList.add("app-menu-open");
    }
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsidePress);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("app-menu-open");
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [menuOpen]);

  const dropdownMarkup = menuOpen && (
    <div className="more-dropdown animate-fade-in" aria-label={text.menu}>
      <div className="dropdown-section">
        <span className="dropdown-section-title">Learn</span>
        <div className="dropdown-section-grid">
          <button className={`mobile-only ${isActive(["home"]) ? "active" : ""}`} onClick={() => openRoute(onHome)}><i className="fas fa-house" /> {text.introNav}</button>
          <button className="mobile-only" onClick={() => openRoute(onUnits)}><i className="fas fa-table-cells-large" /> {text.unitsNav}</button>
          <button className={isActive(["about"]) ? "active" : ""} onClick={() => openRoute(onAbout)}><i className="fas fa-circle-info" /> {text.aboutNav}</button>
        </div>
      </div>
      <div className="dropdown-section">
        <span className="dropdown-section-title">Practice</span>
        <div className="dropdown-section-grid">
          <button className={`mobile-only ${isActive(["practice", "review", "final"]) ? "active" : ""}`} onClick={() => openRoute(onPractice)}><i className="fas fa-dumbbell" /> {text.practiceNav}</button>
          <button className={`mobile-only ${isActive(["dictionary"]) ? "active" : ""}`} onClick={() => openRoute(onDictionary)}><i className="fas fa-book" /> {text.dictionaryNav}</button>
        </div>
      </div>
      <div className="dropdown-section">
        <span className="dropdown-section-title">System</span>
        <div className="dropdown-section-grid">
          <button className={isActive(["settings"]) ? "active" : ""} onClick={() => openRoute(onSettings)}><i className="fas fa-sliders" /> {text.settings}</button>
        </div>
      </div>
    </div>
  );

  return (
    <nav ref={navRef} className={`app-navbar fixed left-0 top-0 z-40 w-full transition-all duration-500 ${scrolled ? "py-3 nav-solid" : "py-5"}`}>
      <div className="nav-inner">
        <div className="nav-left">
          <button onClick={() => openRoute(onHome)} className="nav-brand" aria-label={text.homeLabel}>
            <span className="nav-logo">华</span>
            <span className="text-left">
              <span className="block font-serif text-lg font-bold leading-tight">华韵</span>
              <span className="block text-xs tracking-widest text-muted">HUAYUN</span>
            </span>
          </button>
          <div className="main-nav-cluster" aria-label="Primary navigation">
            <button className={`nav-primary-item ${isActive(["home"]) ? "active" : ""}`} onClick={() => openRoute(onHome)}><i className="fas fa-house" aria-hidden="true" />{text.introNav}</button>
            <button className="nav-primary-item" onClick={() => openRoute(onUnits)}><i className="fas fa-table-cells-large" aria-hidden="true" />{text.unitsNav}</button>
            <button className={`nav-primary-item ${isActive(["about"]) ? "active" : ""}`} onClick={() => openRoute(onAbout)}><i className="fas fa-circle-info" aria-hidden="true" />{text.aboutNav}</button>
            <button className={`nav-primary-item ${isActive(["practice", "review", "final"]) ? "active" : ""}`} onClick={() => openRoute(onPractice)}><i className="fas fa-dumbbell" aria-hidden="true" />{text.practiceNav}</button>
            <button className={`nav-primary-item ${isActive(["dictionary"]) ? "active" : ""}`} onClick={() => openRoute(onDictionary)}><i className="fas fa-book" aria-hidden="true" />{text.dictionaryNav}</button>
            <div className="more-menu-wrap desktop-only">
              <button className={`more-menu-trigger ${menuOpen || moreActive ? "active" : ""}`} onClick={() => setMenuOpen((current) => !current)} aria-expanded={menuOpen} aria-label={text.menu}>
                <i className={`fas ${menuOpen ? "fa-xmark" : "fa-ellipsis"}`} aria-hidden="true" />{text.menu}
              </button>
              {dropdownMarkup}
            </div>
          </div>
        </div>
        <div className="nav-right">
          <span className="open-access-badge"><i className="fas fa-door-open" aria-hidden="true" />{language === "th" ? "เข้าเรียนได้ทันที" : "无需登录"}</span>
          <button onClick={onToggleLanguage} className="theme-toggle language-toggle" aria-label={language === "zh" ? text.switchToThai : text.switchToChinese}>
            <i className="fas fa-language" aria-hidden="true" /><span className="control-mini-label">{language === "zh" ? "TH" : "中"}</span>
          </button>
          <button onClick={onToggleTheme} className="theme-toggle" aria-label={theme === "dark" ? text.lightMode : text.darkMode}>
            <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
          </button>
          <div className="more-menu-wrap mobile-only">
            <button className={`more-menu-trigger ${menuOpen || moreActive ? "active" : ""}`} onClick={() => setMenuOpen((current) => !current)} aria-expanded={menuOpen} aria-label={text.menu}>
              <i className={`fas ${menuOpen ? "fa-xmark" : "fa-ellipsis"}`} aria-hidden="true" />{text.menu}
            </button>
            {dropdownMarkup}
          </div>
        </div>
      </div>
    </nav>
  );
}
