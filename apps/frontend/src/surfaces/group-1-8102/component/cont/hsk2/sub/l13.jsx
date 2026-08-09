import React, { useState } from "react";
import { BookOpen, ArrowLeft, Volume2, CheckCircle2, Sparkles } from "../../../ui/icon/index.jsx";
import hsk2BgImage from "../../../ui/assets/hsk2.jpg";

import { Warmup1Page } from "./warmup/1.jsx";
import { Vocabulary1Page } from "./vocabulary/1.jsx";
import { Dialogue1Page } from "./dialogue/1.jsx";
import { Grammar1Page } from "./grammar/1.jsx";
import { GrammarQuizPage } from "./grammar/quiz/1.jsx";

export function SubjectL13({ onBack }) {
  const getSubViewFromUrl = () => {
    try {
      const cleanPath = window.location.pathname.replace(/\/$/, "");
      if (cleanPath.endsWith("/hsk2/l13/1") || cleanPath.endsWith("/hsk2/l13/warmup/1")) {
        return "warmup1";
      }
      if (cleanPath.endsWith("/hsk2/l13/chat") || cleanPath.endsWith("/hsk2/l13/chat1") || cleanPath.endsWith("/hsk2/l13/2")) {
        return "chat1";
      }
      if (cleanPath.endsWith("/hsk2/l13/quiz") || cleanPath.endsWith("/hsk2/l13/grammar-quiz") || cleanPath.endsWith("/hsk2/l13/3")) {
        return "grammarQuiz";
      }
    } catch (_) {}
    return null;
  };

  const [activeSubView, setActiveSubView] = useState(getSubViewFromUrl);

  const handleOpenWarmup1 = () => {
    setActiveSubView("warmup1");
    try {
      const targetPath = "/hsk2/l13/1";
      const url = new URL(window.location.href);
      if (url.pathname !== targetPath) {
        url.pathname = targetPath;
        window.history.pushState({}, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  };

  const handleOpenChat1 = () => {
    setActiveSubView("chat1");
    try {
      const targetPath = "/hsk2/l13/chat";
      const url = new URL(window.location.href);
      if (url.pathname !== targetPath) {
        url.pathname = targetPath;
        window.history.pushState({}, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  };

  const handleOpenGrammarQuiz = () => {
    setActiveSubView("grammarQuiz");
    try {
      const targetPath = "/hsk2/l13/quiz";
      const url = new URL(window.location.href);
      if (url.pathname !== targetPath) {
        url.pathname = targetPath;
        window.history.pushState({}, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  };

  const handleCloseSubView = () => {
    setActiveSubView(null);
    try {
      const targetPath = "/hsk2/l13/";
      const url = new URL(window.location.href);
      if (url.pathname !== targetPath) {
        url.pathname = targetPath;
        window.history.pushState({}, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  };

  React.useEffect(() => {
    const syncSubViewFromUrl = () => {
      setActiveSubView(getSubViewFromUrl());
    };
    window.addEventListener("popstate", syncSubViewFromUrl);
    return () => window.removeEventListener("popstate", syncSubViewFromUrl);
  }, []);

  const speak = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  if (activeSubView === "warmup1") {
    return <Warmup1Page onBack={handleCloseSubView} />;
  }

  if (activeSubView === "chat1") {
    return <Dialogue1Page onBack={handleCloseSubView} speak={speak} />;
  }

  if (activeSubView === "grammarQuiz") {
    return <GrammarQuizPage onBack={handleCloseSubView} speak={speak} />;
  }

  return (
    <div className="space-y-8 animate-fade-in w-full max-w-[1800px] 2xl:max-w-full mx-auto pb-12">
      
      {/* Top Back Navigation */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-bold text-[var(--gold)] hover:bg-[var(--control-hover)] transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          ย้อนกลับสู่รายการบทเรียน HSK 2
        </button>
      )}

      {/* Hero Banner */}
      <header className="relative overflow-hidden rounded-3xl border border-amber-500/40 p-8 sm:p-12 shadow-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 filter blur-[2px] transition-transform duration-700"
          style={{ backgroundImage: `url(${hsk2BgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-black/80 to-amber-950/75" />
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/25 px-4 py-1.5 text-xs font-black text-amber-400 border border-amber-500/40 shadow-sm">
              <BookOpen className="h-4 w-4" />
              HSK 2 - Lesson 13
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="h-3.5 w-3.5" />
              บทเรียนฉบับเต็ม (Full Content)
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-4 flex-wrap">
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white drop-shadow-md">
                我们爱上中文课
              </h1>
              <span className="text-xl sm:text-3xl font-black text-amber-300">
                (Wǒmen ài shàng Zhōngwén kè)
              </span>
              <button
                type="button"
                onClick={() => speak("我们爱上中文课！门开着呢")}
                className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-all border border-amber-500/30 shadow-md"
                title="ฟังเสียงหัวข้อบทเรียน"
              >
                <Volume2 className="h-6 w-6" />
              </button>
            </div>
            <p className="text-base sm:text-lg font-bold text-amber-400 tracking-wide">
              พวกเราชอบเรียนวิชาภาษาจีน (We love attending Chinese class)
            </p>
          </div>

          <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed max-w-2xl font-medium pt-2 border-t border-amber-500/20">
            ในบทเรียนนี้ เราจะเรียนรู้การใช้ประโยคเปรียบเทียบ (Comparative Sentences) และประโยคที่มีกรรมสองตัว (Double-Object Sentences) รวมถึงการใช้ 门开着呢
          </p>
        </div>
      </header>

      {/* Sub Component 1: Warm-Up Section */}
      <section className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)] via-[var(--card)] to-amber-950/20 p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-amber-500" />
              กิจกรรมอุ่นเครื่อง (Warm-Up - 热身)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              ฝึกจับคู่ภาพกับคำศัพท์ และเปรียบเทียบความหมายของกลุ่มคำศัพท์พื้นฐาน
            </p>
          </div>
          <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 shadow-sm">
            Warm-Up Section
          </span>
        </div>

        <div className="space-y-4">
          {/* Topic 1: Match Words */}
          <div className="rounded-2xl bg-[var(--control-bg)] p-5 border border-amber-500/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-black uppercase text-amber-400">หัวข้อที่ 1 (Warm-Up 1)</span>
                <h3 className="text-base font-black text-[var(--fg)]">
                  1. 给下面的词语选择对应的图片
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  (Match the words with the pictures / เลือกรูปภาพให้ตรงกับคำศัพท์ A - F)
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenWarmup1}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-emerald-600 px-4 py-2 text-xs font-bold text-white shadow hover:scale-[1.02] active:scale-95 transition-all shrink-0 ml-auto"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                <span>ทำแบบทดสอบ (1.jsx)</span>
              </button>
            </div>
          </div>

          {/* Topic 2: Word Group Differences (Warm-Up 2 Collapsible Box) */}
          <div className="rounded-2xl bg-[var(--control-bg)] p-5 border border-[var(--border)]">
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-black uppercase text-amber-400">หัวข้อที่ 2 (Warm-Up 2)</span>
                  <h3 className="text-base font-black text-[var(--fg)] flex items-center gap-2">
                    2. 说一说下面每组词语的差别
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    (Talk about the differences between each group of words below / สนทนาความแตกต่างของคำศัพท์แต่ละกลุ่ม)
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--gold)]">
                  <span>คลิกย่อ/ขยายเนื้อหา</span>
                  <span className="transition-transform group-open:rotate-180">▼</span>
                </div>
              </summary>

              <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-3">
                {[
                  {
                    num: "1",
                    pair1: { word: "上楼", pinyin: "shàng lóu", th: "ขึ้น楼 (Action)" },
                    pair2: { word: "楼上", pinyin: "lóushàng", th: "ชั้นบน (Location)" },
                  },
                  {
                    num: "2",
                    pair1: { word: "下楼", pinyin: "xià lóu", th: "ลง楼 (Action)" },
                    pair2: { word: "楼下", pinyin: "lóuxià", th: "ชั้นล่าง (Location)" },
                  },
                  {
                    num: "3",
                    pair1: { word: "上网", pinyin: "shàngwǎng", th: "เล่นเน็ต (Verb)" },
                    pair2: { word: "网上", pinyin: "wǎngshang", th: "บนอินเทอร์เน็ต (Noun)" },
                  },
                ].map((group, idx) => (
                  <div key={idx} className="rounded-xl bg-[var(--card)] p-4 border border-[var(--border)] space-y-2">
                    <span className="text-xs font-bold text-amber-400 uppercase">กลุ่มที่ {group.num}:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="flex items-center justify-between rounded-lg bg-[var(--control-bg)] p-3 border border-[var(--border)]">
                        <div>
                          <div className="font-black text-base text-[var(--fg)]">{group.pair1.word} <span className="text-xs font-semibold text-[var(--gold)]">({group.pair1.pinyin})</span></div>
                          <div className="text-xs text-[var(--muted)]">{group.pair1.th}</div>
                        </div>
                        <button type="button" onClick={() => speak(group.pair1.word)} className="text-amber-400 p-2 hover:bg-amber-500/10 rounded-lg">
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between rounded-lg bg-[var(--control-bg)] p-3 border border-[var(--border)]">
                        <div>
                          <div className="font-black text-base text-[var(--fg)]">{group.pair2.word} <span className="text-xs font-semibold text-[var(--gold)]">({group.pair2.pinyin})</span></div>
                          <div className="text-xs text-[var(--muted)]">{group.pair2.th}</div>
                        </div>
                        <button type="button" onClick={() => speak(group.pair2.word)} className="text-amber-400 p-2 hover:bg-amber-500/10 rounded-lg">
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Sub Component 2: Vocabulary Section (sub/vocabulary/1.jsx) */}
      <Vocabulary1Page speak={speak} />

      {/* Sub Component 3: Dialogue Section (Virtual Chat Preview Card) */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-amber-500" />
              เนื้อหาบทสนทนาประจำบท (Texts / 课文)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              ฝึกอ่านและฟังบทสนทนาโต้ตอบ 4 บทเรียน ในรูปแบบ Virtual Chat
            </p>
          </div>
          <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 shadow-sm">
            Virtual Chat Section
          </span>
        </div>

        {/* Card for Opening Virtual Chat (styled like Warm-Up 1) */}
        <div className="rounded-2xl bg-[var(--control-bg)] p-5 border border-amber-500/30 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase text-amber-400">บทสนทนาที่ 1 (Dialogue 1)</span>
              <h3 className="text-base font-black text-[var(--fg)]">
                课文 1: 在教室，白家月和陈天中在聊天
              </h3>
              <p className="text-xs text-[var(--muted)]">
                (บทสนทนาที่ 1: ในห้องเรียน - คุยเรื่องของขวัญปีใหม่อาจารย์หวัง)
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenChat1}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-emerald-600 px-4 py-2 text-xs font-bold text-white shadow hover:scale-[1.02] active:scale-95 transition-all shrink-0 ml-auto"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-200" />
              <span>เปิด Virtual Chat (1.jsx)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Sub Component 4: Grammar Section (sub/grammar/1.jsx) */}
      <Grammar1Page speak={speak} />

      {/* Sub Component 5: Grammar Quiz Section (sub/grammar/quiz/1.jsx, located at the very bottom) */}
      <section className="rounded-3xl border border-amber-500/30 bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-amber-400" />
              แบบทดสอบไวยากรณ์ประจำบท (Grammar Quiz)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              ฝึกจัดเรียงคำศัพท์ให้ถูกต้องตามโครงสร้างไวยากรณ์ภาษาจีน
            </p>
          </div>
          <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 shadow-sm">
            Grammar Quiz Section
          </span>
        </div>

        {/* Card for Opening Grammar Quiz */}
        <div className="rounded-2xl bg-[var(--control-bg)] p-5 border border-amber-500/30 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase text-amber-400">แบบทดสอบไวยากรณ์ (Grammar Quiz)</span>
              <h3 className="text-base font-black text-[var(--fg)]">
                📝 แบบทดสอบไวยากรณ์ประจำบท HSK 2
              </h3>
              <p className="text-xs text-[var(--muted)]">
                (ฝึกจัดเรียงคำศัพท์ให้ถูกต้องตามโครงสร้างประโยคกรรมสองตัวและประโยคเปรียบเทียบ)
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenGrammarQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-emerald-600 px-4 py-2 text-xs font-bold text-white shadow hover:scale-[1.02] active:scale-95 transition-all shrink-0 ml-auto"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-200" />
              <span>ทำแบบทดสอบ (1.jsx)</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

export default SubjectL13;
