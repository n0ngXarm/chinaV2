import { useEffect, useRef, useState } from "react";

import Icon from "../../../../shared/components/ui/Icon.jsx";
import {
  arrowDownIcon,
  circleInfoIcon,
  circleNodesIcon,
  homeIcon,
  moonIcon,
  sunIcon,
} from "../../../../shared/components/ui/iconPaths.js";
import { GROUP_MENU } from "../../../../shared/features/group-portal/data/group-content.js";
import { COPY } from "../../content/copy.js";
import { FEATURED_LESSON } from "../../content/registry.js";
import { frontMatterRoutes } from "../../routing/routes.js";
import { surfaceAssetPath, surfaceHref } from "../../../../shared/lib/surface-url.js";

export function SourceStamp({ compact = false, lesson = FEATURED_LESSON }) {
  const source = lesson.source || { title: "Loading...", lesson: "...", printedPages: "..." };
  return (
    <span className={`g3-source-stamp${compact ? " is-compact" : ""}`} data-source-ref={lesson.sourceRef || ""}>
      <i aria-hidden="true">PDF</i>
      <span><b>{source.title}</b><small>{source.lesson} · pp. {source.printedPages}</small></span>
    </span>
  );
}


export function StoryHeader({ route, lesson, theme, language, onTheme, onLanguage, onHome, onCentral, onAbout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef(null);
  const text = COPY[language];
  const routeLabel = route.name === "reader"
    ? `${text.stage} 0${route.scene + 1}`
    : text.routeLabels[route.name] || text.routeLabels.home;
  const activateLanguageOnKeyDown = (event, nextLanguage) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onLanguage(nextLanguage);
  };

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

  return (
    <header className="g3-header">
      <div
        className="group-title-dropdown-wrap"
        data-disclosure-open={menuOpen}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
        }}
      >
        <button
          aria-controls="g3-group-switcher"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? text.closeGroupMenu : text.groupMenu}
          className="g3-brand"
          onClick={() => setMenuOpen((current) => !current)}
          ref={triggerRef}
          type="button"
        >
          <span aria-hidden="true">读</span>
          <span>
            <strong>{text.brand}</strong>
            <small>{text.group} <Icon paths={arrowDownIcon} size="0.65rem" className="opacity-70" /></small>
          </span>
        </button>
        <div className="group-title-dropdown-menu" id="g3-group-switcher">
          <a href={surfaceHref("central", "/", { sourceGroupId: 3, theme })} className="dropdown-item" onClick={() => setMenuOpen(false)}>
            <Icon paths={circleNodesIcon} /> {text.hubLabel}
          </a>
          <div className="dropdown-divider" />
          {GROUP_MENU.map((item) => (
            <a
              href={surfaceHref(item.id, "/home/", { sourceGroupId: 3, theme })}
              className={`dropdown-item ${item.id === 3 ? "active" : ""}`}
              key={item.id}
              onClick={(event) => {
                setMenuOpen(false);
                if (item.id !== 3) return;
                event.preventDefault();
                onHome();
              }}
            >
              <Icon paths={item.icon} /> {item.label[language]}
            </a>
          ))}
        </div>
      </div>

      <div className="g3-route-mark" aria-hidden="true">
        <span>{routeLabel}</span>
      </div>
      <SourceStamp compact lesson={lesson} />
      <nav className="g3-header-actions" aria-label={text.navigation}>
        <button type="button" onClick={onTheme} aria-label={theme === "dark" ? text.light : text.dark} title={theme === "dark" ? text.light : text.dark}>
          <Icon paths={theme === "dark" ? sunIcon : moonIcon} />
        </button>
        <div className="g3-language-control" aria-label={text.switchLanguage} title={text.switchLanguage}>
          <span 
            className={language === "th" ? "is-active" : ""} 
            onClick={() => onLanguage("th")} 
            role="button" 
            aria-pressed={language === "th"}
            tabIndex={0} 
            onKeyDown={(event) => activateLanguageOnKeyDown(event, "th")}
            style={{ cursor: 'pointer', display: 'flex', gap: '4px', padding: '0 8px' }}
          >🇹🇭 TH</span>
          <span 
            className={language === "zh" ? "is-active" : ""} 
            onClick={() => onLanguage("zh")} 
            role="button" 
            aria-pressed={language === "zh"}
            tabIndex={0} 
            onKeyDown={(event) => activateLanguageOnKeyDown(event, "zh")}
            style={{ cursor: 'pointer', display: 'flex', gap: '4px', padding: '0 8px' }}
          >🇨🇳 中</span>
          <span 
            className={language === "en" ? "is-active" : ""} 
            onClick={() => onLanguage("en")} 
            role="button" 
            aria-pressed={language === "en"}
            tabIndex={0} 
            onKeyDown={(event) => activateLanguageOnKeyDown(event, "en")}
            style={{ cursor: 'pointer', display: 'flex', gap: '4px', padding: '0 8px' }}
          >🇬🇧 EN</span>
        </div>
        {onAbout && (
          <button type="button" onClick={onAbout} aria-label={text.about} title={text.about}>
            <Icon paths={circleInfoIcon} />
          </button>
        )}
        <button type="button" onClick={onCentral} aria-label={text.central} title={text.central}>
          <Icon paths={homeIcon} />
        </button>
      </nav>
    </header>
  );
}


export function MarketIllustration({ language, lowData = false }) {
  const text = COPY[language];
  const dialogueLines = {
    th: [
        ["g3-dialogue-label", "พนักงานขายถาม"],
        ["g3-dialogue-main", "คุณต้องการซื้ออะไร?"],
        ["g3-dialogue-sub", "您想买什么？"],
      ],
    zh: [
        ["g3-dialogue-main", "您想买什么？"],
        ["g3-dialogue-sub", "Nín xiǎng mǎi shénme?"],
      ],
    en: [
        ["g3-dialogue-main", "您想买什么？"],
        ["g3-dialogue-sub", "Nín xiǎng mǎi shénme?"],
      ],
  }[language];
  const segmenter = typeof Intl !== "undefined" && Intl.Segmenter
    ? new Intl.Segmenter({ th: "th", zh: "zh", en: "zh" }[language], { granularity: "grapheme" })
    : null;
  let characterIndex = 0;

  return (
    <div className="g3-market-art" aria-hidden="true" data-low-data={lowData}>
      {!lowData && <img className="g3-market-insert" src={surfaceAssetPath(3, "/assets/group3/shared/backgrounds/hero-market-v2.webp")} alt="" width="1536" height="1024" decoding="async" loading="eager" fetchPriority="high" />}
      <div className="g3-market-image-shade" />
      <div className="g3-market-sign">
        <small>{text.marketLabel}</small>
        <strong><span>{text.marketStartLine1}</span><br />{text.marketStartLine2}</strong><i>03</i>
      </div>
      <div className="g3-walker is-a">
        <div className="g3-walker-figure"><small className="g3-walker-role">{text.seller}</small><span className="g3-walker-head" /><span className="g3-walker-body" /><i className="g3-walker-arm is-left" /><i className="g3-walker-arm is-right" /><i className="g3-walker-leg is-left" /><i className="g3-walker-leg is-right" /><b>A</b></div>
      </div>
      <div className="g3-walker is-b">
        <div className="g3-walker-figure"><small className="g3-walker-role">{text.buyer}</small><span className="g3-walker-head" /><span className="g3-walker-body" /><i className="g3-walker-arm is-left" /><i className="g3-walker-arm is-right" /><i className="g3-walker-leg is-left" /><i className="g3-walker-leg is-right" /><b>B</b></div>
      </div>
      <div className="g3-dialogue-ribbon" key={language}>
        {dialogueLines.map(([className, line]) => {
          const characters = segmenter ? [...segmenter.segment(line)].map(({ segment }) => segment) : Array.from(line);
          return (
            <span className={className} key={className}>
              {characters.map((character) => {
                const index = characterIndex++;
                return <i className="g3-dialogue-char" style={{ "--g3-character-index": index }} key={`${className}-${index}`}>{character === " " ? "\u00a0" : character}</i>;
              })}
            </span>
          );
        })}
      </div>
    </div>
  );
}


export function FrontMatterIndex({ current, language, navigate, lesson }) {
  const text = COPY[language];
  const labels = {
    preface: text.prefaceTitle,
    contents: text.contentsTitle,
    vocabulary: text.vocabularyTitle,
  };
  return (
    <nav className="g3-front-index" aria-label={text.frontMatterNavigation}>
      {frontMatterRoutes(lesson).map((item) => (
        <button className={current === item.name ? "is-current" : ""} type="button" key={item.name} onClick={() => navigate(item.path)} aria-current={current === item.name ? "page" : undefined}>
          <span>{item.number}</span>{labels[item.name]}
        </button>
      ))}
    </nav>
  );
}


export function BookPageControls({ language, navigate, backPath, backLabel, nextPath, nextLabel }) {
  const text = COPY[language];
  return (
    <footer className="g3-book-page-controls">
      <button type="button" onClick={() => navigate(backPath)}><i aria-hidden="true">←</i><span><small>{text.previousPage}</small>{backLabel}</span></button>
      <button className="is-next" type="button" onClick={() => navigate(nextPath)}><span><small>{text.nextPage}</small>{nextLabel}</span><i aria-hidden="true">→</i></button>
    </footer>
  );
}


export function StoryFooter({ language, lesson = FEATURED_LESSON }) {
  const text = COPY[language];
  const source = lesson.source || { title: "Loading...", lesson: "...", printedPages: "...", pdfPages: "..." };
  return (
    <footer className="g3-footer">
      <span>读 · {text.routeLabels.home}</span>
      <p>{text.sourceOnly}</p>
      <small>{source.title} · {source.lesson} · pp. {source.printedPages} · PDF {source.pdfPages}</small>
    </footer>
  );
}

export function AboutModal({ isOpen, onClose, language }) {
  const text = COPY[language];
  if (!isOpen) return null;
  return (
    <div className="g3-about-modal-backdrop" onClick={onClose}>
      <div className="g3-about-modal" onClick={(e) => e.stopPropagation()}>
        <header className="g3-about-modal-header">
          <h2>{text.footerMembersTitle}</h2>
          <button className="g3-about-modal-close" type="button" onClick={onClose} aria-label={text.aboutClose}>×</button>
        </header>
        <div className="g3-about-modal-body">
          <p className="g3-about-title">{text.footerTitle}</p>
          <p className="g3-about-desc">{text.footerGroupInfo}</p>
          <div className="g3-about-members-list">
            <span>{text.footerMember1}</span>
            <span>{text.footerMember2}</span>
            <span>{text.footerMember3}</span>
          </div>
          <small className="g3-about-course">{text.footerCourse}</small>
        </div>
      </div>
    </div>
  );
}
