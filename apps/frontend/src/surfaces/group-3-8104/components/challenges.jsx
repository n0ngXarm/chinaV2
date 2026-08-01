import { useEffect, useRef, useState } from "react";

import Icon from "../../../shared/components/ui/Icon.jsx";
import { pauseIcon, playIcon } from "../../../shared/components/ui/iconPaths.js";
import { COPY } from "../data/copy.js";

export function QteChallenge({ challenge, language, timed, onResolve }) {
  const text = COPY[language];
  const prompt = { th: challenge.prompt.th, zh: challenge.prompt.zh, en: text.educationalUnavailable }[language];
  const duration = timed ? 15 : null;
  const deadlineRef = useRef(0);
  const intervalRef = useRef(null);
  const [remaining, setRemaining] = useState(duration || 15);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState("active");
  const [choice, setChoice] = useState("");

  const armTimer = () => {
    window.clearInterval(intervalRef.current);
    setRemaining(duration || 15);
    setPaused(false);
    setStatus("active");
    setChoice("");
    if (!duration) return;
    deadlineRef.current = Date.now() + duration * 1000;
    intervalRef.current = window.setInterval(() => {
      const next = Math.max(0, (deadlineRef.current - Date.now()) / 1000);
      setRemaining(next);
      if (next <= 0) {
        window.clearInterval(intervalRef.current);
        setStatus("timeout");
      }
    }, 100);
  };

  useEffect(() => {
    armTimer();
    return () => window.clearInterval(intervalRef.current);
  }, [challenge, duration]);

  const pick = (option) => {
    if (status !== "active") return;
    window.clearInterval(intervalRef.current);
    setChoice(option.value);
    setStatus(option.value === challenge.correct ? "correct" : "wrong");
  };

  const togglePause = () => {
    if (!duration || status !== "active") return;
    if (paused) {
      deadlineRef.current = Date.now() + remaining * 1000;
      intervalRef.current = window.setInterval(() => {
        const next = Math.max(0, (deadlineRef.current - Date.now()) / 1000);
        setRemaining(next);
        if (next <= 0) {
          window.clearInterval(intervalRef.current);
          setStatus("timeout");
        }
      }, 100);
    } else {
      window.clearInterval(intervalRef.current);
    }
    setPaused((value) => !value);
  };

  const progress = duration ? Math.max(0, Math.min(100, (remaining / duration) * 100)) : 100;
  return (
    <div className="g3-challenge-backdrop" role="dialog" aria-modal="true" aria-labelledby="g3-qte-title">
      <section className={`g3-challenge g3-qte is-${status}`}>
        <header>
          <div><span>{text.qte}</span><strong id="g3-qte-title">{prompt}</strong></div>
          <div className="g3-qte-clock" aria-label={timed ? `${Math.ceil(remaining)} ${text.seconds}` : text.timerOff}>
            <b>{timed ? Math.ceil(remaining) : "∞"}</b><small>{timed ? text.seconds : text.timerOff}</small>
          </div>
        </header>
        <div className="g3-qte-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
        {timed && status === "active" && <button className="g3-pause-time" type="button" onClick={togglePause}><Icon paths={paused ? playIcon : pauseIcon} />{paused ? text.resume : text.pause}</button>}
        <div className="g3-qte-options">
          {challenge.options.map((option, index) => (
            <button type="button" key={option.value} onClick={() => pick(option)} disabled={status !== "active" || paused} className={choice === option.value ? "is-selected" : ""}>
              <span>{String.fromCharCode(65 + index)}</span>
              <span className="g3-qte-option-copy">
                <strong>{{ th: option.th, zh: option.zh, en: option.zh }[language]}</strong>
                <small><b>{option.zh}</b>{option.pinyin}</small>
              </span>
            </button>
          ))}
        </div>
        {status !== "active" && (
          <div className="g3-challenge-result" aria-live="polite">
            <strong>{status === "correct" ? text.correct : status === "timeout" ? text.timeout : text.wrong}</strong>
            <p>
              <span>{text.evidence}</span>
              {{ th: challenge.evidenceTh, zh: challenge.evidence, en: challenge.evidence }[language]}
              <small>{{ th: challenge.evidence, zh: "", en: text.educationalUnavailable }[language]}</small>
            </p>
            <div>
              {status !== "correct" && <button type="button" onClick={armTimer}>{text.retry}</button>}
              {status === "correct" && <button className="is-primary" type="button" onClick={onResolve}>{text.continue} →</button>}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export function SentenceChallenge({ challenge, language, onResolve }) {
  const text = COPY[language];
  const prompt = { th: challenge.prompt.th, zh: challenge.prompt.zh, en: text.educationalUnavailable }[language];
  const [selected, setSelected] = useState([]);
  const [status, setStatus] = useState("active");
  const sentence = selected.map((index) => challenge.tiles[index]);

  useEffect(() => {
    setSelected([]);
    setStatus("active");
  }, [challenge]);

  const add = (index) => {
    if (selected.includes(index) || status === "correct") return;
    setSelected((current) => [...current, index]);
    setStatus("active");
  };

  const check = () => {
    const correct = sentence.length === challenge.answer.length && sentence.every((word, index) => word === challenge.answer[index]);
    setStatus(correct ? "correct" : "wrong");
  };

  return (
    <div className="g3-challenge-backdrop" role="dialog" aria-modal="true" aria-labelledby="g3-builder-title">
      <section className={`g3-challenge g3-builder is-${status}`}>
        <header><div><span>{text.builder}</span><strong id="g3-builder-title">{prompt}</strong></div><i aria-hidden="true">句</i></header>
        <p className="g3-builder-hint">{text.builderHint}</p>
        <div className="g3-sentence-track" aria-live="polite">
          {sentence.length ? sentence.map((word, index) => (
            <span key={`${word}-${index}`}><b>{word}</b>{{ th: <em>{challenge.gloss[word]}</em>, zh: null, en: null }[language]}<small>{index + 1}</small></span>
          )) : <em>…</em>}
        </div>
        <div className="g3-word-bank">
          {challenge.tiles.map((word, index) => (
            <button type="button" key={`${word}-${index}`} onClick={() => add(index)} disabled={selected.includes(index) || status === "correct"}>
              <strong>{word}</strong>{{ th: <small>{challenge.gloss[word]}</small>, zh: null, en: null }[language]}
            </button>
          ))}
        </div>
        <div className="g3-builder-controls">
          <button type="button" onClick={() => { setSelected((current) => current.slice(0, -1)); setStatus("active"); }} disabled={!selected.length || status === "correct"}>{text.undo}</button>
          <button type="button" onClick={() => { setSelected([]); setStatus("active"); }} disabled={!selected.length || status === "correct"}>{text.reset}</button>
          <button className="is-primary" type="button" onClick={check} disabled={sentence.length !== challenge.answer.length || status === "correct"}>{text.check}</button>
        </div>
        {status !== "active" && (
          <div className="g3-challenge-result" aria-live="polite">
            <strong>{status === "correct" ? text.builderCorrect : text.builderWrong}</strong>
            <p>
              <span>{text.evidence}</span>
              {status === "correct" ? challenge.answer.join("") : challenge.evidence}
              {status === "correct" && {
                th: <small>{challenge.translationTh}</small>,
                zh: null,
                en: <small>{text.educationalUnavailable}</small>,
              }[language]}
            </p>
            {status === "correct" && <button className="is-primary" type="button" onClick={onResolve}>{text.continue} →</button>}
          </div>
        )}
      </section>
    </div>
  );
}
