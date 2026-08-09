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
import { SubjectL01 } from "./sub/l01.jsx";
import { SubjectL02 } from "./sub/l02.jsx";
import { SubjectL03 } from "./sub/l03.jsx";
import { SubjectL12 } from "./sub/l12.jsx";
import { SubjectL14 } from "./sub/l14.jsx";


import bgL1 from "../../ui/assets/hsk1_l1_bg.jpg";
import bgL2 from "../../ui/assets/hsk1_l2_bg.jpg";
import bgL3 from "../../ui/assets/hsk1_l3_bg.jpg";
import bgL12 from "../../ui/assets/hsk1_l12_bg.jpg";
import bgL14 from "../../ui/assets/hsk1_l14_bg.jpg";
import {
  coverL1WorkspaceImg,
  coverL2PortraitImg,
  coverL3NatureImg,
  coverL12SnowImg,
  coverL14CinemaImg,
} from "../../ui/assets/photos/index.js";


const LESSON_BG_MAP = {
  1: bgL1,
  2: bgL2,
  3: bgL3,
  12: bgL12,
  14: bgL14,
};

const LESSON_COVER_MAP = {
  1: coverL1WorkspaceImg,
  2: coverL2PortraitImg,
  3: coverL3NatureImg,
  12: coverL12SnowImg,
  14: coverL14CinemaImg,
};

export function Hsk1Page({ lessons, searchQuery, onSelectLesson, language }) {
  const getSubjectFromUrl = () => {
    try {
      const cleanPath = window.location.pathname.replace(/\/$/, "");
      const match = cleanPath.match(/\/hsk1\/(?:l|lesson-?)(\d+)/i);
      if (match) return Number(match[1]);
    } catch (_) {}
    return null;
  };

  const [expandedDialogue, setExpandedDialogue] = useState(null);
  const [activeSubjectId, setActiveSubjectId] = useState(getSubjectFromUrl);

  const speak = (text) => {
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "zh-CN";
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      }
    } catch (_) {}
  };

  const handleSelectSubject = (id) => {
    setActiveSubjectId(id);
    try {
      const targetPath = id ? `/hsk1/l${String(id).padStart(2, "0")}/` : "/hsk1/";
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
      const targetPath = "/hsk1/";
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

  const defaultHsk1Lessons = [
    {
      id: "hsk1-l1",
      book_id: "HSK1",
      lesson_number: 1,
      title_zh: "AI 小语，你好！",
      title_pinyin: "AI Xiǎoyǔ, nǐ hǎo!",
      title_th: "AI เสี่ยวหยู่ สวัสดี!",
      vocabulary: [
        { word: "你好", pinyin: "nǐ hǎo", th: "สวัสดี" },
        { word: "AI", pinyin: "AI", th: "ปัญญาประดิษฐ์" },
        { word: "小语", pinyin: "Xiǎoyǔ", th: "เสี่ยวหยู่ (ชื่อ)" },
      ],
      dialogues: [
        { speaker_name: "用户", text_zh: "你好！", text_pinyin: "Nǐ hǎo!", translation_th: "สวัสดี!" },
        { speaker_name: "AI 小语", text_zh: "你好！我是AI小语。", text_pinyin: "Nǐ hǎo! Wǒ shì AI Xiǎoyǔ.", translation_th: "สวัสดี! ฉันคือ AI เสี่ยวหยู่" },
      ],
    },
    {
      id: "hsk1-l2",
      book_id: "HSK1",
      lesson_number: 2,
      title_zh: "我叫李文",
      title_pinyin: "Wǒ jiào Lǐ Wén",
      title_th: "ฉันชื่อหลี่เหวิน",
      vocabulary: [
        { word: "叫", pinyin: "jiào", th: "ชื่อ/เรียกว่า" },
        { word: "什么", pinyin: "shénme", th: "อะไร" },
        { word: "名字", pinyin: "míngzi", th: "ชื่อ" },
      ],
      dialogues: [
        { speaker_name: "A", text_zh: "你叫什么名字？", text_pinyin: "Nǐ jiào shénme míngzi?", translation_th: "คุณชื่ออะไร?" },
        { speaker_name: "B", text_zh: "我叫李文。", text_pinyin: "Wǒ jiào Lǐ Wén.", translation_th: "ฉันชื่อหลี่เหวิน" },
      ],
    },
    {
      id: "hsk1-l3",
      book_id: "HSK1",
      lesson_number: 3,
      title_zh: "我是中国人",
      title_pinyin: "Wǒ shì Zhōngguórén",
      title_th: "ฉันเป็นคนจีน",
      vocabulary: [
        { word: "是", pinyin: "shì", th: "เป็น/คือ" },
        { word: "中国", pinyin: "Zhōngguó", th: "ประเทศจีน" },
        { word: "人", pinyin: "rén", th: "คน" },
      ],
      dialogues: [
        { speaker_name: "A", text_zh: "你是哪国人？", text_pinyin: "Nǐ shì nǎ guó rén?", translation_th: "คุณเป็นคนประเทศไหน?" },
        { speaker_name: "B", text_zh: "我是中国人。", text_pinyin: "Wǒ shì Zhōngguórén.", translation_th: "ฉันเป็นคนจีน" },
      ],
    },
    {
      id: "hsk1-l12",
      book_id: "HSK1",
      lesson_number: 12,
      title_zh: "昨天下雪了",
      title_pinyin: "Zuótiān xià xuě le",
      title_th: "เมื่อวานหิมะตก",
      vocabulary: [
        { word: "昨天", pinyin: "zuótiān", th: "เมื่อวาน" },
        { word: "下雪", pinyin: "xià xuě", th: "หิมะตก" },
        { word: "冷", pinyin: "lěng", th: "หนาว" },
      ],
      dialogues: [
        { speaker_name: "A", text_zh: "昨天天气怎么样？", text_pinyin: "Zuótiān tiānqì zěnmeyàng?", translation_th: "เมื่อวานอากาศเป็นอย่างไรบ้าง?" },
        { speaker_name: "B", text_zh: "昨天下雪了，很冷。", text_pinyin: "Zuótiān xià xuě le, hěn lěng.", translation_th: "เมื่อวานหิมะตก หนาวมาก" },
      ],
    },
    {
      id: "hsk1-l14",
      book_id: "HSK1",
      lesson_number: 14,
      title_zh: "我看了一个电影",
      title_pinyin: "Wǒ kàn le yí gè diànyǐng",
      title_th: "ฉันดูหนังมาเรื่องหนึ่ง",
      vocabulary: [
        { word: "看", pinyin: "kàn", th: "ดู/มอง" },
        { word: "电影", pinyin: "diànyǐng", th: "ภาพยนตร์/หนัง" },
        { word: "好听", pinyin: "hǎotīng", th: "เพราะ/น่าฟัง" },
      ],
      dialogues: [
        { speaker_name: "A", text_zh: "你昨天做什么了？", text_pinyin: "Nǐ zuótiān zuò shénme le?", translation_th: "เมื่อวานคุณทำอะไรมา?" },
        { speaker_name: "B", text_zh: "我看了一个电影。", text_pinyin: "Wǒ kàn le yí gè diànyǐng.", translation_th: "ฉันดูหนังมาเรื่องหนึ่ง" },
      ],
    },
  ];

  const displayLessons = defaultHsk1Lessons;

  const filteredLessons = displayLessons.filter((l) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      l.title_zh?.toLowerCase().includes(q) ||
      l.title_th?.toLowerCase().includes(q) ||
      l.title_pinyin?.toLowerCase().includes(q)
    );
  });

  if (activeSubjectId === 1) return <SubjectL01 onBack={handleBackFromSubject} />;
  if (activeSubjectId === 2) return <SubjectL02 onBack={handleBackFromSubject} />;
  if (activeSubjectId === 3) return <SubjectL03 onBack={handleBackFromSubject} />;
  if (activeSubjectId === 12) return <SubjectL12 onBack={handleBackFromSubject} />;
  if (activeSubjectId === 14) return <SubjectL14 onBack={handleBackFromSubject} />;


  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-red-500/20 bg-gradient-to-r from-red-600/15 via-amber-600/10 to-transparent p-6 sm:p-8 backdrop-blur-xl shadow-[var(--soft-shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-3 py-1 text-xs font-black text-red-700 dark:text-red-300 border border-red-500/30">
              <BookOpen className="h-3.5 w-3.5" />
              HSK LEVEL 1 (5 บทเรียน)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--fg)] tracking-tight">
              การทักทาย ประโยคพื้นฐาน & ตัวเลข
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)] font-medium leading-relaxed max-w-3xl lg:max-w-4xl">
              เรียนรู้รูปประโยคทักทาย การแนะนำตัว การสอบถามสภาพอากาศ และประโยคประจำวันง่ายๆ HSK 1
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-[var(--card)] p-4 border border-[var(--border)] text-center">
            <div>
              <div className="text-2xl font-black text-red-700 dark:text-red-400">{filteredLessons.length}</div>
              <div className="text-[10px] font-extrabold text-[var(--muted)]">บทเรียนย่อย</div>
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6 lg:gap-8">
        {filteredLessons.map((lesson) => {
          const vocabList = lesson.vocabulary || [];
          const dialogues = lesson.dialogues || [];
          const isExpanded = expandedDialogue === lesson.id;
          const bgImg = LESSON_BG_MAP[lesson.lesson_number] || LESSON_COVER_MAP[lesson.lesson_number];

          return (
            <div
              key={lesson.id}
              className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4 shadow-[var(--soft-shadow)] hover:border-red-500/50 transition-all duration-300 group"
            >
              {bgImg && (
                <>
                  <div
                    className="absolute inset-0 z-0 bg-cover bg-center opacity-20 dark:opacity-30 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    style={{ backgroundImage: `url(${bgImg})` }}
                  />
                  <div className="absolute inset-0 z-0 bg-gradient-to-b from-[var(--card)]/85 via-[var(--card)]/92 to-[var(--card)] pointer-events-none" />
                </>
              )}

              <div className="relative z-10 space-y-4">
                {/* Top Meta */}
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-black text-red-700 dark:text-red-300 border border-red-500/30">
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

                {/* Vocab Showcase - Collapsible Box like HSK2 */}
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
                      className="flex items-center justify-between w-full text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline cursor-pointer"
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
                              <span className="font-black text-red-700 dark:text-red-400">{d.speaker_name || "A"}:</span>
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
                      if ([1, 2, 3, 12, 14].includes(num)) {
                        handleSelectSubject(num);
                      } else if (onSelectLesson) {
                        onSelectLesson(lesson);
                      }
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-amber-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:scale-[1.02] transition-transform cursor-pointer"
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
