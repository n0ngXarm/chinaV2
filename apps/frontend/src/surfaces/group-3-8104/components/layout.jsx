import { COPY } from "../data/copy.js";
import { SOURCE } from "../data/story.js";
import { FRONT_MATTER_ROUTES } from "../group-3.routes.js";
import { surfaceAssetPath, surfaceHref } from "../../../shared/lib/surface-url.js";

const GROUP_MENU = [
  { id: 1, icon: "fa-comments", label: { th: "กลุ่ม 1: การทักทาย", zh: "第一组: 问候", en: "Group 1: Greetings" } },
  { id: 2, icon: "fa-house-chimney", label: { th: "กลุ่ม 2: ครอบครัว", zh: "第二组: 家庭", en: "Group 2: Family" } },
  { id: 3, icon: "fa-basket-shopping", label: { th: "กลุ่ม 3: ช้อปปิ้ง", zh: "第三组: 购物", en: "Group 3: Shopping" } },
  { id: 4, icon: "fa-clock", label: { th: "กลุ่ม 4: เวลา", zh: "第四组: 时间", en: "Group 4: Time" } },
  { id: 5, icon: "fa-route", label: { th: "กลุ่ม 5: เดินทาง", zh: "第五组: 出行", en: "Group 5: Travel" } },
];

export function SourceStamp({ compact = false }) {
  return (
    <span className={`g3-source-stamp${compact ? " is-compact" : ""}`} data-source-ref={SOURCE.sourceRef}>
      <i aria-hidden="true">PDF</i>
      <span><b>{SOURCE.title}</b><small>{SOURCE.lesson} · pp. {SOURCE.printedPages}</small></span>
    </span>
  );
}


export function StoryHeader({ route, theme, language, onTheme, onLanguage, onHome, onCentral }) {
  const text = COPY[language];
  return (
    <header className="g3-header">
      <div className="group-title-dropdown-wrap">
        <button className="g3-brand" type="button" onClick={onHome} aria-label={text.home}>
          <span aria-hidden="true">读</span>
          <span>
            <strong>{text.brand}</strong>
            <small>{text.group} <i className="fas fa-chevron-down text-[9px] opacity-70" aria-hidden="true" /></small>
          </span>
        </button>
        <div className="group-title-dropdown-menu">
          <a href={surfaceHref("central", "/", { sourceGroupId: 3, theme })} className="dropdown-item">
            <i className="fas fa-circle-nodes" /> {{ th: "ศูนย์กลางการเรียนรู้ (Hub)", zh: "学习中心", en: "Learning Hub" }[language]}
          </a>
          <div className="dropdown-divider" />
          {GROUP_MENU.map((item) => (
            <a
              href={surfaceHref(item.id, "/home/", { sourceGroupId: 3, theme })}
              className={`dropdown-item ${item.id === 3 ? "active" : ""}`}
              key={item.id}
            >
              <i className={`fas ${item.icon}`} /> {item.label[language]}
            </a>
          ))}
        </div>
      </div>

      <div className="g3-route-mark" aria-hidden="true">
        <span>{route.name === "reader" ? `SCENE 0${route.scene + 1}` : route.name === "catalog" ? "STORY INDEX" : route.name === "preface" ? "FRONT MATTER · I" : route.name === "contents" ? "CONTENTS · II" : route.name === "vocabulary" ? "NEW WORDS · III" : "GROUP 03"}</span>
      </div>
      <SourceStamp compact />
      <nav className="g3-header-actions" aria-label="Page controls">
        <button type="button" onClick={onTheme} aria-label={theme === "dark" ? text.light : text.dark} title={theme === "dark" ? text.light : text.dark}>
          <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
        </button>
        <button className="g3-language-control" type="button" onClick={onLanguage} aria-label={text.switchLanguage} title={text.switchLanguage}>
          <span className={language === "th" ? "is-active" : ""}>TH</span>
          <span className={language === "zh" ? "is-active" : ""}>中</span>
          <span className={language === "en" ? "is-active" : ""}>EN</span>
        </button>
        <button type="button" onClick={onCentral} aria-label={text.central} title={text.central}>
          <i className="fas fa-house" aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}


export function MarketIllustration({ language }) {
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
    <div className="g3-market-art" aria-hidden="true">
      <img className="g3-market-insert" src={surfaceAssetPath(3, "/assets/group3/hero-market-v2.webp")} alt="" width="1536" height="1024" decoding="async" />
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


export function FrontMatterIndex({ current, language, navigate }) {
  const text = COPY[language];
  const labels = {
    preface: text.prefaceTitle,
    contents: text.contentsTitle,
    vocabulary: text.vocabularyTitle,
  };
  return (
    <nav className="g3-front-index" aria-label={text.frontMatterNavigation}>
      {FRONT_MATTER_ROUTES.map((item) => (
        <button className={current === item.name ? "is-current" : ""} type="button" key={item.name} onClick={() => navigate(item.path)} aria-current={current === item.name ? "page" : undefined}>
          <span>{item.number}</span>{labels[item.name]}
        </button>
      ))}
    </nav>
  );
}


export function BookPageControls({ language, navigate, backPath, backLabel, nextPath, nextLabel, nextScene = null }) {
  const text = COPY[language];
  return (
    <footer className="g3-book-page-controls">
      <button type="button" onClick={() => navigate(backPath)}><i aria-hidden="true">←</i><span><small>{text.previousPage}</small>{backLabel}</span></button>
      <button className="is-next" type="button" onClick={() => navigate(nextPath, nextScene)}><span><small>{text.nextPage}</small>{nextLabel}</span><i aria-hidden="true">→</i></button>
    </footer>
  );
}


export function StoryFooter({ language }) {
  const text = COPY[language];
  return (
    <footer className="g3-footer">
      <span>读 · GROUP 03</span>
      <p>{text.sourceOnly}</p>
      <small>{SOURCE.title} · {SOURCE.lesson} · pp. {SOURCE.printedPages} · PDF {SOURCE.pdfPages}</small>
    </footer>
  );
}
