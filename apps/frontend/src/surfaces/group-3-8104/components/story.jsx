import { useEffect, useRef, useState } from "react";

import Icon from "../../../shared/components/ui/Icon.jsx";
import {
  bookIcon,
  expandIcon,
  eyeSlashIcon,
  fileImageIcon,
  waveSquareIcon,
  xmarkIcon,
} from "../../../shared/components/ui/iconPaths.js";
import { useDeferredMedia } from "../../../shared/hooks/index.js";
import { COPY } from "../data/copy.js";
import { FEATURED_LESSON, GROUP3_CATALOG_PATH, GROUP3_LESSONS, lessonPath } from "../data/lessons.js";
import { GROUP3_VOICE_PROFILES } from "../data/voices.js";
import { MarketIllustration, SourceStamp } from "./layout.jsx";

function sceneTitle(scene, language) {
  return { th: scene.titleTh, zh: scene.title, en: scene.titleEn || scene.title }[language];
}

function sceneSupportingTitle(scene, language, text) {
  return { th: scene.title, zh: scene.titleTh, en: scene.title }[language];
}

function sceneContext(scene, language) {
  return { th: scene.contextTh, zh: scene.context, en: scene.contextEn || scene.context }[language];
}

function sceneSupportingContext(scene, language, text) {
  return { th: scene.context, zh: scene.contextTh, en: scene.context }[language];
}

function profileName(profile, language) {
  return { th: profile.nameTh, zh: profile.hanzi, en: profile.nameEn || profile.pinyin }[language];
}

function StoryPreview({ lesson, scene, index, language, navigate, text, lowData }) {
  const { ref, shouldLoad } = useDeferredMedia({ disabled: lowData });
  return (
    <button ref={ref} type="button" onClick={() => navigate(lessonPath(lesson), index + 1)}>
      {shouldLoad && <img src={scene.image} srcSet={scene.imageSrcSet} sizes="(max-width: 760px) 100vw, 34vw" alt="" width="1400" height="788" loading="lazy" decoding="async" />}
      <span>{scene.number}</span><i aria-hidden="true">{scene.glyph}</i>
      <strong>{sceneTitle(scene, language)}</strong>
      <small>{sceneSupportingTitle(scene, language, text)} · {scene.source}</small>
    </button>
  );
}

export function StoryHome({ language, navigate, lowData = false }) {
  const text = COPY[language];
  const featured = FEATURED_LESSON;
  const methods = [
    ["01", text.methodRead, text.methodReadBody],
    ["02", text.methodThink, text.methodThinkBody],
    ["03", text.methodBuild, text.methodBuildBody],
  ];

  return (
    <main className="g3-home">
      <section className="g3-home-hero" aria-labelledby="g3-home-title">
        <div className="g3-hero-copy">
          <p className="g3-kicker">{text.heroKicker}</p>
          <h1 id="g3-home-title" tabIndex="-1">{text.heroTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="g3-hero-body">{text.heroBody}</p>
          <div className="g3-hero-actions">
            <button className="g3-primary-action" type="button" onClick={() => navigate(lessonPath(featured, "preface"))}>{text.start}<i aria-hidden="true">↗</i></button>
            <button className="g3-text-action" type="button" onClick={() => navigate(GROUP3_CATALOG_PATH)}>{text.browse}<i aria-hidden="true">→</i></button>
          </div>
          <p className="g3-privacy-note"><Icon paths={eyeSlashIcon} />{text.noStorage}</p>
        </div>
        <MarketIllustration language={language} lowData={lowData} />
        <div className="g3-particles" aria-hidden="true">
          {Array.from({length: 12}, (_, i) => <span key={i} className="g3-particle" style={{"--particle-i": i}} />)}
        </div>
        <div className="g3-method-rail">
          {methods.map(([number, title, body]) => <article key={number} className="g3-glass-card"><span>{number}</span><div><strong>{title}</strong><p>{body}</p></div></article>)}
        </div>
      </section>

      <div className="g3-section-divider" aria-hidden="true">
        <span>❖</span>
      </div>

      <section className="g3-book-path" aria-labelledby="g3-book-title">
        <div className="g3-section-heading"><p>{text.shelfKicker}</p><h2 id="g3-book-title">{text.shelfTitle}</h2></div>
        <div className="g3-book-lines">
          {[1, 2, 3].map((number) => {
            const active = number === 1;
            return (
              <button key={number} type="button" className={active ? "is-ready" : "is-waiting"} onClick={() => active && navigate(GROUP3_CATALOG_PATH)} disabled={!active}>
                <span className="g3-book-number">0{number}</span>
                <span className="g3-book-name"><small>NEW HSK COURSE</small><strong>HSK {number}</strong></span>
                <span className="g3-book-status">{active ? text.ready : text.awaiting}</span>
                <span className="g3-book-arrow" aria-hidden="true">{active ? "↗" : "—"}</span>
              </button>
            );
          })}
        </div>
        <p className="g3-source-policy"><Icon paths={bookIcon} />{text.sourceOnly}</p>
      </section>

      <section className="g3-scene-preview" aria-label={text.catalogTitle}>
        {featured.scenes.map((scene, index) => (
          <StoryPreview
            index={index}
            key={scene.id}
            language={language}
            lesson={featured}
            lowData={lowData}
            navigate={navigate}
            scene={scene}
            text={text}
          />
        ))}
      </section>
    </main>
  );
}

export function StoryCatalog({ language, navigate, lowData = false }) {
  const text = COPY[language];
  const [activeLessonId, setActiveLessonId] = useState(FEATURED_LESSON.id);
  const [activeScene, setActiveScene] = useState(0);
  const lesson = GROUP3_LESSONS.find((item) => item.id === activeLessonId) || FEATURED_LESSON;
  const scene = lesson.scenes[activeScene];
  const selectLesson = (lessonId) => {
    setActiveLessonId(lessonId);
    setActiveScene(0);
  };
  const moveSceneFocus = (event, index) => {
    const last = lesson.scenes.length - 1;
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setActiveScene(next);
    event.currentTarget.parentElement?.querySelectorAll('[role="tab"]')[next]?.focus();
  };
  return (
    <main className="g3-catalog">
      <section className="g3-catalog-intro">
        <button className="g3-back-link" type="button" onClick={() => navigate("/home/")}>← {text.back}</button>
        <div className="g3-catalog-intro-copy">
          <p className="g3-kicker">{text.catalogKicker.replace("{count}", String(GROUP3_LESSONS.length))}</p>
          <h1 tabIndex="-1">{text.catalogTitle}</h1>
          <p>{text.catalogBody}</p>
        </div>
        <div className="g3-catalog-intro-actions">
          <SourceStamp lesson={lesson} />
          <button className="g3-primary-action" type="button" onClick={() => navigate(lessonPath(lesson, "preface"))}>{text.readLesson}<i aria-hidden="true">→</i></button>
        </div>
      </section>
      <section className="g3-catalog-browser" aria-label={text.catalogTitle}>
        <nav className="g3-lesson-index" aria-label={language === "th" ? "เลือกบทเรียน" : language === "zh" ? "选择课文" : "Choose lesson"}>
          {GROUP3_LESSONS.map((item) => (
            <button type="button" className={item.id === lesson.id ? "is-active" : ""} aria-current={item.id === lesson.id ? "true" : undefined} key={item.id} onClick={() => selectLesson(item.id)}>
              <span>{item.number}</span><small>LESSON</small><strong>{{ th: item.title.thAid, zh: item.title.zh, en: item.title.en }[language]}</strong>
            </button>
          ))}
        </nav>
        <nav className="g3-catalog-tabs" role="tablist" aria-label={text.scenePicker}>
          {lesson.scenes.map((item, index) => (
            <button type="button" role="tab" aria-selected={activeScene === index} tabIndex={activeScene === index ? 0 : -1} className={activeScene === index ? "is-active" : ""} key={item.id} onClick={() => setActiveScene(index)} onKeyDown={(event) => moveSceneFocus(event, index)}>
              <span>{item.number}</span><i>{item.glyph}</i><strong>{sceneTitle(item, language)}</strong>
            </button>
          ))}
        </nav>
        <article className="g3-catalog-feature" role="tabpanel" data-source-ref={scene.sourceRef} key={`${scene.id}-${language}`}>
          <figure className="g3-catalog-feature-image">
            {!lowData && <img src={scene.image} srcSet={scene.imageSrcSet} sizes="(max-width: 760px) 100vw, 66vw" alt={scene.imageAlt[language]} width="1400" height={scene.imageSrcSet ? "788" : "900"} decoding="async" />}
            <figcaption><span>SCENE {scene.number}</span><i>{scene.glyph}</i><small>{scene.source}</small></figcaption>
          </figure>
          <div className="g3-catalog-feature-copy">
            <p>{{ th: scene.placeTh, zh: scene.place, en: scene.place }[language]} · TEXT {activeScene + 1}</p>
            <h2>{sceneTitle(scene, language)}</h2>
            <strong>{sceneSupportingTitle(scene, language, text)}</strong>
            <blockquote>{sceneContext(scene, language)}</blockquote>
            <small className="g3-context-original">{sceneSupportingContext(scene, language, text)}</small>
            <div className="g3-catalog-cast">
              {scene.characters.map((character) => {
                const profile = lesson.characters[character.profile];
                const voice = GROUP3_VOICE_PROFILES[character.profile];
                return <span key={character.role}>{!lowData && <img src={profile.image} srcSet={profile.imageSrcSet} alt="" width="640" height="640" loading="lazy" decoding="async" style={{ objectPosition: profile.imageFocus }} />}<b>{character.role}</b><em>{profileName(profile, language)}<small>{voice?.label || "TTS"}</small></em></span>;
              })}
            </div>
            <button type="button" onClick={() => navigate(lessonPath(lesson), activeScene + 1)}>{text.enterScene}<i aria-hidden="true">↗</i></button>
          </div>
        </article>
      </section>
    </main>
  );
}

export function SceneBriefing({ characters, scene, language, text, onBegin, lowData = false }) {
  const [imageOpen, setImageOpen] = useState(false);
  const imageTriggerRef = useRef(null);
  const closeImage = () => {
    setImageOpen(false);
    window.requestAnimationFrame(() => imageTriggerRef.current?.focus());
  };

  useEffect(() => {
    if (!imageOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") closeImage(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [imageOpen]);

  return (
    <section className="g3-scene-briefing" aria-labelledby="g3-briefing-title">
      <figure className="g3-briefing-image">
        {!lowData && <img src={scene.image} srcSet={scene.imageSrcSet} sizes="(max-width: 760px) 100vw, 55vw" alt={scene.imageAlt[language]} width="1400" height={scene.imageSrcSet ? "788" : "900"} decoding="async" />}
        <figcaption><Icon paths={fileImageIcon} />{text.sceneImage} · {scene.source}</figcaption>
        {!lowData && <button ref={imageTriggerRef} type="button" onClick={() => setImageOpen(true)} aria-label={text.enlargeImage}><Icon paths={expandIcon} />{text.enlargeImage}</button>}
      </figure>
      <div className="g3-briefing-copy">
        <p className="g3-kicker">BEFORE THE DIALOGUE · {scene.number}</p>
        <h2 id="g3-briefing-title">{text.beforeReading}</h2>
        <p className="g3-briefing-guide">{text.beforeReadingBody}</p>
        <div className="g3-briefing-context">
          <strong>{sceneContext(scene, language)}</strong>
          <span>{sceneSupportingContext(scene, language, text)}</span>
        </div>
        <div className="g3-character-intros">
          {scene.characters.map((character) => {
            const profile = characters[character.profile];
            const voice = GROUP3_VOICE_PROFILES[character.profile];
            return (
              <article key={`${scene.id}-${character.role}`}>
                {!lowData && <img src={profile.image} srcSet={profile.imageSrcSet} alt={profileName(profile, language)} width="640" height="640" loading="lazy" decoding="async" style={{ objectPosition: profile.imageFocus }} />}
                <div>
                  <span>{text.role} {character.role}</span>
                  <h3>{profileName(profile, language)}</h3>
                  <small>{{ th: `${profile.hanzi} · ${profile.pinyin}`, zh: profile.pinyin, en: profile.hanzi }[language]}</small>
                  <em className="g3-character-voice"><Icon paths={waveSquareIcon} />{text.voiceCast} · {voice?.label || "TTS"}</em>
                  <p>{{ th: character.noteTh, zh: character.noteZh, en: character.noteEn || text.educationalUnavailable }[language]}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="g3-briefing-actions">
          <button className="g3-primary-action" type="button" onClick={() => onBegin("autoplay")}>{text.autoplayBegin}<span aria-hidden="true">→</span></button>
          <button className="g3-briefing-manual" type="button" onClick={() => onBegin("manual")}>{text.manualBegin}</button>
          <small>{text.autoplayHint}</small>
        </div>
      </div>
      {imageOpen && !lowData && (
        <div className="g3-image-lightbox" role="dialog" aria-modal="true" aria-label={text.enlargeImage} onClick={(event) => { if (event.target === event.currentTarget) closeImage(); }}>
          <button type="button" onClick={closeImage} aria-label={text.closeImage}><Icon paths={xmarkIcon} /><span>{text.closeImage}</span></button>
          <img src={scene.image} srcSet={scene.imageSrcSet} alt={scene.imageAlt[language]} width="1400" height={scene.imageSrcSet ? "788" : "900"} decoding="async" />
          <p>{text.sceneImage} · {scene.source}</p>
        </div>
      )}
    </section>
  );
}
