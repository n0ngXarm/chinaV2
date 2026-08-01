import { useEffect, useState } from "react";

import Icon from "../../shared/components/ui/Icon.jsx";
import {
  languageIcon,
  stopwatchIcon,
  volumeHighIcon,
  waveSquareIcon,
} from "../../shared/components/ui/iconPaths.js";
import { COPY } from "./data/copy.js";
import { GROUP3_VOICE_PROFILES, dialogueVoicePath } from "./data/voices.js";
import { speakChinese, stopChineseVoice } from "./group-3.audio.js";
import { QteChallenge, SentenceChallenge } from "./components/challenges.jsx";
import { SourceStamp } from "./components/layout.jsx";
import { SceneBriefing } from "./components/story.jsx";

function sceneTitle(scene, language) {
  return { th: scene.titleTh, zh: scene.title, en: scene.titleEn || scene.title }[language];
}

function sceneSupportingTitle(scene, language) {
  return { th: scene.title, zh: scene.titleTh, en: scene.title }[language];
}

function sceneContext(scene, language) {
  return { th: scene.contextTh, zh: scene.context, en: scene.contextEn || scene.context }[language];
}

function sceneSupportingContext(scene, language) {
  return { th: scene.context, zh: scene.contextTh, en: scene.context }[language];
}

function profileName(profile, language) {
  return { th: profile.nameTh, zh: profile.hanzi, en: profile.nameEn || profile.pinyin }[language];
}

export function ReadingTheatre({ initialScene, language, lesson, navigate, lowData = false }) {
  const text = COPY[language];
  const [sceneIndex, setSceneIndex] = useState(initialScene);
  const [lineIndex, setLineIndex] = useState(-1);
  const [resolved, setResolved] = useState([]);
  const [challenge, setChallenge] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [timed, setTimed] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const scenes = lesson.scenes;
  const characterProfiles = lesson.characters;
  const scene = scenes[sceneIndex];
  const visibleLines = lineIndex < 0 ? [] : scene.lines.slice(0, lineIndex + 1);
  const currentLine = lineIndex >= 0 ? scene.lines[lineIndex] : null;
  const currentCharacter = currentLine ? scene.characters.find((item) => characterProfiles[item.profile].hanzi === currentLine.speaker) : null;
  const currentVoiceProfile = currentCharacter?.profile || "wang";
  const currentVoice = GROUP3_VOICE_PROFILES[currentVoiceProfile];

  useEffect(() => {
    setSceneIndex(initialScene);
  }, [initialScene]);

  useEffect(() => {
    setLineIndex(-1);
    setResolved([]);
    setChallenge(null);
    setCompleted(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [sceneIndex]);

  useEffect(() => {
    return () => stopChineseVoice();
  }, [scene]);

  useEffect(() => {
    if (lineIndex < 0 || challenge || completed) return;
    if (lineIndex === scene.qte.after && !resolved.includes("qte")) {
      const timer = window.setTimeout(() => setChallenge({ type: "qte", data: scene.qte }), 520);
      return () => window.clearTimeout(timer);
    }
    if (lineIndex === scene.lines.length - 1 && !resolved.includes("builder")) {
      const timer = window.setTimeout(() => setChallenge({ type: "builder", data: scene.builder }), 620);
      return () => window.clearTimeout(timer);
    }
    if (lineIndex === scene.lines.length - 1 && resolved.includes("builder")) setCompleted(true);
    return undefined;
  }, [challenge, completed, lineIndex, resolved, scene]);

  const resolveChallenge = () => {
    const type = challenge.type;
    setResolved((current) => [...current, type]);
    setChallenge(null);
    if (type === "builder") setCompleted(true);
  };

  const nextLine = () => {
    if (lineIndex < scene.lines.length - 1) setLineIndex((value) => value + 1);
    else if (resolved.includes("builder")) setCompleted(true);
  };

  const selectScene = (nextIndex) => {
    const url = new URL(window.location.href);
    url.searchParams.set("scene", String(nextIndex + 1));
    history.replaceState({ g3: true }, "", `${url.pathname}${url.search}`);
    setSceneIndex(nextIndex);
  };

  return (
    <main className="g3-reader">
      <aside className="g3-reader-rail" aria-label={text.catalogTitle}>
        <button className="g3-reader-exit" type="button" onClick={() => navigate("/home/hsk1/")} aria-label={text.exitReader}>←<span>{text.exitReader}</span></button>
        <div className="g3-rail-scenes">
          {scenes.map((item, index) => (
            <button type="button" key={item.id} className={sceneIndex === index ? "active" : ""} onClick={() => selectScene(index)}>
              <span>{item.number}</span><i>{item.glyph}</i><small>{sceneTitle(item, language)}</small>
            </button>
          ))}
        </div>
        <SourceStamp compact lesson={lesson} />
      </aside>

      <section className="g3-reading-stage" aria-labelledby="g3-scene-title" data-source-ref={scene.sourceRef}>
        <header className="g3-stage-heading">
          <div>
            <p>{text.stage} {scene.number} · {{ th: scene.placeTh, zh: scene.place, en: scene.place }[language]}</p>
            <h1 id="g3-scene-title">{sceneTitle(scene, language)}</h1>
            <strong>{sceneSupportingTitle(scene, language, text)}</strong>
          </div>
          <div className="g3-stage-meta">
            <span>{text.sourcePage}<b>{scene.sourcePage}</b></span>
            <button type="button" onClick={() => setShowTranslation((value) => !value)} className={showTranslation ? "is-on" : ""}><Icon paths={languageIcon} />{showTranslation ? text.translationOn : text.translationOff}</button>
            <button type="button" onClick={() => setTimed((value) => !value)} className={timed ? "is-on" : ""}><Icon paths={stopwatchIcon} />{timed ? text.timerOn : text.timerOff}</button>
          </div>
        </header>

        <div className="g3-story-context">
          <span aria-hidden="true">地</span>
          <div><strong>{sceneContext(scene, language)}</strong><p>{sceneSupportingContext(scene, language, text)}</p></div>
          <small>{scene.source}</small>
        </div>

        <div className="g3-role-map" aria-label={text.roleMap}>
          <span>{text.roleMap}</span>
          {scene.characters.map((character, index) => {
            const profile = characterProfiles[character.profile];
            const voice = GROUP3_VOICE_PROFILES[character.profile];
            return (
              <div key={character.role}>
                {!lowData && <img src={profile.image} alt="" width="640" height="640" loading="lazy" decoding="async" />}
                <b>{character.role}</b>
                <span><strong>{profileName(profile, language)}</strong><small>{{ th: profile.hanzi, zh: profile.pinyin, en: profile.hanzi }[language]}</small><em className="g3-role-voice"><Icon paths={waveSquareIcon} />{voice.label}</em></span>
                {index === 0 && <i aria-hidden="true">↔</i>}
              </div>
            );
          })}
        </div>

        <div className="g3-dialogue-stage" aria-live="polite">
          {!visibleLines.length && (
            <SceneBriefing characters={characterProfiles} scene={scene} language={language} text={text} onBegin={() => setLineIndex(0)} lowData={lowData} />
          )}
          {visibleLines.map((line, index) => {
            const character = scene.characters.find((item) => characterProfiles[item.profile].hanzi === line.speaker);
            const profile = character ? characterProfiles[character.profile] : null;
            const voiceProfile = character?.profile || "wang";
            const voice = GROUP3_VOICE_PROFILES[voiceProfile];
            const audioSrc = dialogueVoicePath(scene.id, index);
            return (
              <article key={`${scene.id}-${index}`} className={`g3-dialogue-line role-${line.role.toLowerCase()}${index === lineIndex ? " is-current" : ""}`}>
                <div className="g3-speaker-mark">
                  {profile && !lowData && <img src={profile.image} alt="" width="640" height="640" loading="lazy" decoding="async" />}
                  <span>{line.role}</span>
                  <strong>{profile ? profileName(profile, language) : line.speaker}</strong>
                  <small>{{ th: `${line.speaker} · ${line.pinyin}`, zh: line.pinyin, en: line.speaker }[language]}</small>
                </div>
                <div className="g3-line-copy">
                  <button type="button" onClick={() => speakChinese(line.hanzi, { audioSrc, profileId: voiceProfile })} aria-label={`${text.speak}: ${line.hanzi} · ${voice.label}`} title={`${text.voiceCast} · ${voice.label}`}><Icon paths={volumeHighIcon} /></button>
                  <strong>{line.hanzi}</strong><em>{line.reading}</em>
                  {showTranslation && <div className="g3-line-translation"><span>{text.thaiMeaning}</span><p>{{ th: line.th, zh: line.th, en: text.educationalUnavailable }[language]}</p></div>}
                </div>
                <figure className="g3-dialogue-visual">
                  {!lowData && <img src={scene.image} alt={scene.imageAlt[language]} width="1400" height="900" loading="lazy" decoding="async" style={{ objectPosition: line.visual.focus }} />}
                  <figcaption><span>{text.visualMemory}</span><strong>{{ th: line.visual.th, zh: line.visual.zh, en: line.visual.zh }[language]}</strong><small>{{ th: line.visual.zh, zh: line.visual.th, en: text.educationalUnavailable }[language]}</small></figcaption>
                </figure>
              </article>
            );
          })}
        </div>

        {currentLine && !completed && (
          <footer className="g3-reader-controls">
            <button type="button" onClick={() => setLineIndex((value) => Math.max(0, value - 1))} disabled={lineIndex <= 0}>← {text.previous}</button>
            <span><b>{lineIndex + 1}</b> / {scene.lines.length}</span>
            <button className="is-primary" type="button" onClick={nextLine} disabled={Boolean(challenge)}>{lineIndex === scene.lines.length - 1 ? text.finishScene : text.next} →</button>
          </footer>
        )}

        {completed && (
          <section className="g3-scene-complete" aria-live="polite">
            <span aria-hidden="true">读</span><div><p>SCENE {scene.number} COMPLETE</p><h2>{text.completed}</h2><strong>{text.completedBody}</strong></div>
            <div>
              <button type="button" onClick={() => { setLineIndex(-1); setResolved([]); setCompleted(false); }}>{text.restart}</button>
              {sceneIndex < scenes.length - 1
                ? <button className="is-primary" type="button" onClick={() => selectScene(sceneIndex + 1)}>{text.continueScene} →</button>
                : <button className="is-primary" type="button" onClick={() => navigate("/home/hsk1/")}>{text.back} →</button>}
            </div>
          </section>
        )}
      </section>

      <aside className="g3-sentence-lens" aria-label={text.currentLine}>
        <p>{text.currentLine}</p>
        {currentLine ? <><strong>{currentLine.hanzi}</strong><em>{currentLine.reading}</em>{showTranslation && <div className="g3-lens-translation"><span>{text.thaiMeaning}</span><b>{{ th: currentLine.th, zh: currentLine.th, en: text.educationalUnavailable }[language]}</b></div>}<button type="button" onClick={() => speakChinese(currentLine.hanzi, { audioSrc: dialogueVoicePath(scene.id, lineIndex), profileId: currentVoiceProfile })}><Icon paths={volumeHighIcon} /><span>{text.speak}<small>{currentVoice.label}</small></span></button></> : <span>…</span>}
        <small>{scene.source}</small>
      </aside>

      {challenge?.type === "qte" && <QteChallenge challenge={challenge.data} language={language} timed={timed} onResolve={resolveChallenge} />}
      {challenge?.type === "builder" && <SentenceChallenge challenge={challenge.data} language={language} onResolve={resolveChallenge} />}
    </main>
  );
}
