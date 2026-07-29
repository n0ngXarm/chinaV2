import { useEffect, useRef, useState } from "react";
import { TEXT } from "../../data/constants.js";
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
  const navRef = useRef(null);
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

  const dropdownMarkup = menuOpen && (
    <div className="more-dropdown animate-fade-in" aria-label={text.menu}>
      <div className="dropdown-section">
        <span className="dropdown-section-title">{language === "th" ? "เมนูหลัก" : language === "zh" ? "导航" : "Navigation"}</span>
        <div className="dropdown-section-grid">
          <button className={isActive(["home", "unit"]) ? "active" : ""} onClick={() => openRoute(onHome)}><i className="fas fa-house" /> {text.introNav}</button>
          <button className={isActive(["about"]) ? "active" : ""} onClick={() => openRoute(onAbout)}><i className="fas fa-circle-info" /> {text.aboutNav}</button>
          <button className={isActive(["report"]) ? "active" : ""} onClick={() => openRoute(onReport)}><i className="fas fa-file-invoice" /> {text.reportNav || "Report"}</button>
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
            <span className="nav-logo"><img src={huayunLogo} width="128" height="128" alt="" decoding="async" /></span>
            <span className="text-left">
              <span className="block font-serif text-lg font-bold leading-tight">华韵</span>
              <span className="block text-xs tracking-widest text-muted">HUAYUN</span>
            </span>
          </button>
          <div className="main-nav-cluster" aria-label="Primary navigation">
            
            <div className="nav-dropdown-wrap">
              <button className={`nav-primary-item ${isActive(["home", "unit"]) ? "active" : ""}`} onClick={() => openRoute(onHome)}>
                <i className="fas fa-house" aria-hidden="true" />
                {text.introNav}
                <i className="fas fa-chevron-down ml-1 text-[10px] opacity-60" aria-hidden="true" />
              </button>
              <div className="nav-dropdown-menu">
                <button className="dropdown-item" onClick={() => openRoute(onHome)}>
                  <i className="fas fa-circle-nodes" /> {language === "th" ? "ศูนย์กลางการเรียนรู้ (Hub)" : language === "zh" ? "学习中心" : "Learning Hub"}
                </button>
                <div className="dropdown-divider" />
                <a href={`/group1/?theme=${theme}`} className="dropdown-item">
                  <i className="fas fa-comments" /> {language === "th" ? "กลุ่ม 1: ทักทาย & แนะนำตัว" : language === "zh" ? "第一组: 问候" : "Group 1: Greetings"}
                </a>
                <a href={`/group2/?theme=${theme}`} className="dropdown-item">
                  <i className="fas fa-house-chimney" /> {language === "th" ? "กลุ่ม 2: ครอบครัว & กิจวัตร" : language === "zh" ? "第二组: 家庭" : "Group 2: Family"}
                </a>
                <a href={`/group3/?theme=${theme}`} className="dropdown-item">
                  <i className="fas fa-basket-shopping" /> {language === "th" ? "กลุ่ม 3: ช้อปปิ้ง & อาหาร" : language === "zh" ? "第三组: 购物" : "Group 3: Shopping"}
                </a>
                <a href={`/group4/?theme=${theme}`} className="dropdown-item">
                  <i className="fas fa-clock" /> {language === "th" ? "กลุ่ม 4: เวลา & นัดหมาย" : language === "zh" ? "第四组: 时间" : "Group 4: Time"}
                </a>
                <a href={`/group5/?theme=${theme}`} className="dropdown-item">
                  <i className="fas fa-route" /> {language === "th" ? "กลุ่ม 5: เดินทาง & สถานที่" : language === "zh" ? "第五组: 出行" : "Group 5: Travel"}
                </a>
              </div>
            </div>

            <button className={`nav-primary-item ${isActive(["about"]) ? "active" : ""}`} onClick={() => openRoute(onAbout)}><i className="fas fa-circle-info" aria-hidden="true" />{text.aboutNav}</button>
            <button className={`nav-primary-item ${isActive(["report"]) ? "active" : ""}`} onClick={() => openRoute(onReport)}><i className="fas fa-file-invoice" aria-hidden="true" />{text.reportNav || "Report"}</button>
            <button className={`nav-primary-item ${isActive(["settings"]) ? "active" : ""}`} onClick={() => openRoute(onSettings)}><i className="fas fa-sliders" aria-hidden="true" />{text.settings}</button>
          </div>
        </div>
        <div className="nav-right">
          <span className="open-access-badge"><i className="fas fa-door-open" aria-hidden="true" />{language === "th" ? "เข้าเรียนได้ทันที" : language === "zh" ? "无需登录" : "Open Access"}</span>
          
          <button onClick={onToggleLanguage} className="theme-toggle language-toggle" aria-label="Change Language">
            <i className="fas fa-language" aria-hidden="true" />
            <span className="control-mini-label">
              {language === "th" ? "TH" : language === "zh" ? "中" : "EN"}
            </span>
          </button>
          
          <button onClick={onToggleTheme} className="theme-toggle" aria-label={theme === "dark" ? text.lightMode : text.darkMode}>
            <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
          </button>
          <div className="more-menu-wrap mobile-only">
            <button className={`more-menu-trigger ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen((current) => !current)} aria-expanded={menuOpen} aria-label={text.menu}>
              <i className={`fas ${menuOpen ? "fa-xmark" : "fa-ellipsis"}`} aria-hidden="true" />{text.menu}
            </button>
            {dropdownMarkup}
          </div>
        </div>
      </div>
    </nav>
  );
}
