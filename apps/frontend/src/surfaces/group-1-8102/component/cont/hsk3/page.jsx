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
import { SubjectL15 } from "./sub/l15.jsx";
import { SubjectL17 } from "./sub/l17.jsx";
import bgL15 from "../../ui/assets/hsk3_l15_bg.jpg";
import bgL17 from "../../ui/assets/hsk3_l17_bg.jpg";
import {
  bannerNanjingImg,
  bannerLibrary2Img,
} from "../../ui/assets/photos/index.js";


// Local photo assets for Scenarios & Cards
const LESSON_BG_MAP = {
  15: bannerNanjingImg,
  17: bannerLibrary2Img,
};

const LOCAL_FALLBACK_BG = {
  15: bgL15,
  17: bgL17,
};

export function Hsk3Page({ lessons, searchQuery, onSelectLesson, language }) {
  const getSubjectFromUrl = () => {
    try {
      const cleanPath = window.location.pathname.replace(/\/$/, "");
      const match = cleanPath.match(/\/hsk3\/l(\d+)/i);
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

  const handleSelectSubject = (num) => {
    setActiveSubjectId(num);
    try {
      const targetPath = num ? `/hsk3/l${num}/` : "/hsk3/";
      if (!window.location.pathname.includes(`/hsk3/l${num}`)) {
        window.history.pushState({}, "", targetPath);
      }
    } catch (_) {}
  };

  const handleBackFromSubject = () => {
    setActiveSubjectId(null);
    try {
      if (window.location.pathname !== "/hsk3/") {
        window.history.pushState({}, "", "/hsk3/");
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

  const defaultHsk3Lessons = [
    {
      id: "hsk3-l15",
      book_id: "HSK3",
      lesson_number: 15,
      title_zh: "我是半个南京人",
      title_pinyin: "Wǒ shì bàn gè Nánjīng rén",
      title_th: "ฉันเป็นคนหนานจิงครึ่งหนึ่ง",
      scenario_tag: "Nanjing & Housing Community",
      bg_image: LESSON_BG_MAP[15],
      vocabulary: [
        { word: "半个", pinyin: "bàn gè", th: "ครึ่งหนึ่ง" },
        { word: "南京", pinyin: "Nánjīng", th: "หนานจิง (ชื่อเมือง)" },
        { word: "生活", pinyin: "shēnghuó", th: "การใช้ชีวิต/ใช้ชีวิต" },
        { word: "附近", pinyin: "fùjìn", th: "แถวนี้/บริเวณใกล้เคียง" },
      ],
      dialogues: [
        { speaker_name: "A", text_zh: "你在南京住了多久？", text_pinyin: "Nǐ zài Nánjīng zhù le duō jiǔ?", translation_th: "คุณอาศัยอยู่ที่หนานจิงนานเท่าไหร่แล้ว?" },
        { speaker_name: "B", text_zh: "我住了十年，我是半个南京人。", text_pinyin: "Wǒ zhù le shí nián, wǒ shì bàn gè Nánjīng rén.", translation_th: "ฉันอยู่มาสิบปีแล้ว ฉันเป็นคนหนานจิงครึ่งหนึ่ง" },
      ],
    },
    {
      id: "hsk3-l17",
      book_id: "HSK3",
      lesson_number: 17,
      title_zh: "我要多向认真的人学习",
      title_pinyin: "Wǒ yào duō xiàng rènzhēn de rén xuéxí",
      title_th: "ฉันจะเรียนรู้จากคนที่ตั้งใจและละเอียดรอบคอบให้มากขึ้น",
      scenario_tag: "Diligent Study & Library",
      bg_image: LESSON_BG_MAP[17],
      vocabulary: [
        { word: "向", pinyin: "xiàng", th: "ไปยัง / กับ" },
        { word: "害怕", pinyin: "hàipà", th: "กลัว" },
        { word: "生气", pinyin: "shēngqì", th: "โกรธ" },
        { word: "聪明", pinyin: "cōngmíng", th: "ฉลาด" },
      ],
      dialogues: [
        { speaker_name: "A", text_zh: "你为什么生气？", text_pinyin: "Nǐ wèishénme shēngqì?", translation_th: "ทำไมคุณถึงโกรธ?" },
        { speaker_name: "B", text_zh: "我要多向认真的人学习。", text_pinyin: "Wǒ yào duō xiàng rènzhēn de rén xuéxí.", translation_th: "ฉันจะเรียนรู้จากคนที่ตั้งใจให้มากขึ้น" },
      ],
    },
  ];

  const displayLessons = (lessons && lessons.length > 0) ? lessons : defaultHsk3Lessons;

  const filteredLessons = displayLessons.filter((l) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      l.title_zh?.toLowerCase().includes(q) ||
      l.title_th?.toLowerCase().includes(q) ||
      l.title_pinyin?.toLowerCase().includes(q)
    );
  });

  if (activeSubjectId === 15) return <SubjectL15 onBack={handleBackFromSubject} />;
  if (activeSubjectId === 17) return <SubjectL17 onBack={handleBackFromSubject} />;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/40 bg-gradient-to-r from-slate-950 via-emerald-950/60 to-slate-900 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-300 border border-emerald-400/40">
              <BookOpen className="h-3.5 w-3.5" />
              HSK LEVEL 3 ({filteredLessons.length} บทเรียนหลัก)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
              การแนะนำตัวระดับทางการ & ประสบการณ์ใช้ชีวิต
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-3xl lg:max-w-4xl font-medium">
              ต่อยอดทักษะภาษาจีนระดับสูง การบรรยายภูมิหลัง ประสบการณ์ และการพูดแนะนำตัวในระดับ HSK 3
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-900/90 p-4 border border-emerald-500/30 text-center shadow-lg">
            <div>
              <div className="text-3xl font-black text-emerald-400">{filteredLessons.length}</div>
              <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">บทเรียนย่อย</div>
            </div>
          </div>
        </div>

        {/* Quick Helper Tip Banner */}
        <div className="mt-5 pt-4 border-t border-emerald-500/20 flex items-center gap-3 bg-emerald-950/40 rounded-2xl p-3.5 border border-emerald-500/30">
          <div className="text-xs text-slate-200">
            <span className="font-black text-emerald-300">คำแนะนำ:</span>{" "}
            คลิกเลือกเข้าสู่บทเรียน <b>Lesson 15 (我是半个南京人)</b> หรือ <b>Lesson 17 (我要多向认真的人学习)</b> เพื่อเรียนรู้คอร์สฉบับเต็มพร้อมมินิเกมและแบบทดสอบภาพ!
          </div>
        </div>
      </div>

      {/* Lesson Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {filteredLessons.map((lesson) => {
          const isExpanded = expandedDialogue === lesson.id;
          const vocabList = lesson.vocabulary || [];
          const dialogues = lesson.dialogues || [];
          const num = Number(lesson.lesson_number);
          const bgImg = lesson.bg_image || LESSON_BG_MAP[num] || LOCAL_FALLBACK_BG[num];

          return (
            <div
              key={lesson.id}
              className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-5 space-y-3 shadow-lg hover:border-emerald-400/60 transition-all duration-300 group flex flex-col justify-between"
            >
              {bgImg && (
                <>
                  <div
                    className="absolute inset-0 z-0 bg-cover bg-center opacity-25 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    style={{ backgroundImage: `url(${bgImg})` }}
                  />
                  <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-950/90 via-slate-950/95 to-slate-950 pointer-events-none" />
                </>
              )}

              <div className="relative z-10 space-y-3">
                {/* Top Meta */}
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-black text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                    Lesson {String(lesson.lesson_number).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-400/30 backdrop-blur-md flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    พร้อมเรียน
                  </span>
                </div>

                {/* Chinese & Thai Titles */}
                <div>
                  <h3 className="text-lg font-black text-slate-100 tracking-wide drop-shadow-sm">
                    {lesson.title_zh}
                  </h3>
                  <div className="text-xs font-bold text-amber-300">
                    {lesson.title_pinyin}
                  </div>
                  <p className="text-xs text-slate-200 font-medium mt-0.5">
                    {lesson.title_th}
                  </p>
                </div>

                {/* Vocab Showcase - Compact Accordion */}
                {vocabList.length > 0 && (
                  <div className="rounded-xl bg-slate-950/70 p-3 border border-emerald-500/30 text-xs">
                    <details className="group">
                      <summary className="flex items-center justify-between cursor-pointer list-none">
                        <span className="font-black text-xs text-slate-100">
                          คำศัพท์สำคัญ ({vocabList.length} คำ)
                        </span>
                        <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                          <span>ดูคำศัพท์</span>
                          <span className="transition-transform group-open:rotate-180">▼</span>
                        </div>
                      </summary>

                      <div className="mt-3 pt-3 border-t border-slate-800 space-y-2 animate-fade-in">
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                          <span>รายการคำศัพท์</span>
                          <span className="flex items-center gap-1 text-emerald-300 font-bold">
                            <Volume2 className="h-3 w-3" /> กดฟังเสียง
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {vocabList.map((v, i) => (
                            <div
                              key={i}
                              className="flex items-center justify-between rounded-lg bg-slate-900 p-2 border border-slate-800 hover:border-emerald-500/40 transition-all group/item"
                            >
                              <div className="min-w-0 pr-1">
                                <div className="font-bold text-xs text-slate-100 truncate">
                                  {v.word} <span className="text-[10px] text-amber-300">({v.pinyin})</span>
                                </div>
                                <div className="text-[10px] text-slate-400 truncate">
                                  {v.th}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speak(v.word);
                                }}
                                className="text-emerald-300 p-1.5 hover:bg-emerald-500/20 rounded-md transition-colors shrink-0 cursor-pointer border border-emerald-500/20"
                                title={`ฟังเสียง ${v.word}`}
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </details>
                  </div>
                )}

                {/* Dialogue Expander */}
                {dialogues.length > 0 && (
                  <div className="pt-1.5 border-t border-slate-800 text-xs">
                    <button
                      type="button"
                      onClick={() => setExpandedDialogue(isExpanded ? null : lesson.id)}
                      className="flex items-center justify-between w-full text-xs font-bold text-emerald-300 hover:text-emerald-200 transition-colors"
                    >
                      <span className="flex items-center gap-1">
                        <MessageSquare className="h-3.5 w-3.5 text-emerald-300" />
                        {isExpanded ? "ซ่อนบทสนทนา" : "ตัวอย่างบทสนทนา"}
                      </span>
                      <span>{isExpanded ? "▲" : "▼"}</span>
                    </button>

                    {isExpanded && (
                      <div className="mt-2 space-y-1.5 rounded-xl bg-slate-950/90 p-2.5 border border-emerald-500/30 text-xs animate-fade-in">
                        {dialogues.map((d, idx) => (
                          <div key={idx} className="space-y-0.5 border-b border-slate-800/80 pb-1.5 last:border-0 last:pb-0">
                            <div className="flex items-center gap-1 flex-wrap">
                              <span className="font-bold text-emerald-300">{d.speaker_name || "A"}:</span>
                              <span className="font-black text-slate-100">{d.text_zh}</span>
                              <span className="text-[10px] text-amber-300">({d.text_pinyin})</span>
                            </div>
                            <p className="text-[10px] text-slate-300 pl-3">
                              {d.translation_th}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Open Button */}
              <div className="relative z-10 pt-1 mt-auto">
                <button
                  type="button"
                  onClick={() => {
                    if ([15, 17].includes(num)) {
                      handleSelectSubject(num);
                    } else if (onSelectLesson) {
                      onSelectLesson(lesson);
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 px-3.5 py-2 text-xs font-black text-white shadow-lg hover:from-emerald-500 hover:to-cyan-500 hover:scale-[1.01] active:scale-95 transition-all"
                >
                  <span>เข้าสู่บทเรียนฉบับเต็ม</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
