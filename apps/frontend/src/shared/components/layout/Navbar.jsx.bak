import { useEffect, useRef, useState } from "react";
import { NAV_GROUPS, TEXT } from "../../data/constants.js";
import { surfaceHref } from "../../lib/surface-url.js";
import Icon from "../ui/Icon.jsx";
import {
  arrowDownIcon,
  circleInfoIcon,
  circleNodesIcon,
  doorOpenIcon,
  ellipsisIcon,
  fileInvoiceIcon,
  homeIcon,
  languageIcon,
  moonIcon,
  slidersIcon,
  sunIcon,
  xmarkIcon,
} from "../ui/iconPaths.js";
import huayunLogo from "../../../assets/huayun-logo.webp";

export default function Navbar({
  currentView,
  onHome,
  onAbout,
  onReport,
  onSettings,
  theme,
  onToggleTheme,
  language,
  onToggleLanguage,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [surfaceMenuOpen, setSurfaceMenuOpen] = useState(false);
  const navRef = useRef(null);
  const surfaceMenuRef = useRef(null);
  const surfaceTriggerRef = useRef(null);
  const text = TEXT[language];

  const openRoute = (action) => {
    setMenuOpen(false);
    action();
  };
  const isActive = (views) => views.includes(currentView);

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

  useEffect(() => {
    if (!surfaceMenuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setSurfaceMenuOpen(false);
      surfaceTriggerRef.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [surfaceMenuOpen]);

  const dropdownMarkup = menuOpen && (
    <div className="more-dropdown animate-fade-in" aria-label={text.menu} id="central-mobile-navigation">
      <div className="dropdown-section">
        <span className="dropdown-section-title">{text.menuMain}</span>
        <div className="dropdown-section-grid">
          <button className={isActive(["home", "unit"]) ? "active" : ""} onClick={() => openRoute(onHome)}><Icon paths={homeIcon} /> {text.introNav}</button>
          <button className={isActive(["about"]) ? "active" : ""} onClick={() => openRoute(onAbout)}><Icon paths={circleInfoIcon} /> {text.aboutNav}</button>
          <button className={isActive(["report"]) ? "active" : ""} onClick={() => openRoute(onReport)}><Icon paths={fileInvoiceIcon} /> {text.reportNav}</button>
          <button className={isActive(["settings"]) ? "active" : ""} onClick={() => openRoute(onSettings)}><Icon paths={slidersIcon} /> {text.settings}</button>
        </div>
      </div>
    </div>
  );

  return (
    <nav ref={navRef} className={`app-navbar fixed left-0 top-0 z-40 w-full transition-all duration-500 ${scrolled ? "py-3 nav-solid" : "py-5"}`}>
      <div className="nav-inner">
        <div className="nav-left">
          <button onClick={() => openRoute(onHome)} className="nav-brand" aria-label={text.homeLabel}>
            <span className="nav-logo"><img src={huayunLogo} width="128" height="128" alt="" decoding="async" /></span>
            <span className="text-left">
              <span className="block font-serif text-lg font-bold leading-tight">{text.brandTitle}</span>
              <span className="block text-xs tracking-widest text-muted">{text.brandSubtitle}</span>
            </span>
          </button>
          <div className="main-nav-cluster" aria-label={text.navigationLabel}>
            
            <div
              className="nav-dropdown-wrap"
              data-disclosure-open={surfaceMenuOpen}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setSurfaceMenuOpen(false);
              }}
              ref={surfaceMenuRef}
            >
              <button
                aria-controls="central-surface-switcher"
                aria-expanded={surfaceMenuOpen}
                aria-haspopup="menu"
                className={`nav-primary-item ${isActive(["home", "unit"]) ? "active" : ""}`}
                data-nav-key="home"
                onClick={() => setSurfaceMenuOpen((current) => !current)}
                ref={surfaceTriggerRef}
              >
                <Icon paths={homeIcon} />
                {text.introNav}
                <Icon paths={arrowDownIcon} className="ml-1 opacity-60" size="0.7rem" />
              </button>
              <div className="nav-dropdown-menu" id="central-surface-switcher">
                <button className="dropdown-item" onClick={() => { setSurfaceMenuOpen(false); openRoute(onHome); }}>
                  <Icon paths={circleNodesIcon} /> {text.hubLabel}
                </button>
                <div className="dropdown-divider" />
                {NAV_GROUPS.map((item, index) => (
                  <a
                    href={surfaceHref(item.id, "/home/", { sourceGroupId: "central", theme })}
                    className="dropdown-item"
                    key={item.id}
                    onClick={() => setSurfaceMenuOpen(false)}
                  >
                    <Icon paths={item.icon} /> {text.groupLabels[index]}
                  </a>
                ))}
              </div>
            </div>

            <button className={`nav-primary-item ${isActive(["about"]) ? "active" : ""}`} data-nav-key="about" onClick={() => openRoute(onAbout)}><Icon paths={circleInfoIcon} />{text.aboutNav}</button>
            <button className={`nav-primary-item ${isActive(["report"]) ? "active" : ""}`} data-nav-key="report" onClick={() => openRoute(onReport)}><Icon paths={fileInvoiceIcon} />{text.reportNav}</button>
            <button className={`nav-primary-item ${isActive(["settings"]) ? "active" : ""}`} data-nav-key="settings" onClick={() => openRoute(onSettings)}><Icon paths={slidersIcon} />{text.settings}</button>
          </div>
        </div>
        <div className="nav-right">
          <span className="open-access-badge"><Icon paths={doorOpenIcon} />{text.openAccess}</span>
          
          <button onClick={onToggleLanguage} className="theme-toggle language-toggle" aria-label={text.languageLabel}>
            <Icon paths={languageIcon} />
            <span className="control-mini-label">
              {language === "th" ? "TH" : language === "zh" ? "中" : "EN"}
            </span>
          </button>
          
          <button onClick={onToggleTheme} className="theme-toggle" aria-label={theme === "dark" ? text.lightMode : text.darkMode}>
            <Icon paths={theme === "dark" ? sunIcon : moonIcon} />
          </button>
          <div className="more-menu-wrap mobile-only">
            <button aria-controls="central-mobile-navigation" className={`more-menu-trigger ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen((current) => !current)} aria-expanded={menuOpen} aria-label={text.menu}>
              <Icon paths={menuOpen ? xmarkIcon : ellipsisIcon} />{text.menu}
            </button>
            {dropdownMarkup}
          </div>
        </div>
      </div>
    </nav>
  );
}
