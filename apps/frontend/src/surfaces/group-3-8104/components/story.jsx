import { useEffect, useState } from "react";

import Icon from "../../../shared/components/ui/Icon.jsx";
import {
  expandIcon,
  eyeSlashIcon,
  fileImageIcon,
  filePdfIcon,
  waveSquareIcon,
  xmarkIcon,
} from "../../../shared/components/ui/iconPaths.js";
import { useDeferredMedia } from "../../../shared/hooks/index.js";
import { COPY } from "../data/copy.js";
import { CHARACTER_PROFILES, STORY_SCENES } from "../data/story.js";
import { GROUP3_VOICE_PROFILES } from "../data/voices.js";
import { MarketIllustration, SourceStamp } from "./layout.jsx";

function sceneTitle(scene, language) {
  return { th: scene.titleTh, zh: scene.title, en: scene.title }[language];
}

function sceneSupportingTitle(scene, language, text) {
  return { th: scene.title, zh: scene.titleTh, en: text.educationalUnavailable }[language];
}

function sceneContext(scene, language) {
  return { th: scene.contextTh, zh: scene.context, en: scene.context }[language];
}

function sceneSupportingContext(scene, language, text) {
  return { th: scene.context, zh: scene.contextTh, en: text.educationalUnavailable }[language];
}

function profileName(profile, language) {
  return { th: profile.nameTh, zh: profile.hanzi, en: profile.pinyin }[language];
}

function StoryPreview({ scene, index, language, navigate, text, lowData }) {
  const { ref, shouldLoad } = useDeferredMedia({ disabled: lowData });
  return (
    <button ref={ref} type="button" onClick={() => navigate("/home/hsk1/lesson-10/", index + 1)}>
      {shouldLoad && <img src={scene.image} alt="" width="1400" height="900" loading="lazy" decoding="async" />}
      <span>{scene.number}</span><i aria-hidden="true">{scene.glyph}</i>
      <strong>{sceneTitle(scene, language)}</strong>
      <small>{sceneSupportingTitle(scene, language, text)} · {scene.source}</small>
    </button>
  );
}

export function StoryHome({ language, navigate, lowData = false }) {
  const text = COPY[language];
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
          <h1 id="g3-home-title">{text.heroTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="g3-hero-body">{text.heroBody}</p>
          <div className="g3-hero-actions">
            <button className="g3-primary-action" type="button" onClick={() => navigate("/home/hsk1/lesson-10/preface/")}>{text.start}<i aria-hidden="true">↗</i></button>
            <button className="g3-text-action" type="button" onClick={() => navigate("/home/hsk1/")}>{text.browse}<i aria-hidden="true">→</i></button>
          </div>
          <p className="g3-privacy-note"><Icon paths={eyeSlashIcon} />{text.noStorage}</p>
        </div>
        <MarketIllustration language={language} lowData={lowData} />
        <div className="g3-method-rail">
          {methods.map(([number, title, body]) => <article key={number}><span>{number}</span><div><strong>{title}</strong><p>{body}</p></div></article>)}
        </div>
      </section>

      <section className="g3-book-path" aria-labelledby="g3-book-title">
        <div className="g3-section-heading"><p>{text.shelfKicker}</p><h2 id="g3-book-title">{text.shelfTitle}</h2></div>
        <div className="g3-book-lines">
          {[1, 2, 3].map((number) => {
            const active = number === 1;
            return (
              <button key={number} type="button" className={active ? "is-ready" : "is-waiting"} onClick={() => active && navigate("/home/hsk1/")} disabled={!active}>
                <span className="g3-book-number">0{number}</span>
                <span className="g3-book-name"><small>NEW HSK COURSE</small><strong>HSK {number}</strong></span>
                <span className="g3-book-status">{active ? text.ready : text.awaiting}</span>
                <span className="g3-book-arrow" aria-hidden="true">{active ? "↗" : "—"}</span>
              </button>
            );
          })}
        </div>
        <p className="g3-source-policy"><Icon paths={filePdfIcon} />{text.sourceOnly}</p>
      </section>

      <section className="g3-scene-preview" aria-label={text.catalogTitle}>
        {STORY_SCENES.map((scene, index) => (
          <StoryPreview
            index={index}
            key={scene.id}
            language={language}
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
  const [activeScene, setActiveScene] = useState(0);
  const scene = STORY_SCENES[activeScene];
  return (
    <main className="g3-catalog">
      <section className="g3-catalog-intro">
        <button className="g3-back-link" type="button" onClick={() => navigate("/home/")}>← {text.back}</button>
        <div className="g3-catalog-intro-copy">
          <p className="g3-kicker">{text.catalogKicker}</p>
          <h1>{text.catalogTitle}</h1>
          <p>{text.catalogBody}</p>
        </div>
        <div className="g3-catalog-intro-actions">
          <SourceStamp />
          <button className="g3-primary-action" type="button" onClick={() => navigate("/home/hsk1/lesson-10/preface/")}>{text.readLesson}<i aria-hidden="true">→</i></button>
        </div>
      </section>
      <section className="g3-catalog-browser" aria-label={text.catalogTitle}>
        <nav className="g3-catalog-tabs" role="tablist" aria-label={text.scenePicker}>
          {STORY_SCENES.map((item, index) => (
            <button type="button" role="tab" aria-selected={activeScene === index} className={activeScene === index ? "is-active" : ""} key={item.id} onClick={() => setActiveScene(index)}>
              <span>{item.number}</span><i>{item.glyph}</i><strong>{sceneTitle(item, language)}</strong>
            </button>
          ))}
        </nav>
        <article className="g3-catalog-feature" role="tabpanel" data-source-ref={scene.sourceRef} key={`${scene.id}-${language}`}>
          <figure className="g3-catalog-feature-image">
            {!lowData && <img src={scene.image} alt={scene.imageAlt[language]} width="1400" height="900" decoding="async" />}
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
                const profile = CHARACTER_PROFILES[character.profile];
                const voice = GROUP3_VOICE_PROFILES[character.profile];
                return <span key={character.role}>{!lowData && <img src={profile.image} alt="" width="640" height="640" loading="lazy" decoding="async" />}<b>{character.role}</b><em>{profileName(profile, language)}<small>{voice.label}</small></em></span>;
              })}
            </div>
            <button type="button" onClick={() => navigate("/home/hsk1/lesson-10/", activeScene + 1)}>{text.enterScene}<i aria-hidden="true">↗</i></button>
          </div>
        </article>
      </section>
    </main>
  );
}

export function SceneBriefing({ scene, language, text, onBegin, lowData = false }) {
  const [imageOpen, setImageOpen] = useState(false);

  useEffect(() => {
    if (!imageOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setImageOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [imageOpen]);

  return (
    <section className="g3-scene-briefing" aria-labelledby="g3-briefing-title">
      <figure className="g3-briefing-image">
        {!lowData && <img src={scene.image} alt={scene.imageAlt[language]} width="1400" height="900" decoding="async" />}
        <figcaption><Icon paths={fileImageIcon} />{text.sceneImage} · {scene.source}</figcaption>
        {!lowData && <button type="button" onClick={() => setImageOpen(true)} aria-label={text.enlargeImage}><Icon paths={expandIcon} />{text.enlargeImage}</button>}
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
            const profile = CHARACTER_PROFILES[character.profile];
            const voice = GROUP3_VOICE_PROFILES[character.profile];
            return (
              <article key={`${scene.id}-${character.role}`}>
                {!lowData && <img src={profile.image} alt={profileName(profile, language)} width="640" height="640" loading="lazy" decoding="async" />}
                <div>
                  <span>{text.role} {character.role}</span>
                  <h3>{profileName(profile, language)}</h3>
                  <small>{{ th: `${profile.hanzi} · ${profile.pinyin}`, zh: profile.pinyin, en: profile.hanzi }[language]}</small>
                  <em className="g3-character-voice"><Icon paths={waveSquareIcon} />{text.voiceCast} · {voice.label}</em>
                  <p>{{ th: character.noteTh, zh: character.noteZh, en: text.educationalUnavailable }[language]}</p>
                </div>
              </article>
            );
          })}
        </div>
        <button className="g3-primary-action" type="button" onClick={onBegin}>{text.begin}<span aria-hidden="true">→</span></button>
      </div>
      {imageOpen && !lowData && (
        <div className="g3-image-lightbox" role="dialog" aria-modal="true" aria-label={text.enlargeImage} onClick={(event) => { if (event.target === event.currentTarget) setImageOpen(false); }}>
          <button type="button" onClick={() => setImageOpen(false)} aria-label={text.closeImage}><Icon paths={xmarkIcon} /><span>{text.closeImage}</span></button>
          <img src={scene.image} alt={scene.imageAlt[language]} width="1400" height="900" decoding="async" />
          <p>{text.sceneImage} · {scene.source}</p>
        </div>
      )}
    </section>
  );
}
