import React, { useState, useEffect } from "react";
import {
  BookOpen,
  ArrowLeft,
  Volume2,
  CheckCircle2,
  Sparkles,
  Award,
  Shield,
  Flame,
  ArrowRight,
  RotateCcw,
  FileText,
  Users,
  RefreshCw,
  Play,
  Square,
  X,
  ChevronRight,
  MessageSquare
} from "../../../ui/icon/index.jsx";

import hsk2BgImage from "../../../ui/assets/hsk2_l13_bg.jpg";
import patternImg from "../../../ui/assets/pattern.png";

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

  useEffect(() => {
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
    return <L13VirtualChatRoom onBack={handleCloseSubView} speak={speak} />;
  }

  if (activeSubView === "grammarQuiz") {
    return <GrammarQuizPage onBack={handleCloseSubView} speak={speak} />;
  }

  return (
    <div className="relative space-y-8 animate-fade-in w-full max-w-[1800px] 2xl:max-w-full mx-auto pb-16 px-4 sm:px-8">
      {/* Background Decorative Pattern */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03] z-0 bg-repeat bg-center"
        style={{ backgroundImage: `url(${patternImg})` }}
      />

      {/* Top Back Navigation */}
      {onBack && (
        <div className="relative z-10 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md px-4 py-2.5 text-xs font-bold text-amber-400 hover:bg-[var(--control-hover)] transition-all shadow-sm cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-amber-400" />
            <span>ย้อนกลับสู่รายการบทเรียน HSK 2</span>
          </button>
        </div>
      )}

      {/* Hero Banner Header */}
      <header className="relative z-10 overflow-hidden rounded-3xl border border-amber-500/40 p-8 sm:p-12 shadow-2xl backdrop-blur-md">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 filter blur-[2px] transition-transform duration-700"
          style={{ backgroundImage: `url(${hsk2BgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-amber-950/80" />
        <div className="absolute -right-12 -bottom-12 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/25 px-4 py-1.5 text-xs font-black text-amber-400 border border-amber-500/40 shadow-sm backdrop-blur-md">
                <BookOpen className="h-4 w-4" />
                HSK 2 • Lesson 13
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                <CheckCircle2 className="h-3.5 w-3.5" />
                บทเรียนฉบับเต็ม (Full Content)
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-4 flex-wrap">
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white drop-shadow-md">
                  门开着呢 / 我们爱上中文课
                </h1>
                <button
                  type="button"
                  onClick={() => speak("门开着呢！我们爱上中文课")}
                  className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 active:scale-95 transition-all border border-amber-500/40 shadow-md backdrop-blur-md"
                  title="ฟังเสียงหัวข้อบทเรียน"
                >
                  <Volume2 className="h-6 w-6" />
                </button>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-amber-300">
                (Mén kāizhe ne / Wǒmen ài shàng Zhōngwén kè)
              </p>
              <p className="text-base sm:text-lg font-semibold text-amber-100/90 tracking-wide">
                ประตูเปิดอยู่ (The door is open) / พวกเราชอบเรียนวิชาภาษาจีน (We love attending Chinese class)
              </p>
            </div>

            <p className="text-xs sm:text-sm text-amber-100/80 leading-relaxed max-w-2xl font-medium pt-3 border-t border-amber-500/20">
              ในบทเรียนนี้ เรียนรู้การใช้ประโยคแสดงสถานะ 门开着呢 (กริยา + 着), ประโยคเปรียบเทียบ (Comparative Sentences), และโครงสร้างประโยคที่มีกรรมสองตัว (Double-Object Sentences)
            </p>
          </div>
        </div>
      </header>

      {/* Overview Progress & Stats Cards */}
      <section className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-amber-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">คำศัพท์ประจำบท</span>
            <div className="text-2xl font-black text-amber-700 dark:text-amber-400">13 คำ</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Vocabulary & Pinyin</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">บทสนทนาโต้ตอบ</span>
            <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400">4 ฉาก</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Virtual Chat System</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <Users className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-sky-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">หลักไวยากรณ์</span>
            <div className="text-2xl font-black text-sky-700 dark:text-sky-400">2 หัวข้อ</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Grammar Points</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <Sparkles className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-purple-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">แบบทดสอบไวยากรณ์</span>
            <div className="text-2xl font-black text-purple-700 dark:text-purple-400">3 ข้อ</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Sentence Builder</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <Award className="h-6 w-6" />
          </div>
        </div>
      </section>

      {/* Section 1: Warm-Up */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)]/90 via-[var(--card)]/80 to-amber-950/20 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-amber-500" />
              กิจกรรมอุ่นเครื่อง (Warm-Up - 热身)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1 font-medium">
              ฝึกจับคู่ภาพกับคำศัพท์ และเปรียบเทียบความหมายของกลุ่มคำศัพท์พื้นฐาน HSK 2
            </p>
          </div>
          <span className="text-xs font-black text-amber-800 dark:text-amber-300 bg-amber-500/20 px-3.5 py-1.5 rounded-full border border-amber-500/30 shadow-sm backdrop-blur-md">
            Warm-Up Section
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Warm-up Quiz Launcher */}
          <div className="rounded-2xl bg-[var(--control-bg)]/80 backdrop-blur-md p-6 border border-amber-500/30 space-y-4 flex flex-col justify-between shadow-sm">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">หัวข้อที่ 1 (Warm-Up 1)</span>
              <h3 className="text-base sm:text-lg font-black text-[var(--fg)]">
                1. 给下面的词语选择对应的图片
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed font-medium">
                (Match the words with the pictures / เลือกรูปภาพออนไลน์ให้ตรงกับคำศัพท์ A - F)
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenWarmup1}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-600 px-5 py-3 text-xs font-black text-slate-950 shadow-md hover:scale-[1.02] active:scale-95 transition-all w-full sm:w-auto cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-slate-950" />
              <span>เริ่มทำแบบทดสอบอุ่นเครื่อง (Warm-Up 1)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Card 2: Word Group Differences */}
          <div className="rounded-2xl bg-[var(--control-bg)]/80 backdrop-blur-md p-6 border border-[var(--border)] space-y-4 shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">หัวข้อที่ 2 (Warm-Up 2)</span>
              <h3 className="text-base font-black text-[var(--fg)] flex items-center gap-2">
                2. 说一说下面每组词语的差别
              </h3>
              <p className="text-xs text-[var(--muted)] font-medium">
                (Talk about the differences between word groups / เปรียบเทียบความแตกต่างของคำศัพท์)
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  num: "1",
                  pair1: { word: "上楼", pinyin: "shàng lóu", th: "ขึ้นชั้นบน (Action)" },
                  pair2: { word: "楼上", pinyin: "lóushàng", th: "ชั้นบน (Location)" },
                },
                {
                  num: "2",
                  pair1: { word: "下楼", pinyin: "xià lóu", th: "ลงชั้นล่าง (Action)" },
                  pair2: { word: "楼下", pinyin: "lóuxià", th: "ชั้นล่าง (Location)" },
                },
                {
                  num: "3",
                  pair1: { word: "上网", pinyin: "shàngwǎng", th: "เล่นเน็ต (Verb)" },
                  pair2: { word: "网上", pinyin: "wǎngshang", th: "บนอินเทอร์เน็ต (Noun)" },
                },
              ].map((group, idx) => (
                <div key={idx} className="rounded-xl bg-[var(--card)] p-3.5 border border-[var(--border)] space-y-2 shadow-sm">
                  <span className="text-[11px] font-black text-amber-700 dark:text-amber-400">กลุ่มที่ {group.num}:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center justify-between rounded-lg bg-[var(--control-bg)] p-2.5 border border-[var(--border)]">
                      <div>
                        <div className="font-black text-sm text-[var(--fg)]">{group.pair1.word} <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">({group.pair1.pinyin})</span></div>
                        <div className="text-[11px] text-[var(--muted)] font-medium">{group.pair1.th}</div>
                      </div>
                      <button type="button" onClick={() => speak(group.pair1.word)} className="text-amber-700 dark:text-amber-300 p-1.5 hover:bg-amber-500/20 rounded-lg transition-colors cursor-pointer border border-amber-500/20">
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between rounded-lg bg-[var(--control-bg)] p-2.5 border border-[var(--border)]">
                      <div>
                        <div className="font-black text-sm text-[var(--fg)]">{group.pair2.word} <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">({group.pair2.pinyin})</span></div>
                        <div className="text-[11px] text-[var(--muted)] font-medium">{group.pair2.th}</div>
                      </div>
                      <button type="button" onClick={() => speak(group.pair2.word)} className="text-amber-700 dark:text-amber-300 p-1.5 hover:bg-amber-500/20 rounded-lg transition-colors cursor-pointer border border-amber-500/20">
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Vocabulary */}
      <div className="relative z-10">
        <Vocabulary1Page speak={speak} />
      </div>

      {/* Section 3: Dialogue / Virtual Chat Preview Card */}
      <section className="relative z-10 rounded-3xl border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-amber-500" />
              เนื้อหาบทสนทนาประจำบท (Texts / 课文)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1 font-medium">
              ฝึกอ่านและฟังบทสนทนาโต้ตอบในรูปแบบ Virtual Chat
            </p>
          </div>
          <span className="text-xs font-black text-amber-800 dark:text-amber-300 bg-amber-500/20 px-3.5 py-1.5 rounded-full border border-amber-500/30 shadow-sm backdrop-blur-md">
            Virtual Chat Section
          </span>
        </div>

        <div className="rounded-2xl bg-[var(--control-bg)]/80 backdrop-blur-md p-6 border border-amber-500/30 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">บทสนทนาประจำบท (Dialogue 1)</span>
              <h3 className="text-base sm:text-lg font-black text-[var(--fg)]">
                课文 1: 在教室，白家月和陈天中在聊天
              </h3>
              <p className="text-xs text-[var(--muted)] font-medium">
                (บทสนทนาที่ 1: ในห้องเรียน - คุยเรื่องของขวัญปีใหม่อาจารย์หวัง)
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenChat1}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-600 px-5 py-3 text-xs font-black text-slate-950 shadow-md hover:scale-[1.02] active:scale-95 transition-all shrink-0 ml-auto cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-slate-950" />
              <span>เปิด Virtual Chat Room</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Grammar */}
      <div className="relative z-10">
        <Grammar1Page speak={speak} />
      </div>

      {/* Section 5: Grammar Quiz */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-[var(--card)]/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-amber-500" />
              แบบทดสอบไวยากรณ์ประจำบท (Grammar Quiz)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1 font-medium">
              ฝึกจัดเรียงคำศัพท์ให้ถูกต้องตามโครงสร้างไวยากรณ์ภาษาจีน HSK 2 Lesson 13
            </p>
          </div>
          <span className="text-xs font-black text-amber-800 dark:text-amber-300 bg-amber-500/20 px-3.5 py-1.5 rounded-full border border-amber-500/30 shadow-sm backdrop-blur-md">
            Grammar Quiz Section
          </span>
        </div>

        <div className="rounded-2xl bg-[var(--control-bg)]/80 backdrop-blur-md p-6 border border-amber-500/30 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">แบบทดสอบไวยากรณ์ (Grammar Quiz)</span>
              <h3 className="text-base sm:text-lg font-black text-[var(--fg)] flex items-center gap-2">
                <FileText className="h-5 w-5 text-amber-500" />
                แบบทดสอบไวยากรณ์ประจำบท HSK 2
              </h3>
              <p className="text-xs text-[var(--muted)] font-medium">
                (ฝึกจัดเรียงคำศัพท์ให้ถูกต้องตามโครงสร้างประโยคกรรมสองตัวและประโยคเปรียบเทียบ)
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenGrammarQuiz}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-600 px-5 py-3 text-xs font-black text-slate-950 shadow-md hover:scale-[1.02] active:scale-95 transition-all shrink-0 ml-auto cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-slate-950" />
              <span>ทำแบบทดสอบไวยากรณ์</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

function L13VirtualChatRoom({ onBack, speak }) {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [score, setScore] = useState(0);

  const scenarios = [
    {
      id: 1,
      title: "1. การสั่งอาหารในร้านจีน (Ordering Food)",
      desc: "ฝึกสั่งอาหาร ทักทายบริกร และสอบถามเมนูกับเพื่อนในร้านอาหารจีน",
      badge: "HSK 2 • 4 ประโยค + 1 ควิซ",
      bgColor: "from-red-500/10 via-[var(--card)] to-amber-500/10",
      borderColor: "border-red-500/30",
      messages: [
        {
          id: 1,
          speaker: "服务员 (บริกร)",
          avatarBg: "from-red-600 to-amber-600",
          side: "left",
          zh: "服务员，请给我们菜单！你想吃什么？",
          pinyin: "Fúwùyuán, qǐng gěi wǒmen càidān! Nǐ xiǎng chī shénme?",
          th: "บริกรขอเมนูหน่อยครับ! คุณอยากทานอะไรครับ?",
        },
        {
          id: 2,
          type: "quiz",
          question: "ตอบบทสนทนา: เพื่อนถามว่า '你想吃什么？' คุณควรตอบว่าอย่างไร?",
          options: [
            { text: "我想吃炒饭和喝茶。", py: "Wǒ xiǎng chī chǎofàn hé hē chá.", th: "ฉันอยากกินข้าวผัดและดื่มชา", isCorrect: true, hint: "ถูกต้อง! 我想吃 = ฉันอยากกิน" },
            { text: "我是学生。", py: "Wǒ shì xuéshēng.", th: "ฉันเป็นนักเรียน", isCorrect: false, hint: "ยังไม่ถูกต้อง (ตอบเรื่องอาชีพ ไม่ตรงบริบทสั่งอาหาร)" },
          ],
        },
        {
          id: 3,
          speaker: "顾客 (ลูกค้า)",
          avatarBg: "from-amber-500 to-emerald-600",
          side: "right",
          zh: "我想吃炒饭，再来一杯热茶。",
          pinyin: "Wǒ xiǎng chī chǎofàn, zài lái yì bēi rè chá.",
          th: "ฉันอยากกินข้าวผัด แล้วก็ขอชาร้อนอีกหนึ่งแก้วค่ะ",
        },
        {
          id: 4,
          speaker: "服务员 (บริกร)",
          avatarBg: "from-red-600 to-amber-600",
          side: "left",
          zh: "好的，请稍等，马上为您准备。",
          pinyin: "Hǎo de, qǐng shāoděng, mǎshàng wèi nín zhǔnbèi.",
          th: "ได้ครับ กรุณารอสักครู่ จะรีบเตรียมให้ทันทีครับ",
        },
      ],
    },
    {
      id: 2,
      title: "2. การถามทางและสถานที่ (Asking Directions)",
      desc: "ฝึกถามทางไปสถานีรถไฟใต้ดินและซูเปอร์มาร์เก็ตภาษาจีน",
      badge: "HSK 2 • 4 ประโยค + 1 ควิซ",
      bgColor: "from-emerald-500/10 via-[var(--card)] to-cyan-500/10",
      borderColor: "border-emerald-500/30",
      messages: [
        {
          id: 1,
          speaker: "路人 (คนเดินถนน)",
          avatarBg: "from-emerald-600 to-teal-600",
          side: "left",
          zh: "请问，去地铁站怎么走？",
          pinyin: "Qǐngwèn, qù dìtiězhàn zěnme zǒu?",
          th: "ขอถามหน่อยครับ ไปสถานีรถไฟใต้ดินไปยังไงครับ?",
        },
        {
          id: 2,
          type: "quiz",
          question: "ตอบบทสนทนา: เมื่อมีคนถามทางไปสถานีรถไฟใต้ดิน คุณควรตอบว่าอย่างไร?",
          options: [
            { text: "一直往前走，ใน路口向右转。", py: "Yìzhí wǎng qián zǒu, zài lùkǒu xiàng yòu zhuǎn.", th: "ตรงไปข้างหน้าเรื่อยๆ แล้วเลี้ยวขวาที่สี่แยก", isCorrect: true, hint: "ถูกต้อง! 一直往前走 = ตรงไปข้างหน้า" },
            { text: "今天天气很好。", py: "Jīntiān tiānqì hěn hǎo.", th: "วันนี้อากาศดีมาก", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
          ],
        },
        {
          id: 3,
          speaker: "行人 (ผู้ตอบ)",
          avatarBg: "from-cyan-600 to-blue-600",
          side: "right",
          zh: "一直往前走，在前方路口向右转就到了。",
          pinyin: "Yìzhí wǎng qián zǒu, zài qiánfāng lùkǒu xiàng yòu zhuǎn jiù dào le.",
          th: "เดินตรงไปข้างหน้าเรื่อยๆ พอถึงสี่แยกข้างหน้าเลี้ยวขวาก็ถึงแล้วครับ",
        },
      ],
    },
  ];

  const handleAnswerQuiz = (msgId, opt) => {
    if (quizAnswers[msgId]) return;
    setQuizAnswers((prev) => ({ ...prev, [msgId]: opt }));
    if (opt.isCorrect) setScore((prev) => prev + 20);
  };

  return (
    <div className="space-y-6 animate-fade-in w-full max-w-5xl mx-auto pb-16">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-amber-500/30 pb-4">
        <button
          type="button"
          onClick={() => {
            if (selectedScenario) setSelectedScenario(null);
            else onBack();
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 text-xs font-black transition-all cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{selectedScenario ? "ย้อนกลับไปเลือกสถานการณ์" : "ย้อนกลับหน้าหลัก"}</span>
        </button>

        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-900 border border-amber-500/30 text-amber-400 font-black text-xs">
          <Sparkles className="h-4 w-4" />
          <span>คะแนนควิซ: {score}</span>
        </div>
      </div>

      {!selectedScenario ? (
        <div className="space-y-6">
          <div className="rounded-3xl border border-amber-500/30 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-black uppercase text-amber-400 tracking-wider">
                VIRTUAL CHAT ROOM (HSK 2 LESSON 13)
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-100 flex items-center gap-3 mt-1">
                <MessageSquare className="h-7 w-7 text-amber-400" />
                ห้องสนทนาโต้ตอบแบบเรียลไทม์
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                เลือกสถานการณ์ ➔ ฝึกทักษะการสนทนาภาษาจีน ➔ ตอบคำถามควิซโต้ตอบ
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {scenarios.map((sc) => (
                <div
                  key={sc.id}
                  onClick={() => setSelectedScenario(sc)}
                  className={`group cursor-pointer rounded-3xl border ${sc.borderColor} bg-slate-950 p-6 space-y-4 hover:border-amber-500/60 hover:scale-[1.02] transition-all shadow-md flex flex-col justify-between`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center text-white font-black shadow-md">
                        <MessageSquare className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                        {sc.badge}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-black text-slate-100 group-hover:text-amber-400 transition-colors">
                        {sc.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {sc.desc}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow group-hover:brightness-110 transition-all"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>เริ่มบทสนทนา →</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
          {/* Active Chat Header */}
          <div className="rounded-3xl border border-amber-500/30 bg-slate-900/90 backdrop-blur-xl p-6 shadow-lg flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center text-white font-black shadow">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                  {selectedScenario.badge}
                </span>
                <h2 className="text-xl font-black text-slate-100 mt-0.5">
                  {selectedScenario.title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                selectedScenario.messages.forEach((m) => {
                  if (m.zh) speak(m.zh);
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30 flex items-center gap-1.5 hover:bg-amber-500/30 transition-all"
            >
              <Volume2 className="h-4 w-4" />
              <span>ฟังทั้งหมด</span>
            </button>
          </div>

          {/* Messages Stream */}
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 space-y-4 shadow-xl max-h-[600px] overflow-y-auto">
            {selectedScenario.messages.map((msg, idx) => {
              if (msg.type === "quiz") {
                const answeredOption = quizAnswers[msg.id];
                return (
                  <div key={idx} className="my-4 rounded-2xl border border-amber-500/40 bg-slate-900/90 p-5 space-y-3 shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-400 flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4" />
                        ควิซระหว่างบทสนทนา (Classroom Quiz)
                      </span>
                      {answeredOption && (
                        <span className={`text-xs font-bold px-3 py-0.5 rounded-full border ${answeredOption.isCorrect ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-rose-500/20 text-rose-400 border-rose-500/30"}`}>
                          {answeredOption.isCorrect ? "✓ ถูกต้อง +20 คะแนน!" : "✕ ตอบไม่ถูกต้อง"}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-black text-slate-100">{msg.question}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {msg.options.map((opt, oIdx) => {
                        const isSelected = answeredOption === opt;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => handleAnswerQuiz(msg.id, opt)}
                            disabled={!!answeredOption}
                            className={`p-3 rounded-xl text-xs font-bold border text-left space-y-1 transition-all ${
                              isSelected
                                ? opt.isCorrect
                                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                                  : "bg-rose-500/20 border-rose-500 text-rose-300"
                                : "bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500"
                            }`}
                          >
                            <div className="font-black text-white">{opt.text}</div>
                            {opt.py && <div className="text-[10px] text-amber-400">{opt.py}</div>}
                            {opt.th && <div className="text-[10px] text-slate-400">{opt.th}</div>}
                            {isSelected && <div className="text-[10px] text-emerald-300 pt-1">{opt.hint}</div>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              const isLeft = msg.side === "left";
              return (
                <div key={idx} className={`flex items-start gap-3 ${isLeft ? "justify-start" : "justify-end"}`}>
                  {isLeft && (
                    <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-red-600 to-amber-600 text-white flex items-center justify-center text-xs font-black shrink-0 mt-1 shadow border border-amber-500/30">
                      AI
                    </div>
                  )}

                  <div className={`max-w-[82%] p-4 rounded-2xl shadow-md space-y-1 relative ${isLeft ? "bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-none" : "bg-gradient-to-r from-amber-600/20 to-red-600/20 border border-amber-500/40 text-slate-100 rounded-tr-none"}`}>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-[10px] font-black uppercase tracking-wider ${isLeft ? "text-red-400" : "text-amber-400"}`}>
                        {msg.speaker}
                      </span>
                      <button type="button" onClick={() => speak(msg.zh)} className="text-amber-400 hover:text-amber-300 p-1 rounded-lg hover:bg-slate-800 transition-colors">
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-base font-black text-white tracking-wide">{msg.zh}</div>
                    <div className="text-xs font-bold text-amber-300">{msg.pinyin}</div>
                    <div className="text-xs text-slate-300 font-medium pt-0.5">{msg.th}</div>
                  </div>

                  {!isLeft && (
                    <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-600 to-emerald-600 text-white flex items-center justify-center text-xs font-black shrink-0 mt-1 shadow border border-amber-500/30">
                      ME
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default SubjectL13;
