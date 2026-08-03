import React from "react";
import { useL01 } from "./L01Context.jsx";
import { BookOpen, ArrowLeft, Volume2 } from "../../../../ui/icon/index.jsx";
import { TRANSLATION_QUIZ, DIALOGUE_MATCH } from "../data/l01Data.js";

function Gamepad2({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5M9 5m6 0a3 3 0 013 3v8a3 3 0 01-3 3H9a3 3 0 01-3-3V8a3 3 0 013-3h6zM6 11h4m-2-2v4m7-2h.01M17 13h.01" />
    </svg>
  );
}

function ClipboardList({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  );
}

export function L01HubView({ onBack }) {
  const {
    setCurrentView,
    g1Ans, g2Ans, g3Match,
    toneDone, transAns, dlgMatch,
    speak, voiceStatus
  } = useL01();

  // Scoring
  const g1Score = Object.keys(g1Ans).length;
  const g2Score = Object.keys(g2Ans).length;
  const g3Score = Object.keys(g3Match).length;
  const toneScore = Object.values(toneDone).filter(Boolean).length;
  const transScore = Object.keys(transAns).length;
  const dlgScore = Object.keys(dlgMatch).length;

  const totalScore = g1Score + g2Score + g3Score + toneScore + transScore + dlgScore;
  const maxScore = 30;
  const progressPercent = Math.round((totalScore / maxScore) * 100);

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-16 px-2 sm:px-4 text-slate-800 dark:text-slate-100 bg-[#FAF7F2] dark:bg-slate-950 min-h-screen p-4 sm:p-6 rounded-3xl border border-stone-300 dark:border-slate-800 shadow-xl">
      {/* Back button */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-stone-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900 px-4 py-2 text-xs font-bold text-amber-900 dark:text-amber-300 hover:bg-stone-100 dark:hover:bg-slate-800 transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" /> กลับสู่สารบัญหลัก HSK 1
        </button>
      )}

      {/* Textbook Cover / Hero Banner */}
      <header className="relative overflow-hidden rounded-3xl border-2 border-red-800/30 dark:border-red-500/30 bg-[#F5F0E6] dark:bg-slate-900/90 p-6 sm:p-10 shadow-md space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
          <span className="rounded-full bg-red-800/10 dark:bg-red-500/20 px-3.5 py-1 text-xs font-black text-red-900 dark:text-red-300 border border-red-800/20 dark:border-red-500/30 flex items-center gap-1.5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-red-600 dark:bg-red-400 animate-pulse" /> 📖 หนังสือเรียนภาษาจีนดิจิทัล
          </span>
          {voiceStatus === "ready" ? (
            <span className="rounded-full bg-emerald-800/10 dark:bg-emerald-500/20 px-3 py-1 text-[10px] font-black text-emerald-800 dark:text-emerald-300 border border-emerald-800/20 dark:border-emerald-500/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" /> เสียงภาษาจีน พร้อมใช้งาน ✓
            </span>
          ) : (
            <span className="rounded-full bg-amber-800/10 dark:bg-amber-500/20 px-3 py-1 text-[10px] font-bold text-amber-900 dark:text-amber-300 border border-amber-800/20 dark:border-amber-500/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400" /> ⚠️ ไม่มีเสียงภาษาจีน
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10 pt-2">
          {/* Avatar Container with Fallback UI */}
          <div
            className="relative group cursor-pointer shrink-0"
            onClick={() => speak("你好！我是AI小语，欢迎来到智能中文课堂！让我们开始学习吧！")}
            title="คลิกฟังเสียงต้อนรับเสี่ยวอวี่!"
          >
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-white dark:bg-slate-950 border-2 border-red-800/40 dark:border-cyan-400/80 shadow-md group-hover:scale-105 transition-transform relative flex items-center justify-center">
              <img
                src={new URL("../../doc/HSK1/lesson-01/assets/xiaoyu.png", import.meta.url).href}
                alt="AI เสี่ยวอวี่"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
              />
              <div className="hidden inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl items-center justify-center text-white font-black text-2xl shadow-inner border-2 border-cyan-300">
                🤖 Xiaoyu
              </div>
              <div className="absolute bottom-1 right-1 px-2 py-0.5 rounded bg-red-900 dark:bg-cyan-900 text-[10px] font-black text-amber-100 dark:text-cyan-200 border border-red-700 dark:border-cyan-500 flex items-center gap-1 shadow">
                <Volume2 className="h-3 w-3" /> AI 小语
              </div>
            </div>
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="inline-block px-3 py-1 rounded-lg bg-red-800/10 dark:bg-red-500/20 border border-red-800/20 dark:border-red-500/30 text-xs font-black text-red-900 dark:text-red-300 mb-1">
              📕 HSK 1 · LESSON 01 (บทที่ 1)
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-stone-900 dark:text-white tracking-tight font-serif">
              AI 小语，你好！
            </h1>
            <p className="text-sm sm:text-base font-bold text-red-900 dark:text-amber-300">
              AI Xiǎoyǔ, nǐ hǎo! (สวัสดี AI เสี่ยวอวี่!)
            </p>
            <p className="text-xs text-stone-600 dark:text-slate-400 italic">
              "สมุดเรียนและแบบฝึกหัดภาษาจีนระดับพรีเมียม ถนอมสายตา พร้อมระบบโต้ตอบอัจฉริยะ"
            </p>
          </div>
        </div>

        {/* Progress Bar inside Textbook Cover */}
        <div className="bg-white/80 dark:bg-slate-950/80 p-4 rounded-2xl border border-stone-300 dark:border-slate-800 space-y-2 shadow-inner">
          <div className="flex items-center justify-between text-xs font-bold text-stone-700 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <span>📊 สรุปความก้าวหน้าในบทเรียนนี้:</span>
            </span>
            <span className="text-red-800 dark:text-amber-400 font-black">{totalScore} / {maxScore} คะแนน ({progressPercent}%)</span>
          </div>
          <div className="w-full h-3 rounded-full bg-stone-200 dark:bg-slate-900 overflow-hidden border border-stone-300 dark:border-slate-800 p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-700 via-amber-600 to-emerald-600 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      {/* Table of Contents Header */}
      <div className="border-b-2 border-dashed border-stone-300 pb-2 pt-2 flex items-center justify-between">
        <h2 className="text-xl font-black text-stone-900 font-serif flex items-center gap-2">
          <span>📋 สารบัญประจำบทเรียน (Table of Contents)</span>
        </h2>
        <span className="text-xs font-bold text-stone-500">เลือกบทเรียนที่ต้องการคัดและฝึกฝน</span>
      </div>

      {/* 3 Main Action Cards (Table of Contents Style) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Learning */}
        <div
          onClick={() => setCurrentView("learning")}
          className="group relative rounded-2xl border-2 border-stone-300 bg-white p-6 space-y-5 cursor-pointer hover:border-red-700 hover:shadow-lg transition-all flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-red-800 px-2.5 py-1 rounded bg-red-50 border border-red-200">
                PAGE 01
              </span>
              <span className="text-xs font-bold text-stone-400">หมวดตำรา</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-800 border border-red-200 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-colors">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-stone-900 font-serif group-hover:text-red-700 transition-colors">
                📖 1. บทเรียน & ควิซย่อย
              </h2>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                Tone Lab (ฝึก 4 เสียง), คลังศัพท์ 20 คำ (สมุดคัด Tianzige), เกร็ดไวยากรณ์ และแชท 6 สถานการณ์สไตล์ WeChat
              </p>
            </div>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-stone-100 text-stone-800 border border-stone-300 font-bold text-xs flex items-center justify-center gap-2 group-hover:bg-red-700 group-hover:text-white group-hover:border-red-700 transition-all shadow-sm">
            เปิดอ่านหน้า 01 →
          </button>
        </div>

        {/* Card 2: MiniGames */}
        <div
          onClick={() => setCurrentView("minigame")}
          className="group relative rounded-2xl border-2 border-stone-300 bg-white p-6 space-y-5 cursor-pointer hover:border-amber-600 hover:shadow-lg transition-all flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-800 px-2.5 py-1 rounded bg-amber-50 border border-amber-200">
                PAGE 02
              </span>
              <span className="text-xs font-bold text-amber-800">
                {g1Score + g2Score + g3Score} / 15 คะแนน
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Gamepad2 className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-stone-900 font-serif group-hover:text-amber-700 transition-colors">
                🎮 2. ศูนย์รวมมินิเกม
              </h2>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                ฝึกฟังพยางค์, เติมพยัญชนะต้น Initials และจับคู่คำศัพท์กับภาพ (15 คะแนนเต็ม)
              </p>
            </div>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-stone-100 text-stone-800 border border-stone-300 font-bold text-xs flex items-center justify-center gap-2 group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600 transition-all shadow-sm">
            เปิดเล่นหน้า 02 →
          </button>
        </div>

        {/* Card 3: Practice & Diagnostic */}
        <div
          onClick={() => setCurrentView("practice")}
          className="group relative rounded-2xl border-2 border-stone-300 bg-white p-6 space-y-5 cursor-pointer hover:border-emerald-700 hover:shadow-lg transition-all flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200">
                PAGE 03
              </span>
              <span className="text-xs font-bold text-emerald-800">
                {toneScore + transScore + dlgScore} / 15 คะแนน
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
              <ClipboardList className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-stone-900 font-serif group-hover:text-emerald-700 transition-colors">
                ✍️ 3. สมุดแบบฝึกหัด & AI สรุปผล
              </h2>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                ฝึกอ่านออกเสียง, จับคู่บทสนทนา, แปลคำศัพท์ และรับรายงานวิเคราะห์จาก AI เสี่ยวอวี่
              </p>
            </div>
          </div>
          <button className="w-full py-3 rounded-2xl bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs flex items-center justify-center gap-2 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-md">
            เข้าสู่ศูนย์วัดผล →
          </button>
        </div>
      </div>
    </div>
  );
}
