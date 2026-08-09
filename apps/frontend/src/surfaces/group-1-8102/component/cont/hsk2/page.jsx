import React, { useState } from "react";
import {
  BookOpen,
  Search,
  ArrowRight,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Volume2,
} from "../../ui/icon/index.jsx";
import { SubjectL13 } from "./sub/l13.jsx";
import bgL13 from "../../ui/assets/hsk2_l13_bg.jpg";

export function Hsk2Page({ lessons, searchQuery, onSelectLesson, language }) {
  const speak = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };
  const getSubjectFromUrl = () => {
    try {
      const cleanPath = window.location.pathname.replace(/\/$/, "");
      const match = cleanPath.match(/\/hsk2\/l(\d+)/i);
      if (match) return Number(match[1]);
    } catch (_) {}
    return null;
  };

  const [expandedDialogue, setExpandedDialogue] = useState(null);
  const [activeSubjectId, setActiveSubjectId] = useState(getSubjectFromUrl);

  const handleSelectSubject = (num) => {
    setActiveSubjectId(num);
    try {
      const targetPath = num ? `/hsk2/l${num}/` : "/hsk2/";
      const url = new URL(window.location.href);
      if (url.pathname !== targetPath) {
        url.pathname = targetPath;
        window.history.pushState({}, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  };

  const handleBackFromSubject = () => {
    setActiveSubjectId(null);
    try {
      const targetPath = "/hsk2/";
      const url = new URL(window.location.href);
      if (url.pathname !== targetPath) {
        url.pathname = targetPath;
        window.history.pushState({}, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  };

  React.useEffect(() => {
    const syncSubjectFromUrl = () => {
      setActiveSubjectId(getSubjectFromUrl());
    };
    window.addEventListener("popstate", syncSubjectFromUrl);
    return () => window.removeEventListener("popstate", syncSubjectFromUrl);
  }, []);

  const defaultHsk2Lessons = [
    {
      id: "hsk2-l13",
      book_id: "HSK2",
      lesson_number: 13,
      title_zh: "我们爱上中文课",
      title_pinyin: "Wǒmen ài shàng Zhōngwén kè",
      title_th: "พวกเราหลงรักวิชาภาษาจีน",
      vocabulary: [
        { word: "爱上", pinyin: "ài shàng", th: "หลงรัก/ชอบขึ้นมา" },
        { word: "中文课", pinyin: "Zhōngwén kè", th: "วิชาภาษาจีน" },
        { word: "意思", pinyin: "yìsi", th: "ความหมาย/ความน่าสนใจ" },
      ],
      dialogues: [
        { speaker_name: "A", text_zh: "你为什么喜欢学习中文？", text_pinyin: "Nǐ wèishénme xǐhuan xuéxí Zhōngwén?", translation_th: "ทำไมคุณถึงชอบเรียนภาษาจีน?" },
        { speaker_name: "B", text_zh: " because 我们爱上中文课！", text_pinyin: "Wǒmen ài shàng Zhōngwén kè!", translation_th: "เพราะพวกเราหลงรักวิชาภาษาจีน!" },
      ],
    },
  ];

  const displayLessons = lessons.length > 0 ? lessons : defaultHsk2Lessons;

  const filteredLessons = displayLessons.filter((l) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      l.title_zh?.toLowerCase().includes(q) ||
      l.title_th?.toLowerCase().includes(q) ||
      l.title_pinyin?.toLowerCase().includes(q)
    );
  });

  if (activeSubjectId === 13) return <SubjectL13 onBack={handleBackFromSubject} />;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-r from-amber-600/15 via-emerald-600/10 to-transparent p-6 sm:p-8 backdrop-blur-xl shadow-[var(--soft-shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-black text-amber-800 dark:text-amber-300 border border-amber-500/30">
              <BookOpen className="h-3.5 w-3.5" />
              HSK LEVEL 2 (1 บทเรียน)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--fg)] tracking-tight">
              บทสนทนาประจำวัน การเล่าเรื่อง & ความคิดเห็น
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)] font-medium leading-relaxed max-w-3xl lg:max-w-4xl">
              เรียนรู้การแสดงความคิดเห็น ความหลงใหลในภาษาจีน และประโยคขยายความในระดับ HSK 2
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-[var(--card)] p-4 border border-[var(--border)] text-center">
            <div>
              <div className="text-2xl font-black text-amber-700 dark:text-amber-400">{filteredLessons.length}</div>
              <div className="text-[10px] font-extrabold text-[var(--muted)]">บทเรียนย่อย</div>
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredLessons.map((lesson) => {
          const isExpanded = expandedDialogue === lesson.id;
          const vocabList = lesson.vocabulary || [];
          const dialogues = lesson.dialogues || [];

          return (
            <div
              key={lesson.id}
              className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4 shadow-[var(--soft-shadow)] hover:border-amber-500/50 transition-all duration-300 group"
            >
              <div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-20 dark:opacity-30 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                style={{ backgroundImage: `url(${bgL13})` }}
              />
              <div className="absolute inset-0 z-0 bg-gradient-to-b from-[var(--card)]/85 via-[var(--card)]/92 to-[var(--card)] pointer-events-none" />

              <div className="relative z-10 space-y-4">
              {/* Top Meta */}
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-black text-amber-800 dark:text-amber-300 border border-amber-500/30">
                  Lesson {String(lesson.lesson_number).padStart(2, "0")}
                </span>
                <span className="text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  พร้อมเรียน
                </span>
              </div>

              {/* Chinese & Thai Titles */}
              <div>
                <h3 className="text-xl font-black text-[var(--fg)] tracking-wide">
                  {lesson.title_zh}
                </h3>
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300 mt-0.5">
                  {lesson.title_pinyin}
                </div>
                <p className="text-xs text-[var(--muted)] mt-1 font-medium">
                  {lesson.title_th}
                </p>
              </div>

              {/* Vocab Showcase - Styled exactly like Warm-Up 2 Collapsible Box */}
              {vocabList.length > 0 && (
                <div className="rounded-2xl bg-[var(--control-bg)] p-4 border border-[var(--border)] shadow-sm">
                  <details className="group">
                    <summary className="flex items-center justify-between cursor-pointer list-none">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">
                          คำศัพท์ประจำบท (Vocabulary)
                        </span>
                        <h3 className="text-base font-black text-[var(--fg)] flex items-center gap-2">
                          คำศัพท์สำคัญในบท ({vocabList.length} คำ)
                        </h3>
                        <p className="text-xs text-[var(--muted)] font-medium">
                          (Key vocabulary items for this lesson / คำศัพท์พื้นฐานประจำบทเรียน)
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300 shrink-0 ml-2">
                        <span>คลิกย่อ/ขยายเนื้อหา</span>
                        <span className="transition-transform group-open:rotate-180">▼</span>
                      </div>
                    </summary>

                    <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-3 animate-fade-in">
                      <div className="flex items-center justify-between text-[10px] text-[var(--muted)] px-1 font-semibold">
                        <span className="font-bold text-amber-700 dark:text-amber-400">คำศัพท์ภาษาจีน & ความหมาย:</span>
                        <span className="flex items-center gap-1 text-amber-700 dark:text-amber-300 font-bold">
                          <Volume2 className="h-3 w-3 text-amber-500" /> กดเพื่อฟังเสียงออกเสียง
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        {vocabList.map((v, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between rounded-xl bg-[var(--card)] p-3 border border-[var(--border)] hover:border-amber-500/40 transition-all shadow-sm group/item"
                          >
                            <div className="space-y-0.5 min-w-0 pr-2">
                              <div className="font-black text-base text-[var(--fg)] group-hover/item:text-amber-600 dark:group-hover/item:text-amber-300 transition-colors">
                                {v.word} <span className="text-xs font-bold text-amber-700 dark:text-amber-400">({v.pinyin})</span>
                              </div>
                              <div className="text-xs text-[var(--muted)] truncate font-medium">
                                {v.th}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                speak(v.word);
                              }}
                              className="text-amber-800 dark:text-amber-300 p-2 hover:bg-amber-500/20 rounded-lg transition-colors shrink-0 cursor-pointer border border-amber-500/20"
                              title={`ฟังเสียง ${v.word}`}
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </details>
                </div>
              )}

              {/* Interactive Dialogue Expander */}
              {dialogues.length > 0 && (
                <div className="pt-2 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setExpandedDialogue(isExpanded ? null : lesson.id)}
                    className="flex items-center justify-between w-full text-xs font-bold text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
                  >
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5" />
                      {isExpanded ? "ซ่อนตัวอย่างบทสนทนา" : "ดูตัวอย่างบทสนทนาในบทนี้"}
                    </span>
                    <span>{isExpanded ? "▲" : "▼"}</span>
                  </button>

                  {isExpanded && (
                    <div className="mt-3 space-y-2 rounded-2xl bg-[var(--control-bg)] p-3 border border-[var(--border)] text-xs animate-fade-in shadow-inner">
                      {dialogues.map((d, idx) => (
                        <div key={idx} className="space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-black text-amber-700 dark:text-amber-400">{d.speaker_name || "A"}:</span>
                            <span className="font-black text-[var(--fg)]">{d.text_zh}</span>
                            <span className="text-[10px] text-stone-600 dark:text-stone-400 font-bold">({d.text_pinyin})</span>
                          </div>
                          <p className="text-[11px] text-[var(--muted)] pl-4 font-medium">
                            {d.translation_th}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

                {/* Action Open Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const num = Number(lesson.lesson_number);
                      if (num === 13) {
                        handleSelectSubject(13);
                      } else if (onSelectLesson) {
                        onSelectLesson(lesson);
                      }
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-600 px-4 py-3 text-xs font-black text-slate-950 shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                  >
                    <span>เข้าสู่บทเรียนฉบับเต็ม</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
