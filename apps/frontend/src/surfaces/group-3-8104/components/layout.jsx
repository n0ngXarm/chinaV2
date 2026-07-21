import { COPY } from "../data/copy.js";
import { SOURCE } from "../data/story.js";
import { FRONT_MATTER_ROUTES } from "../group-3.routes.js";

export function SourceStamp({ compact = false }) {
  return (
    <span className={`g3-source-stamp${compact ? " is-compact" : ""}`}>
      <i aria-hidden="true">PDF</i>
      <span><b>{SOURCE.title}</b><small>{SOURCE.lesson} · pp. {SOURCE.printedPages}</small></span>
    </span>
  );
}


export function StoryHeader({ route, theme, language, onTheme, onLanguage, onHome, onCentral }) {
  const text = COPY[language];
  return (
    <header className="g3-header">
      <button className="g3-brand" type="button" onClick={onHome} aria-label={text.home}>
        <span aria-hidden="true">读</span>
        <span><strong>{text.brand}</strong><small>{text.group}</small></span>
      </button>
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
          <i className="fas fa-right-left" aria-hidden="true" />
          <span className={language === "zh" ? "is-active" : ""}>中</span>
        </button>
        <button type="button" onClick={onCentral} aria-label={text.central} title={text.central}>
          <i className="fas fa-house" aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}


export function MarketIllustration({ language }) {
  const dialogueLines = language === "th"
    ? [
        ["g3-dialogue-label", "พนักงานขายถาม"],
        ["g3-dialogue-main", "คุณต้องการซื้ออะไร?"],
        ["g3-dialogue-sub", "您想买什么？"],
      ]
    : [
        ["g3-dialogue-main", "您想买什么？"],
        ["g3-dialogue-sub", "Nín xiǎng mǎi shénme?"],
      ];
  const segmenter = typeof Intl !== "undefined" && Intl.Segmenter
    ? new Intl.Segmenter(language === "th" ? "th" : "zh", { granularity: "grapheme" })
    : null;
  let characterIndex = 0;

  return (
    <div className="g3-market-art" aria-hidden="true">
      <img className="g3-market-insert" src="/assets/group3/hero-market-v2.webp" alt="" />
      <div className="g3-market-image-shade" />
      <div className="g3-market-sign">
        <small>{language === "th" ? "ตลาดการอ่าน" : "阅读市集"}</small>
        <strong>{language === "th" ? <><span>เริ่ม</span><br />เรื่อง</> : <>故事<br />开场</>}</strong><i>03</i>
      </div>
      <div className="g3-walker is-a">
        <div className="g3-walker-figure"><small className="g3-walker-role">{language === "th" ? "ผู้ขาย" : "售货员"}</small><span className="g3-walker-head" /><span className="g3-walker-body" /><i className="g3-walker-arm is-left" /><i className="g3-walker-arm is-right" /><i className="g3-walker-leg is-left" /><i className="g3-walker-leg is-right" /><b>A</b></div>
      </div>
      <div className="g3-walker is-b">
        <div className="g3-walker-figure"><small className="g3-walker-role">{language === "th" ? "ผู้ซื้อ" : "顾客"}</small><span className="g3-walker-head" /><span className="g3-walker-body" /><i className="g3-walker-arm is-left" /><i className="g3-walker-arm is-right" /><i className="g3-walker-leg is-left" /><i className="g3-walker-leg is-right" /><b>B</b></div>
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
    <nav className="g3-front-index" aria-label={language === "th" ? "ส่วนหน้าหนังสือ" : "书前页导航"}>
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


