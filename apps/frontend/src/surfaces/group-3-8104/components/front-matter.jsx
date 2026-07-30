import Icon from "../../../shared/components/ui/Icon.jsx";
import { volumeHighIcon } from "../../../shared/components/ui/iconPaths.js";
import { COPY } from "../data/copy.js";
import {
  LESSON_CONTENTS,
  LESSON_OBJECTIVES,
  LESSON_VOCABULARY,
  SOURCE,
} from "../data/story.js";
import { speakChinese } from "../group-3.audio.js";
import { BookPageControls, FrontMatterIndex, SourceStamp } from "./layout.jsx";

export function PrefacePage({ language, navigate }) {
  const text = COPY[language];
  return (
    <main className="g3-front-matter g3-preface-page">
      <FrontMatterIndex current="preface" language={language} navigate={navigate} />
      <article className="g3-book-spread" data-source-ref={SOURCE.sourceRef}>
        <section className="g3-preface-lead">
          <span className="g3-book-corner">LESSON <b>10</b></span>
          <p className="g3-kicker">{text.frontMatterKicker}</p>
          <h1>{text.prefaceTitle}</h1>
          <strong>这儿的苹果真便宜！</strong>
          <em>Zhèr de píngguǒ zhēn piányi!</em>
          <p>{text.prefaceBody}</p>
          <small>{text.bookSourceNote} · {text.printedPage} 70</small>
        </section>
        <section className="g3-objective-page">
          <header><span>目标</span><div><p>OBJECTIVES</p><h2>{text.objectiveTitle}</h2></div></header>
          <ol>
            {LESSON_OBJECTIVES.map((objective, index) => (
              <li key={objective.zh} data-source-ref={objective.sourceRef}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{objective.zh}</strong>
                  <p>{{ th: objective.th, zh: objective.zh, en: text.educationalUnavailable }[language]}</p>
                </div>
              </li>
            ))}
          </ol>
          <SourceStamp compact />
        </section>
      </article>
      <BookPageControls language={language} navigate={navigate} backPath="/home/" backLabel={text.home} nextPath="/home/hsk1/lesson-10/contents/" nextLabel={text.contentsTitle} />
    </main>
  );
}

export function ContentsPage({ language, navigate }) {
  const text = COPY[language];
  return (
    <main className="g3-front-matter g3-contents-page">
      <FrontMatterIndex current="contents" language={language} navigate={navigate} />
      <article className="g3-book-spread is-single-page" data-source-ref={SOURCE.sourceRef}>
        <header className="g3-front-title">
          <div><p className="g3-kicker">{text.frontMatterKicker}</p><h1>{text.contentsTitle}</h1><span>{text.contentsBody}</span></div>
          <b>目录</b>
        </header>
        <div className="g3-toc-lines">
          {LESSON_CONTENTS.map((item) => {
            const title = { th: item.titleTh, zh: item.title, en: item.title }[language];
            const supportingTitle = {
              th: `${item.title} · ${item.detail}`,
              zh: item.detail,
              en: text.educationalUnavailable,
            }[language];
            const interactive = item.route || item.scene;
            const content = <><span className="g3-toc-number">{item.number}</span><span className="g3-toc-copy"><strong>{title}</strong><small>{supportingTitle}</small></span><i aria-hidden="true" /><span className="g3-toc-page">{item.pages}</span></>;
            return interactive
              ? <button type="button" key={item.number} onClick={() => item.route ? navigate(item.route) : navigate("/home/hsk1/lesson-10/", item.scene)}>{content}</button>
              : <div key={item.number}>{content}</div>;
          })}
        </div>
        <p className="g3-page-source">{SOURCE.title} · {SOURCE.lesson} · {text.printedPage} 70–77</p>
      </article>
      <BookPageControls language={language} navigate={navigate} backPath="/home/hsk1/lesson-10/preface/" backLabel={text.prefaceTitle} nextPath="/home/hsk1/lesson-10/vocabulary/" nextLabel={text.vocabularyTitle} />
    </main>
  );
}

export function VocabularyPage({ language, navigate }) {
  const text = COPY[language];
  return (
    <main className="g3-front-matter g3-vocabulary-page">
      <FrontMatterIndex current="vocabulary" language={language} navigate={navigate} />
      <article className="g3-book-spread is-single-page" data-source-ref={SOURCE.sourceRef}>
        <header className="g3-front-title">
          <div><p className="g3-kicker">NEW WORDS · 10-2 / 10-4 / 10-6</p><h1>{text.vocabularyTitle}</h1><span>{text.vocabularyBody}</span></div>
          <b>生词</b>
        </header>
        <div className="g3-vocabulary-ledger">
          {LESSON_VOCABULARY.map((word) => (
            <button type="button" key={word.index} data-source-ref={word.sourceRef} onClick={() => speakChinese(word.hanzi)} aria-label={`${text.speak}: ${word.hanzi}`}>
              <span className="g3-vocab-index">{String(word.index).padStart(2, "0")}</span>
              <span className="g3-vocab-word"><strong>{word.hanzi}</strong><em>{word.pinyin}</em></span>
              <span className="g3-vocab-meaning">
                <small>{word.type} · {word.en}</small>
                <b>{{ th: word.th, zh: word.en, en: word.sourceRef ? word.en : text.educationalUnavailable }[language]}</b>
              </span>
              <span className="g3-vocab-page">p. {word.page}</span>
              <Icon paths={volumeHighIcon} />
            </button>
          ))}
        </div>
        <p className="g3-page-source">{text.bookSourceNote} · {text.printedPage} 71, 73, 75</p>
      </article>
      <BookPageControls language={language} navigate={navigate} backPath="/home/hsk1/lesson-10/contents/" backLabel={text.contentsTitle} nextPath="/home/hsk1/lesson-10/" nextLabel={text.startReading} nextScene={1} />
    </main>
  );
}
