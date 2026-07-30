import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Icon from "../../../shared/components/ui/Icon.jsx";
import { shieldHalvedIcon, volumeHighIcon, volumeUpIcon } from "../../../shared/components/ui/iconPaths.js";
import { surfaceAssetPath } from "../../../shared/lib/surface-url.js";
import { GROUP_TEXT, LESSON_COVER_META } from "../../../shared/features/group-portal/data/group-content.js";
import { request } from "../../../shared/features/group-portal/group.api.js";
import { localizedLesson } from "../../../shared/features/group-portal/group.utils.js";
import { Quiz, EmptyContent } from "../../../shared/features/group-portal/components/lesson.jsx";
import { VocabFlipCards } from "./VocabFlipCards.jsx";
import { PinyinTonesGuide } from "./PinyinTonesGuide.jsx";

const SpeechBattle = lazy(() =>
  import("../../../shared/features/group-portal/components/SpeechBattle.jsx").then((module) => ({
    default: module.SpeechBattle,
  }))
);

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

export function Group1LessonCover({ lesson, groupId, hasAny, onOpen, language }) {
  const text = GROUP_TEXT[language];
  const cover = LESSON_COVER_META[lesson.id] || {
    pinyin: text.practicalLesson,
    featuredWord: lesson.title_zh?.slice(0, 1) || "学",
    featuredPinyin: "HUAYUN CHINESE",
    subtitleZh: text.practicalLesson,
  };
  const localizedSubtitle = {
    th: lesson.title_th || text.titleTranslationPending,
    zh: cover.subtitleZh || text.practicalLesson,
    en: text.educationalUnavailable,
  }[language];
  const lessonNumber = String(lesson.lesson_number).padStart(2, "0");

  return (
    <article className="group-1-custom-cover max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-[#fffdf9] border-2 border-[#d85b47]/20 flex flex-col md:flex-row relative">
      <div className="md:w-1/3 bg-[#d85b47] p-8 flex flex-col justify-between text-[#fffdf9] relative overflow-hidden">
        <div className="absolute -top-20 -right-20 text-[200px] font-black opacity-10 leading-none">
          {lessonNumber}
        </div>
        <div className="z-10">
          <span className="inline-block px-3 py-1 bg-[#fffdf9]/20 rounded-full text-xs font-bold tracking-widest mb-4">
            {lesson.book_id}
          </span>
          <h2 className="text-4xl font-serif font-bold mb-2">Lesson {lessonNumber}</h2>
          <p className="text-lg opacity-90">{cover.pinyin}</p>
        </div>
        <div className="z-10 mt-12 md:mt-0">
          <div className="text-[80px] font-serif leading-none mb-4">{cover.featuredWord}</div>
          <p className="text-sm font-medium tracking-wide opacity-80 uppercase">{cover.featuredPinyin}</p>
        </div>
      </div>
      <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-between bg-[#fffdf9]">
        <div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#2b241c] mb-4">
            {lesson.title_zh || text.lessonFallback(lesson.lesson_number)}
          </h1>
          <p className="text-xl text-[#d85b47] font-medium mb-8">{localizedSubtitle}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-[#fcfaf5] p-4 rounded-xl border border-[#e7dfd0]">
              <span className="text-3xl font-bold text-[#2b241c] block mb-1">{lesson.vocabulary?.length || 0}</span>
              <span className="text-xs text-[#7c7264] uppercase tracking-wider">{text.vocabulary}</span>
            </div>
            <div className="bg-[#fcfaf5] p-4 rounded-xl border border-[#e7dfd0]">
              <span className="text-3xl font-bold text-[#2b241c] block mb-1">{lesson.grammar?.length || 0}</span>
              <span className="text-xs text-[#7c7264] uppercase tracking-wider">{text.grammar}</span>
            </div>
            <div className="bg-[#fcfaf5] p-4 rounded-xl border border-[#e7dfd0]">
              <span className="text-3xl font-bold text-[#2b241c] block mb-1">{lesson.dialogues?.length || 0}</span>
              <span className="text-xs text-[#7c7264] uppercase tracking-wider">{text.dialogue}</span>
            </div>
            <div className="bg-[#fcfaf5] p-4 rounded-xl border border-[#e7dfd0]">
              <span className="text-3xl font-bold text-[#2b241c] block mb-1">{lesson.quiz?.length || 0}</span>
              <span className="text-xs text-[#7c7264] uppercase tracking-wider">{text.questions}</span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpen}
          disabled={!hasAny}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
            hasAny 
              ? "bg-[#d85b47] text-white hover:bg-[#c24e3c] shadow-md hover:shadow-lg" 
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
        >
          {hasAny ? text.openLesson : text.preparingContent}
        </button>
      </div>
    </article>
  );
}

export function Group1LessonDetail({ summary, groupId, onBack, language }) {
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

  const tabs = [
    ["vocabulary", text.vocabulary, "字"],
    ["pinyin", "Pinyin/Tones", "拼"],
    ["grammar", text.grammar, "法"],
    ["dialogues", text.dialogue, "话"],
    ["speechBattle", text.speechBattle, "声"],
    ["quiz", text.quiz, "问"],
  ];

  const displayLesson = useMemo(() => lesson ? localizedLesson(lesson, language) : null, [lesson, language]);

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

  if (loading) return <main className="group-main group-state" aria-live="polite"><span className="group-spinner" />{text.loadingLesson}</main>;
  if (loadError || !displayLesson) return <main className="group-main group-state is-error"><b>{text.lessonLoadFailed}</b><span>{loadError}</span><button type="button" onClick={onBack}>{text.back}</button></main>;

  const hasAny = displayLesson.vocabulary.length || displayLesson.grammar.length || displayLesson.dialogues.length || displayLesson.quiz.length;
  const localizedLessonSubtitle = {
    th: displayLesson.title_th || text.titleTranslationPending,
    zh: LESSON_COVER_META[displayLesson.id]?.subtitleZh || text.practicalLesson,
    en: text.educationalUnavailable,
  }[language];
  return (
    <main className="group-main group-inner-main bg-[#fffdf9] min-h-screen pb-16">
      <div className="max-w-5xl mx-auto px-4 pt-6">
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f2ecdd] text-[#7c7264] hover:bg-[#e7dfd0] hover:text-[#2b241c] transition-colors font-medium text-sm mb-8" type="button" onClick={onBack}>
          ← {text.backLessons}
        </button>
        {showCover ? <Group1LessonCover lesson={displayLesson} groupId={groupId} hasAny={hasAny} onOpen={() => setShowCover(false)} language={language} /> : <article className="group-1-lesson-detail">
          <header className="mb-8 border-b-2 border-[#e7dfd0] pb-6">
            <span className="text-sm font-bold text-[#d85b47] tracking-wider uppercase mb-2 block">{displayLesson.book_id} · LESSON {displayLesson.lesson_number}</span>
            <h1 className="text-4xl font-serif font-bold text-[#2b241c] mb-2">{displayLesson.title_zh || text.lessonFallback(displayLesson.lesson_number)}</h1>
            <p className="text-xl text-[#7c7264]">{localizedLessonSubtitle}</p>
            <div className="flex items-center gap-4 mt-6">
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f2ecdd] text-[#7c7264] hover:bg-[#e7dfd0] hover:text-[#2b241c] transition-colors font-medium text-sm" type="button" onClick={() => setShowCover(true)}>
                <span aria-hidden="true">←</span> {text.cover}
              </button>
              {hasAny && <p className="text-sm text-[#7c7264] flex items-center gap-1"><Icon paths={shieldHalvedIcon} /> {text.privacy}</p>}
            </div>
          </header>
          {!hasAny ? <EmptyContent title={text.lessonContent} language={language} /> : (
            <>
              <nav className="flex flex-wrap gap-2 mb-8 border-b border-[#e7dfd0] pb-4" aria-label={text.lessonSections}>
                {tabs.map(([id, label, glyph]) => (
                  <button 
                    type="button" 
                    key={id} 
                    className={`px-4 py-2 rounded-t-lg font-medium transition-colors border-b-4 ${
                      tab === id 
                        ? "text-[#d85b47] border-[#d85b47] bg-[#fcfaf5]" 
                        : "text-[#7c7264] border-transparent hover:text-[#2b241c] hover:bg-[#f2ecdd]/50"
                    }`}
                    onClick={() => setTab(id)}
                  >
                    <span className="mr-2 opacity-50">{glyph}</span>{label}
                  </button>
                ))}
              </nav>
              <section className="bg-transparent">
                {tab === "vocabulary" && (displayLesson.vocabulary.length ? <VocabFlipCards vocabulary={displayLesson.vocabulary} /> : <EmptyContent title={text.vocabulary} language={language} />)}
                {tab === "pinyin" && <PinyinTonesGuide />}
                {tab === "grammar" && (displayLesson.grammar.length ? (
                  <div className="space-y-6 max-w-4xl">
                    {displayLesson.grammar.map((item, index) => (
                      <article key={item.id} className="bg-[#fffdf9] p-6 rounded-xl border border-[#e7dfd0] shadow-sm flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f2ecdd] text-[#d85b47] font-bold flex items-center justify-center">{index + 1}</span>
                        <div>
                          <h3 className="text-xl font-bold text-[#2b241c] mb-2">{item.pattern}</h3>
                          <p className="text-[#7c7264] mb-3 leading-relaxed">{item.explanation}</p>
                          {item.example && <div className="bg-[#fcfaf5] p-4 rounded-lg border-l-4 border-[#d85b47] text-[#2b241c]"><small className="text-sm">{item.example}</small></div>}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : <EmptyContent title={text.grammar} language={language} />)}
                {tab === "dialogues" && (displayLesson.dialogues.length ? (
                  <div className="space-y-4 max-w-4xl mx-auto">
                    {displayLesson.dialogues.map((line, index) => (
                      <article key={line.id} className={`p-4 rounded-xl border flex items-start gap-4 transition-all ${playingIndex === index ? "border-[#d85b47] bg-[#fffdf9] shadow-md ring-2 ring-[#d85b47]/20" : "border-[#e7dfd0] bg-[#fcfaf5] hover:border-[#d85b47]/50"}`}>
                        <div className="w-12 h-12 rounded-full bg-[#f2ecdd] border-2 border-[#e7dfd0] flex items-center justify-center text-[#d85b47] font-bold text-lg flex-shrink-0">
                          {line.speaker.charAt(0)}
                        </div>
                        <div className="flex-grow">
                          <div className="text-2xl font-serif text-[#2b241c] mb-1">{line.hanzi}</div>
                          <div className="text-[#d85b47] font-medium mb-1">{line.pinyin}</div>
                          {line.translation && <p className="text-[#7c7264] text-sm">{line.translation}</p>}
                        </div>
                        <button
                          type="button"
                          className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors ${playingIndex === index ? "bg-[#d85b47] text-white" : "bg-[#f2ecdd] text-[#d85b47] hover:bg-[#e7dfd0]"}`}
                          onClick={() => playLine(line, index)}
                          aria-label={text.playDialogue}
                        >
                          <Icon paths={playingIndex === index ? volumeHighIcon : volumeUpIcon} className={playingIndex === index ? "animate-pulse" : ""} />
                        </button>
                      </article>
                    ))}
                  </div>
                ) : <EmptyContent title={text.dialogue} language={language} />)}
                {tab === "quiz" && <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-sm border border-[#e7dfd0]"><Quiz lesson={displayLesson} language={language} /></div>}
                {tab === "speechBattle" && (
                  <Suspense fallback={<div className="empty-content" role="status"><span>声</span><h3>{text.loadingSpeechBattle}</h3></div>}>
                    <div className="max-w-4xl mx-auto"><SpeechBattle lesson={displayLesson} language={language} /></div>
                  </Suspense>
                )}
              </section>
            </>
          )}
        </article>}
      </div>
    </main>
  );
}
