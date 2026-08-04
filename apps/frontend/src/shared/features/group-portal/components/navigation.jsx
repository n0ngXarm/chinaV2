import { useEffect, useRef, useState } from "react";

import Icon from "../../../components/ui/Icon.jsx";
import {
  arrowDownIcon,
  circleNodesIcon,
  doorOpenIcon,
  homeIcon,
  languageIcon,
  moonIcon,
  playIcon,
  sunIcon,
} from "../../../components/ui/iconPaths.js";
import { GROUP_MENU, GROUP_TEXT } from "../data/group-content.js";
import { surfaceAssetPath, surfaceHref } from "../../../lib/surface-url.js";

export function GroupHeader({ groupId, meta, onGroupHome, onCentralHome, theme, onToggleTheme, language, onToggleLanguage, onOpenGames, gamesActive, gamesLabel }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const disclosureRef = useRef(null);
  const triggerRef = useRef(null);
  const text = GROUP_TEXT[language];
  const groupTitle = { th: meta.labelTh, zh: meta.labelZh, en: meta.labelEn }[language];
  const groupNumber = { th: `กลุ่ม ${groupId}`, zh: `第 ${groupId} 组`, en: `Group ${groupId}` }[language];

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      triggerRef.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeOnFocusOut = (event) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setMenuOpen(false);
  };

  return (
    <header className="group-header">
      <button className="group-brand" type="button" onClick={onGroupHome} aria-label={text.groupHome(groupId)}>
        <span className="group-brand-seal" aria-hidden="true"><img src={surfaceAssetPath(groupId, "/assets/huayun-logo.webp")} width="128" height="128" alt="" decoding="async" /></span>
        <span><strong>{text.brandTitle}</strong><small>{text.brandSubtitle}</small></span>
      </button>

      <div
        className="group-title-dropdown-wrap"
        data-disclosure-open={menuOpen}
        onBlur={closeOnFocusOut}
        ref={disclosureRef}
      >
        <button
          aria-controls={`group-${groupId}-switcher`}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? text.closeGroupMenu : text.groupMenu}
          className="group-title-trigger-btn"
          onClick={() => setMenuOpen((current) => !current)}
          ref={triggerRef}
          type="button"
        >
          <div className="group-header-title">
            <span className="group-number">
              {groupNumber}
              <Icon paths={arrowDownIcon} className="ml-1 opacity-70" size="0.7rem" />
            </span>
            <strong>{groupTitle}</strong>
          </div>
        </button>
        <div className="group-title-dropdown-menu" id={`group-${groupId}-switcher`}>
          <a href={surfaceHref("central", "/", { sourceGroupId: groupId, theme })} className="dropdown-item" onClick={() => setMenuOpen(false)}>
            <Icon paths={circleNodesIcon} /> {text.hubLabel}
          </a>
          <div className="dropdown-divider" />
          {GROUP_MENU.map((item) => (
            <a
              href={surfaceHref(item.id, "/home/", { sourceGroupId: groupId, theme })}
              className={`dropdown-item ${Number(groupId) === item.id ? "active" : ""}`}
              key={item.id}
              onClick={() => setMenuOpen(false)}
            >
              <Icon paths={item.icon} /> {item.label[language]}
            </a>
          ))}
        </div>
      </div>

      <div className="group-access-note">
        <Icon paths={doorOpenIcon} />
        <span><strong>{text.openNow}</strong><small>{text.noLogin}</small></span>
      </div>
      <nav className="group-header-actions" aria-label={text.navigation}>
        {onOpenGames && (
          <button
            className={`group-games-button ${gamesActive ? "is-active" : ""}`}
            type="button"
            onClick={onOpenGames}
            aria-label={gamesLabel || "Games"}
            title={gamesLabel || "Games"}
          >
            <Icon paths={playIcon} />
            <span>{gamesLabel || "Games"}</span>
          </button>
        )}
        <button className="group-theme-button" type="button" onClick={onToggleTheme} aria-label={theme === "dark" ? text.lightTheme : text.darkTheme}>
          <Icon paths={theme === "dark" ? sunIcon : moonIcon} />
        </button>
        <button className="group-language-button" type="button" onClick={onToggleLanguage} aria-label={text.switchLanguage} title={text.switchLanguage}>
          <Icon paths={languageIcon} />
          <span>{{ th: "TH", zh: "中", en: "EN" }[language]}</span>
        </button>
        <button className="group-home-button" type="button" onClick={onCentralHome} aria-label={text.central}>
          <Icon paths={homeIcon} /><span>{text.central}</span>
        </button>
      </nav>
    </header>
  );
}
