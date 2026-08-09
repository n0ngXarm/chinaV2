import React, { useState } from "react";
import {
  BookOpen,
  Search,
  ArrowRight,
  MessageSquare,
  Sparkles,
  CheckCircle2,
} from "../../ui/icon/index.jsx";
import { SubjectL15 } from "./sub/l15.jsx";
import { SubjectL17 } from "./sub/l17.jsx";
import bgL15 from "../../ui/assets/hsk3_l15_bg.jpg";
import bgL17 from "../../ui/assets/hsk3_l17_bg.jpg";

const LESSON_BG_MAP = {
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
      vocabulary: [
        { word: "半个", pinyin: "bàn gè", th: "ครึ่งหนึ่ง" },
        { word: "南京", pinyin: "Nánjīng", th: "หนานจิง (ชื่อเมือง)" },
        { word: "生活", pinyin: "shēnghuó", th: "การใช้ชีวิต/ใช้ชีวิต" },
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

  const displayLessons = defaultHsk3Lessons;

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
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-600/15 via-cyan-600/10 to-transparent p-6 sm:p-8 backdrop-blur-xl shadow-[var(--soft-shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-black text-emerald-500 border border-emerald-500/30">
              <BookOpen className="h-3.5 w-3.5" />
              HSK LEVEL 3 ({filteredLessons.length} บทเรียน)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--fg)] tracking-tight">
              การแนะนำตัวระดับทางการ & ประสบการณ์ใช้ชีวิต
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed max-w-3xl lg:max-w-4xl">
              ต่อยอดทักษะภาษาจีนระดับสูง การบรรยายภูมิหลัง ประสบการณ์ และการพูดแนะนำตัวในระดับ HSK 3
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-[var(--card)] p-4 border border-[var(--border)] text-center">
            <div>
              <div className="text-2xl font-black text-emerald-500">{filteredLessons.length}</div>
              <div className="text-[10px] font-bold text-[var(--muted)]">บทเรียนย่อย</div>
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
          const bgImg = LESSON_BG_MAP[lesson.lesson_number];

          return (
            <div
              key={lesson.id}
              className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4 shadow-[var(--soft-shadow)] hover:border-emerald-500/50 transition-all duration-300 group"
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
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-black text-emerald-500 border border-emerald-500/20 backdrop-blur-md">
                    Lesson {String(lesson.lesson_number).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 backdrop-blur-md flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    พร้อมเรียน
                  </span>
                </div>

                {/* Chinese & Thai Titles */}
                <div>
                  <h3 className="text-xl font-black text-[var(--fg)] tracking-wide">
                    {lesson.title_zh}
                  </h3>
                  <div className="text-xs font-semibold text-[var(--gold)] mt-0.5">
                    {lesson.title_pinyin}
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    {lesson.title_th}
                  </p>
                </div>

                {/* Vocab Pills Showcase */}
                {vocabList.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[10px] font-black uppercase text-[var(--muted)]">
                      คำศัพท์สำคัญในบท:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {vocabList.slice(0, 4).map((v, i) => (
                        <span
                          key={i}
                          className="rounded-lg bg-[var(--control-bg)]/80 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold border border-[var(--border)] text-[var(--fg)]"
                        >
                          <b className="text-[var(--gold)]">{v.word}</b> ({v.pinyin}) - {v.th}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interactive Dialogue Expander */}
                {dialogues.length > 0 && (
                  <div className="pt-2 border-t border-[var(--border)]">
                    <button
                      type="button"
                      onClick={() => setExpandedDialogue(isExpanded ? null : lesson.id)}
                      className="flex items-center justify-between w-full text-xs font-bold text-[var(--gold)] hover:underline"
                    >
                      <span className="flex items-center gap-1">
                        <MessageSquare className="h-3.5 w-3.5" />
                        {isExpanded ? "ซ่อนตัวอย่างบทสนทนา" : "ดูตัวอย่างบทสนทนาในบทนี้"}
                      </span>
                      <span>{isExpanded ? "▲" : "▼"}</span>
                    </button>

                    {isExpanded && (
                      <div className="mt-3 space-y-2 rounded-2xl bg-[var(--control-bg)]/90 backdrop-blur-md p-3 border border-[var(--border)] text-xs animate-fade-in">
                        {dialogues.map((d, idx) => (
                          <div key={idx} className="space-y-0.5">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-emerald-500">{d.speaker_name || "A"}:</span>
                              <span className="font-black text-[var(--fg)]">{d.text_zh}</span>
                              <span className="text-[10px] text-[var(--muted)]">({d.text_pinyin})</span>
                            </div>
                            <p className="text-[11px] text-[var(--muted)] pl-4">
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
                      if ([15, 17].includes(num)) {
                        handleSelectSubject(num);
                      } else if (onSelectLesson) {
                        onSelectLesson(lesson);
                      }
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-cyan-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:scale-[1.02] transition-transform"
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
