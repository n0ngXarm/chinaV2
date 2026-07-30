import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";

import Icon from "../../../components/ui/Icon.jsx";
import {
  eyeSlashIcon,
  microphoneIcon,
  microphoneLinesIcon,
  shieldHalvedIcon,
  volumeHighIcon,
  waveSquareIcon,
} from "../../../components/ui/iconPaths.js";
import { surfaceAssetPath } from "../../../lib/surface-url.js";
import { SPEECH_BATTLE_COPY } from "../data/speech-battle-copy.js";
import {
  SPEECH_MAX_ATTEMPTS,
  SPEECH_PASS_SCORE,
  SPEECH_PHASE,
  createSpeechBattleState,
  createSpeechChallenges,
  speechBattleReducer,
  speechSimilarityScore,
} from "../speech-battle.logic.js";

function recognitionErrorKey(error) {
  if (error === "not-allowed" || error === "service-not-allowed") return "micDenied";
  if (error === "no-speech") return "noSpeech";
  return "micError";
}

export function SpeechBattle({ lesson, language }) {
  const text = SPEECH_BATTLE_COPY[language];
  const challenges = useMemo(() => createSpeechChallenges(lesson.dialogues), [lesson.dialogues]);
  const [state, dispatch] = useReducer(
    speechBattleReducer,
    challenges.length,
    createSpeechBattleState,
  );
  const recognitionRef = useRef(null);
  const utteranceRef = useRef(null);
  const timersRef = useRef(new Set());
  const sessionRef = useRef(0);
  const statusRef = useRef(null);

  const assets = useMemo(() => ({
    arena: surfaceAssetPath(1, "/assets/speech-battle/arena.webp"),
    learner: surfaceAssetPath(1, "/assets/speech-battle/learner.webp"),
    mentor: surfaceAssetPath(1, "/assets/speech-battle/mentor.webp"),
  }), []);

  const clearRecognition = useCallback(() => {
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    if (!recognition) return;
    recognition.onstart = null;
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    try {
      recognition.abort();
    } catch {
      // Recognition may already be stopped; handlers are detached either way.
    }
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current.clear();
  }, []);

  const stopMedia = useCallback(() => {
    sessionRef.current += 1;
    clearRecognition();
    clearTimers();
    const utterance = utteranceRef.current;
    utteranceRef.current = null;
    if (utterance) {
      utterance.onend = null;
      utterance.onerror = null;
    }
    window.speechSynthesis?.cancel();
  }, [clearRecognition, clearTimers]);

  const schedule = useCallback((callback, delay, session) => {
    const timer = window.setTimeout(() => {
      timersRef.current.delete(timer);
      if (session === sessionRef.current) callback();
    }, delay);
    timersRef.current.add(timer);
  }, []);

  const speak = useCallback((value) => {
    if (!value || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(value);
    utterance.lang = "zh-CN";
    utterance.rate = 0.78;
    utterance.pitch = 1;
    utterance.onend = () => {
      if (utteranceRef.current === utterance) utteranceRef.current = null;
    };
    utterance.onerror = utterance.onend;
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  useEffect(() => {
    stopMedia();
    dispatch({ type: "RESET", challengeCount: challenges.length });
  }, [challenges.length, language, lesson.id, stopMedia]);

  useEffect(() => () => stopMedia(), [stopMedia]);

  useEffect(() => {
    if (
      state.phase === SPEECH_PHASE.FEEDBACK
      || state.phase === SPEECH_PHASE.COMPLETE
      || (state.phase === SPEECH_PHASE.DEMO && state.demoComplete)
    ) {
      statusRef.current?.focus();
    }
  }, [state.demoComplete, state.phase]);

  const challenge = challenges[state.roundIndex];
  const speechRecognitionAvailable = typeof window !== "undefined"
    && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  const startPractice = () => {
    if (!speechRecognitionAvailable) return;
    stopMedia();
    dispatch({ type: "START" });
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition || !challenge) {
      dispatch({ type: "LISTEN_ERROR", error: "unsupported" });
      return;
    }

    clearRecognition();
    window.speechSynthesis?.cancel();
    const session = sessionRef.current + 1;
    sessionRef.current = session;
    const recognition = new SpeechRecognition();
    let resultReceived = false;
    recognition.lang = "zh-CN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    recognition.onresult = (event) => {
      if (session !== sessionRef.current) return;
      resultReceived = true;
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      dispatch({
        type: "RESULT",
        score: speechSimilarityScore(transcript, challenge.target.hanzi),
        transcript,
      });
    };
    recognition.onerror = (event) => {
      if (session !== sessionRef.current) return;
      resultReceived = true;
      dispatch({ type: "LISTEN_ERROR", error: recognitionErrorKey(event.error) });
    };
    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      if (session === sessionRef.current && !resultReceived) {
        dispatch({ type: "LISTEN_ERROR", error: "noSpeech" });
      }
    };

    dispatch({ type: "LISTEN" });
    try {
      recognition.start();
    } catch {
      clearRecognition();
      dispatch({ type: "LISTEN_ERROR", error: "micError" });
    }
  };

  const startDemo = () => {
    if (!challenges[0]) return;
    stopMedia();
    dispatch({ type: "DEMO_START" });
    const session = sessionRef.current;
    speak(challenges[0].prompt.hanzi);
    schedule(() => speak(challenges[0].target.hanzi), 1500, session);
    schedule(() => dispatch({ type: "DEMO_COMPLETE" }), 3300, session);
  };

  if (!challenges.length) {
    return (
      <section className="speech-practice-empty" aria-live="polite">
        <span aria-hidden="true">声</span>
        <h3>{text.emptyTitle}</h3>
        <p>{text.emptyBody}</p>
      </section>
    );
  }

  const remainingAttempts = Math.max(0, SPEECH_MAX_ATTEMPTS - state.attempts);
  const canAdvance = state.passed || state.attempts >= SPEECH_MAX_ATTEMPTS;

  return (
    <section className="speech-practice" aria-labelledby="speech-practice-title">
      <img
        className="speech-practice-backdrop"
        src={assets.arena}
        alt=""
        width="1376"
        height="768"
        loading="lazy"
        decoding="async"
      />

      <header className="speech-practice-header">
        <div>
          <span>{text.kicker}</span>
          <h2 id="speech-practice-title">{text.introTitle}</h2>
        </div>
        <p><Icon paths={shieldHalvedIcon} />{text.maxAttempts}</p>
      </header>

      {state.phase === SPEECH_PHASE.INTRO && (
        <div className="speech-practice-intro">
          <figure>
            <img src={assets.mentor} alt={text.mentor} width="1024" height="1024" loading="lazy" decoding="async" />
            <figcaption>{text.mentor}</figcaption>
          </figure>
          <div className="speech-practice-intro-copy">
            <p>{text.introBody}</p>
            <aside>
              <strong><Icon paths={microphoneLinesIcon} />{text.privacy}</strong>
              <span>{text.privacyBody}</span>
            </aside>
            {!speechRecognitionAvailable && <p className="speech-practice-notice" role="status">{text.unsupported}</p>}
            <div className="speech-practice-actions">
              <button className="is-primary" type="button" onClick={startPractice} disabled={!speechRecognitionAvailable}>{text.begin}</button>
              <button type="button" onClick={startDemo}>{text.demo}</button>
            </div>
          </div>
        </div>
      )}

      {state.phase === SPEECH_PHASE.DEMO && (
        <div className="speech-demo" aria-live="polite">
          <div className="speech-demo-cast">
            <figure>
              <img src={assets.mentor} alt={text.mentor} width="1024" height="1024" loading="lazy" decoding="async" />
              <figcaption><span>{text.demoMentor}</span><strong>{challenges[0].prompt.hanzi}</strong><small>{challenges[0].prompt.pinyin}</small></figcaption>
            </figure>
            <i aria-hidden="true">→</i>
            <figure>
              <img src={assets.learner} alt={text.learner} width="1024" height="1024" loading="lazy" decoding="async" />
              <figcaption><span>{text.demoLearner}</span><strong>{challenges[0].target.hanzi}</strong><small>{challenges[0].target.pinyin}</small></figcaption>
            </figure>
          </div>
          <div className="speech-demo-copy" ref={statusRef} tabIndex="-1">
            <h3>{text.demoTitle}</h3>
            <p>{state.demoComplete ? text.demoDone : text.demoBody}</p>
            <div className="speech-practice-actions">
              {state.demoComplete && speechRecognitionAvailable && <button className="is-primary" type="button" onClick={startPractice}>{text.begin}</button>}
              <button type="button" onClick={() => { stopMedia(); dispatch({ type: "INTRO" }); }}>{text.back}</button>
            </div>
          </div>
        </div>
      )}

      {state.phase !== SPEECH_PHASE.INTRO
        && state.phase !== SPEECH_PHASE.DEMO
        && state.phase !== SPEECH_PHASE.COMPLETE
        && challenge && (
          <div className="speech-round">
            <div className="speech-round-progress" aria-label={`${state.roundIndex + 1} / ${state.challengeCount}`}>
              {challenges.map((item, index) => <span className={index <= state.roundIndex ? "is-active" : ""} key={item.id} />)}
            </div>

            <div className="speech-round-stage">
              <article>
                <img src={assets.mentor} alt={text.mentor} width="1024" height="1024" loading="lazy" decoding="async" />
                <div><span>{text.prompt}</span><strong>{challenge.prompt.hanzi}</strong><small>{challenge.prompt.pinyin}</small></div>
                <button type="button" onClick={() => speak(challenge.prompt.hanzi)} aria-label={text.replay}><Icon paths={volumeHighIcon} /></button>
              </article>
              <article className="is-learner">
                <img src={assets.learner} alt={text.learner} width="1024" height="1024" loading="lazy" decoding="async" />
                <div><span>{text.target}</span><strong>{challenge.target.hanzi}</strong><small>{challenge.target.pinyin}</small><p>{challenge.target.translation}</p></div>
                <button type="button" onClick={() => speak(challenge.target.hanzi)} aria-label={text.replay}><Icon paths={volumeHighIcon} /></button>
              </article>
            </div>

            <div className="speech-round-controls">
              {state.error && (
                <>
                  <p className="speech-practice-notice" role="alert">
                    {state.error === "unsupported" ? text.unsupported : text[state.error]}
                  </p>
                  {!speechRecognitionAvailable && <button type="button" onClick={() => dispatch({ type: "INTRO" })}>{text.back}</button>}
                </>
              )}
              {state.phase === SPEECH_PHASE.READY && (
                <button
                  className="speech-mic-action"
                  type="button"
                  onClick={startListening}
                  disabled={!speechRecognitionAvailable}
                >
                  <Icon paths={microphoneIcon} />
                  <span>{text.listen}<small>{state.attempts + 1} / {SPEECH_MAX_ATTEMPTS} {text.attempt}</small></span>
                </button>
              )}
              {state.phase === SPEECH_PHASE.LISTENING && (
                <div className="speech-listening" role="status">
                  <Icon paths={waveSquareIcon} />
                  <strong>{text.listening}</strong>
                </div>
              )}
              {state.phase === SPEECH_PHASE.FEEDBACK && (
                <div className={`speech-feedback ${state.passed ? "is-pass" : "is-retry"}`} ref={statusRef} tabIndex="-1" aria-live="polite">
                  <div className="speech-score">
                    <span>{text.score}</span>
                    <strong>{state.score}</strong>
                    <small>/ 100</small>
                  </div>
                  <div>
                    <strong>{state.passed ? text.pass(state.score) : text.retry(state.score, remainingAttempts)}</strong>
                    <p>{text.heard}: <b lang="zh-CN">{state.transcript}</b></p>
                  </div>
                  {canAdvance
                    ? <button className="is-primary" type="button" onClick={() => dispatch({ type: "NEXT" })}>{state.roundIndex + 1 >= state.challengeCount ? text.completeTitle : text.next}</button>
                    : <button className="is-primary" type="button" onClick={() => dispatch({ type: "RETRY" })}>{text.listen}</button>}
                </div>
              )}
            </div>
          </div>
        )}

      {state.phase === SPEECH_PHASE.COMPLETE && (
        <div className="speech-complete" ref={statusRef} tabIndex="-1" aria-live="polite">
          <span aria-hidden="true">声</span>
          <h3>{text.completeTitle}</h3>
          <p>{text.completeBody}</p>
          <button className="is-primary" type="button" onClick={startPractice}>{text.restart}</button>
        </div>
      )}

      <footer className="speech-practice-privacy">
        <Icon paths={eyeSlashIcon} />
        <span><strong>{text.privacy}</strong>{text.privacyBody}</span>
        {state.phase !== SPEECH_PHASE.DEMO && <small>{SPEECH_PASS_SCORE} / 100</small>}
      </footer>
    </section>
  );
}
