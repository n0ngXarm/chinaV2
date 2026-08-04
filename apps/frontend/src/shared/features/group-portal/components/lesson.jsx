import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";

import Icon from "../../../components/ui/Icon.jsx";
import {
  circleExclamationIcon,
  paperPlaneIcon,
  rotateLeftIcon,
  shieldHalvedIcon,
  volumeHighIcon,
  volumeUpIcon,
} from "../../../components/ui/iconPaths.js";
import { surfaceAssetPath } from "../../../lib/surface-url.js";
import {
  GROUP_TEXT,
  LESSON_COVER_META,
} from "../data/group-content.js";
import { request } from "../group.api.js";
import { contentCount, localizedLesson } from "../group.utils.js";

import { Hsk2Lesson6Game } from "../../../../surfaces/group-2-8103/games/Hsk2Lesson6Game.jsx";
import "../../../../surfaces/group-2-8103/games/group2-games.css";

const SpeechBattle = lazy(() => import("./SpeechBattle.jsx").then((module) => ({
  default: module.SpeechBattle,
})));

export function LessonList({ level, lessons, onBack, onSelect, language }) {
  const text = GROUP_TEXT[language];
  const lessonSubtitle = (lesson) => ({
    th: lesson.title_th || text.translationPending,
    zh: LESSON_COVER_META[lesson.id]?.pinyin || text.translationPending,
    en: text.educationalUnavailable,
  })[language];
  return (
    <main className="group-main group-inner-main">
      <button className="group-back" type="button" onClick={onBack}>← {text.backOverview}</button>
      <section className="lesson-list-panel">
        <div className="lesson-list-intro"><p>{text.textbook}</p><h1>{level}</h1><span>{text.ownedLessons(lessons.length)}</span></div>
        <div className="lesson-list">
          {lessons.map((lesson) => {
            const ready = contentCount(lesson) > 0;
            return (
              <button type="button" key={lesson.id} onClick={() => onSelect(lesson)} className={ready ? "is-ready" : "is-pending"}>
                <span className="lesson-number">{String(lesson.lesson_number).padStart(2, "0")}</span>
                <span className="lesson-name"><strong>{lesson.title_zh || text.lessonFallback(lesson.lesson_number)}</strong><small>{lessonSubtitle(lesson)}</small></span>
                <span className="lesson-tags">
                  {ready ? <b>{text.ready}</b> : <em>{text.pending}</em>}
                </span>
                <span className="lesson-open" aria-hidden="true">→</span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export function Quiz({ lesson, language }) {
  const text = GROUP_TEXT[language];
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const questions = lesson.quiz || [];

  const submit = async () => {
    if (Object.keys(answers).length !== questions.length) {
      setError(text.quizRequired);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const data = await request("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId: lesson.id,
          answers: questions.map((question) => ({ questionId: question.id, optionId: answers[question.id] })),
        }),
      });
      setResult(data);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!questions.length) return <div className="empty-content"><span>问</span><h3>{text.quizPreparing}</h3><p>{text.quizMissing}</p></div>;

  if (result) {
    const percent = Math.round((result.score / result.total) * 100);
    const passed = percent >= 70;
    return (
      <div className="quiz-result">
        <span>{passed ? "✓" : "再"}</span>
        <h3>{passed ? text.quizPassed : text.quizReview}</h3>
        <p>{text.quizScore(result.score, result.total)} · {text.quizAccuracy(percent)}</p>
        <button type="button" onClick={() => { setResult(null); setAnswers({}); }}>
          <Icon paths={rotateLeftIcon} /> {text.tryAgain}
        </button>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  return (
    <div className="quiz-list">
      <div className="flex items-center gap-3 mb-4 text-xs text-muted">
        <span className="flex-1 h-1 rounded-full bg-white/[0.08] overflow-hidden">
          <span className="block h-full rounded-full bg-[var(--group-accent)] transition-all" style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
        </span>
        <span className="font-bold whitespace-nowrap">{answeredCount}/{questions.length}</span>
      </div>
      {questions.map((question, index) => (
        <fieldset key={question.id}>
          <legend><span>{index + 1}</span>{question.question}</legend>
          <div className="quiz-options">
            {question.options.map((option) => (
              <label key={option.id} className={Number(answers[question.id]) === Number(option.id) ? "selected" : ""}>
                <input type="radio" name={`question-${question.id}`} value={option.id} checked={Number(answers[question.id]) === Number(option.id)} onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))} />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {error && <p className="group-error" role="alert"><Icon paths={circleExclamationIcon} /> {error}</p>}
      <button className="quiz-submit" type="button" disabled={submitting} onClick={submit}>
        {submitting ? <><span className="group-spinner" /> {text.checking}</> : <>{text.submit} <Icon paths={paperPlaneIcon} /></>}
      </button>
    </div>
  );
}

export function EmptyContent({ title, language }) {
  const text = GROUP_TEXT[language];
  return <div className="empty-content"><span>待</span><h3>{text.preparing(title)}</h3><p>{text.emptyDescription}</p></div>;
}

export function LessonCover({ lesson, groupId, hasAny, onOpen, language }) {
  const text = GROUP_TEXT[language];
  const cover = LESSON_COVER_META[lesson.id] || {
    pinyin: text.practicalLesson,
    featuredWord: lesson.title_zh?.slice(0, 1) || "学",
    featuredPinyin: "HUAYUN CHINESE",
    subtitleZh: text.practicalLesson,
    topics: {
      th: [text.vocabulary, text.grammar, text.dialogue],
      zh: [text.vocabulary, text.grammar, text.dialogue],
      en: [text.vocabulary, text.grammar, text.dialogue],
    },
  };
  const localizedSubtitle = {
    th: lesson.title_th || text.titleTranslationPending,
    zh: cover.subtitleZh || text.practicalLesson,
    en: text.educationalUnavailable,
  }[language];
  const lessonNumber = String(lesson.lesson_number).padStart(2, "0");
  const stats = [
    [lesson.vocabulary.length, text.vocabulary, "字"],
    [lesson.grammar.length, text.grammar, "法"],
    [lesson.dialogues.length, text.dialogue, "话"],
    [lesson.quiz.length, text.questions, "问"],
  ];

  return (
    <article className="lesson-cover" aria-labelledby="lesson-cover-title">
      <div className="lesson-cover-spine" aria-hidden="true"><span>华韵</span><b>{lesson.book_id}</b></div>
      <div className="lesson-cover-body">
        <div className="lesson-cover-topline">
          <span>{lesson.book_id} · NEW HSK COURSE</span>
          <span>GROUP {String(groupId).padStart(2, "0")}</span>
        </div>

        <div className="lesson-cover-layout">
          <div className="lesson-cover-copy">
            <span className="lesson-cover-kicker">LESSON {lessonNumber}</span>
            <p className="lesson-cover-featured"><b>{cover.featuredWord}</b><small>{cover.featuredPinyin}</small></p>
            <h1 id="lesson-cover-title">{lesson.title_zh || text.lessonFallback(lesson.lesson_number)}</h1>
            <p className="lesson-cover-pinyin">{cover.pinyin}</p>
            <p className="lesson-cover-thai">{localizedSubtitle}</p>
            <div className="lesson-cover-topics" aria-label={text.topicAria}>
              {(cover.topics?.[language] || text.defaultTopics).map((topic) => <span key={topic}>{topic}</span>)}
            </div>
          </div>

          <div className="lesson-cover-art" aria-hidden="true">
            <span className="lesson-cover-watermark">{lessonNumber}</span>
            {Number(groupId) === 3 ? (
              // ปกกลุ่ม 3: ธีมตลาดสด / ช้อปปิ้ง เดิม
              <>
                <div className="market-halo" />
                <div className="apple apple-one"><i /></div>
                <div className="apple apple-two"><i /></div>
                <div className="apple apple-three"><i /></div>
                <div className="market-basket" />
                <div className="market-price"><small>新鲜苹果</small><strong>¥ 3</strong><span>/ 斤</span></div>
              </>
            ) : (
              // ปกมาตรฐานสำหรับกลุ่มอื่น ๆ
              <div className="generic-cover-visual absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700">
                <span className="text-6xl font-extrabold opacity-10">{lessonNumber}</span>
                <span className="text-4xl text-amber-500 font-bold">{cover.featuredWord}</span>
              </div>
            )}
          </div>
        </div>

        <div className="lesson-cover-footer">
          <div className="lesson-cover-stats" aria-label={text.contentCountAria}>
            {stats.map(([value, label, glyph]) => (
              <span key={label}><i>{glyph}</i><b>{value}</b><small>{label}</small></span>
            ))}
          </div>
          <button type="button" onClick={onOpen} disabled={!hasAny}>
            <span>{hasAny ? text.openLesson : text.preparingContent}</span>
            {hasAny && <i aria-hidden="true">→</i>}
          </button>
        </div>
      </div>
    </article>
  );
}

function getGenderForSpeaker(speaker) {
  const femaleNames = ["王一雪", "白佳月", "A", "wang", "female", "woman", "girl"];
  const maleNames = ["陈天中", "王一飞", "刘明", "杨同乐", "B", "liu", "male", "man", "boy"];
  if (femaleNames.includes(speaker)) return "female";
  if (maleNames.includes(speaker)) return "male";
  return "female";
}

function createBrowserUtterance(text, speaker) {
  if (typeof window === "undefined" || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") return null;

  const gender = getGenderForSpeaker(speaker);
  const voices = window.speechSynthesis.getVoices();
  const chineseVoices = voices.filter((v) => /^zh[-_]/i.test(v.lang));

  const femaleHints = ["xiaoxiao", "ting-ting", "mei-jia", "xiaoyi", "huihui", "chen", "hsuan", "female", "woman"];
  const maleHints = ["yunxi", "yunyang", "yunjhe", "wanlung", "kangkang", "male", "man"];

  let selectedVoice = null;
  if (gender === "female") {
    selectedVoice = chineseVoices.find((v) => 
      femaleHints.some((hint) => v.name.toLowerCase().includes(hint))
    ) || chineseVoices.find((v) => !maleHints.some((hint) => v.name.toLowerCase().includes(hint)));
  } else {
    selectedVoice = chineseVoices.find((v) => 
      maleHints.some((hint) => v.name.toLowerCase().includes(hint))
    ) || chineseVoices.find((v) => !femaleHints.some((hint) => v.name.toLowerCase().includes(hint)));
  }
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.voice = selectedVoice || chineseVoices[0] || null;
  utterance.rate = 0.8;
  return { synthesis: window.speechSynthesis, utterance };
}

function releaseAudio(audio) {
  audio.onplay = null;
  audio.onended = null;
  audio.onerror = null;
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
}

export function LessonDetail({ summary, groupId, onBack, language }) {
  const text = GROUP_TEXT[language];
  const [lesson, setLesson] = useState(null);
  const [tab, setTab] = useState("vocabulary");
  const [showCover, setShowCover] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [playingIndex, setPlayingIndex] = useState(null);
  const activeAudioRef = useRef(null);
  const activeUtteranceRef = useRef(null);
  const playbackTokenRef = useRef(0);

  const displayLesson = useMemo(() => lesson ? localizedLesson(lesson, language) : null, [lesson, language]);

  const tabs = [
    ["vocabulary", text.vocabulary, "字"],
    ["grammar", text.grammar, "法"],
    ["dialogues", text.dialogue, "话"],
    ["quiz", text.quiz, "问"],
  ];
  if (Number(groupId) === 1) {
    tabs.push(["speechBattle", text.speechBattle, "声"]);
  }

  const stopAudio = useCallback((resetPlaying = true) => {
    playbackTokenRef.current += 1;

    const audio = activeAudioRef.current;
    activeAudioRef.current = null;
    if (audio) releaseAudio(audio);

    const utterance = activeUtteranceRef.current;
    activeUtteranceRef.current = null;
    if (utterance) {
      utterance.onend = null;
      utterance.onerror = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (resetPlaying) setPlayingIndex(null);
  }, []);

  const playLine = (line, index) => {
    stopAudio();

    const playbackToken = playbackTokenRef.current;
    const audioSrc = surfaceAssetPath(
      groupId,
      `/assets/group${groupId}/voices/${displayLesson.id}-${String(index + 1).padStart(2, "0")}.mp3`,
    );
    const audio = new Audio(audioSrc);
    activeAudioRef.current = audio;

    const finishSpeech = () => {
      if (playbackToken !== playbackTokenRef.current) return;
      const utterance = activeUtteranceRef.current;
      if (utterance) {
        utterance.onend = null;
        utterance.onerror = null;
      }
      activeUtteranceRef.current = null;
      setPlayingIndex(null);
    };

    let fallbackStarted = false;
    const triggerFallback = () => {
      if (fallbackStarted || playbackToken !== playbackTokenRef.current || activeAudioRef.current !== audio) return;
      fallbackStarted = true;
      releaseAudio(audio);
      activeAudioRef.current = null;
      setPlayingIndex(index);

      const browserVoice = createBrowserUtterance(line.hanzi, line.speaker);
      if (!browserVoice) {
        setPlayingIndex(null);
        return;
      }

      const { synthesis, utterance } = browserVoice;
      utterance.onend = finishSpeech;
      utterance.onerror = finishSpeech;
      activeUtteranceRef.current = utterance;
      try {
        synthesis.speak(utterance);
      } catch {
        finishSpeech();
      }
    };

    audio.preload = "metadata";
    audio.onplay = () => {
      if (playbackToken === playbackTokenRef.current && activeAudioRef.current === audio) setPlayingIndex(index);
    };
    audio.onended = () => {
      if (playbackToken !== playbackTokenRef.current || activeAudioRef.current !== audio) return;
      audio.onplay = null;
      audio.onended = null;
      audio.onerror = null;
      activeAudioRef.current = null;
      setPlayingIndex(null);
    };
    audio.onerror = triggerFallback;

    try {
      audio.play()?.catch(triggerFallback);
    } catch {
      triggerFallback();
    }
  };

  useEffect(() => {
    setLoading(true);
    setLoadError("");
    setShowCover(true);
    setTab("vocabulary");
    request(`/api/lessons/${encodeURIComponent(summary.id)}`)
      .then(setLesson)
      .catch((fetchError) => setLoadError(fetchError.message))
      .finally(() => setLoading(false));
  }, [summary.id]);

  useEffect(() => {
    stopAudio();
  }, [tab, summary.id, showCover, stopAudio]);

  useEffect(() => () => stopAudio(false), [stopAudio]);

  const gameWords = useMemo(() => {
    if (!displayLesson?.vocabulary) return [];
    return displayLesson.vocabulary.map((v) => ({
      hanzi: v?.hanzi || "",
      pinyin: v?.pinyin || "",
      thai: v?.meaning || v?.thai || "ไม่มีคำแปล",
      example: v?.example || "ไม่มีประโยคตัวอย่าง",
    }));
  }, [displayLesson?.vocabulary]);

  if (loading) return <main className="group-main group-state" aria-live="polite"><span className="group-spinner" />{text.loadingLesson}</main>;
  if (loadError || !displayLesson) return <main className="group-main group-state is-error"><b>{text.lessonLoadFailed}</b><span>{loadError}</span><button type="button" onClick={onBack}>{text.back}</button></main>;

  const hasAny = displayLesson.vocabulary.length || displayLesson.grammar.length || displayLesson.dialogues.length || displayLesson.quiz.length;
  const localizedLessonSubtitle = {
    th: displayLesson.title_th || text.titleTranslationPending,
    zh: LESSON_COVER_META[displayLesson.id]?.subtitleZh || text.practicalLesson,
    en: text.educationalUnavailable,
  }[language];

  return (
    <main className="group-main group-inner-main">
      <button className="group-back" type="button" onClick={onBack}>← {text.backLessons}</button>
      {showCover ? (
        <LessonCover lesson={displayLesson} groupId={groupId} hasAny={hasAny} onOpen={() => setShowCover(false)} language={language} />
      ) : (
        Number(groupId) === 2 && displayLesson?.id === "hsk2-l6" ? (
          <Hsk2Lesson6Game
            words={gameWords}
            onExit={onBack}
          />
        ) : (
          <article className="lesson-detail">
            <header className="lesson-detail-header">
              <span>{displayLesson.book_id} · LESSON {displayLesson.lesson_number}</span>
              <h1>{displayLesson.title_zh || text.lessonFallback(displayLesson.lesson_number)}</h1>
              <p>{localizedLessonSubtitle}</p>
              {hasAny && <p className="lesson-private-note"><Icon paths={shieldHalvedIcon} /> {text.privacy}</p>}
              <button className="lesson-cover-return" type="button" onClick={() => setShowCover(true)}><span aria-hidden="true">←</span> {text.cover}</button>
            </header>
            {!hasAny ? <EmptyContent title={text.lessonContent} language={language} /> : (
              <>
                <nav className="lesson-tabs" aria-label={text.lessonSections}>
                  {tabs.map(([id, label, glyph]) => <button type="button" key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}><span>{glyph}</span>{label}</button>)}
                </nav>
                <section className="lesson-content">
                  {tab === "vocabulary" && (displayLesson.vocabulary.length ? <div className="vocab-table">{displayLesson.vocabulary.map((item) => <article key={item.id}><span>{item.hanzi}</span><div><strong>{item.pinyin}</strong><p>{item.meaning}</p><small>{item.example}</small></div></article>)}</div> : <EmptyContent title={text.vocabulary} language={language} />)}
                  {tab === "grammar" && (displayLesson.grammar.length ? <div className="grammar-list">{displayLesson.grammar.map((item, index) => <article key={item.id}><span>{index + 1}</span><div><h3>{item.pattern}</h3><p>{item.explanation}</p><small>{item.example}</small></div></article>)}</div> : <EmptyContent title={text.grammar} language={language} />)}
                  {tab === "dialogues" && (displayLesson.dialogues.length ? (
                    <div className="dialogue-list">
                      {displayLesson.dialogues.map((line, index) => (
                        <article key={line.id} className={playingIndex === index ? "is-playing" : ""}>
                          <span>{line.speaker}</span>
                          <div>
                            <strong>{line.hanzi}</strong>
                            <em>{line.pinyin}</em>
                            {line.translation && <p>{line.translation}</p>}
                          </div>
                          <button
                            type="button"
                            className="dialogue-play-btn"
                            onClick={() => playLine(line, index)}
                            aria-label={text.playDialogue}
                          >
                            <Icon paths={playingIndex === index ? volumeHighIcon : volumeUpIcon} className={playingIndex === index ? "animate-pulse" : ""} />
                          </button>
                        </article>
                      ))}
                    </div>
                  ) : <EmptyContent title={text.dialogue} language={language} />)}
                  {tab === "quiz" && <Quiz lesson={displayLesson} language={language} />}
                  {tab === "speechBattle" && (
                    <Suspense fallback={<div className="empty-content" role="status"><span>声</span><h3>{text.loadingSpeechBattle}</h3></div>}>
                      <SpeechBattle lesson={displayLesson} language={language} />
                    </Suspense>
                  )}
                </section>
              </>
            )}
          </article>
        )
      )}
    </main>
  );
}
