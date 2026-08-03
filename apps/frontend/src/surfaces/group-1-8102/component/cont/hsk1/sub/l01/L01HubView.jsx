import React from "react";
import { useL01 } from "./L01Context.jsx";
import { BookOpen, Award, Flame, ArrowLeft, Volume2 } from "../../../../ui/icon/index.jsx";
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
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-16 px-2 sm:px-4 text-slate-100">
      {/* Back button */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-slate-900/90 px-4 py-2.5 text-xs font-bold text-amber-300 hover:bg-red-500/20 transition-all shadow-md backdrop-blur-md"
        >
          <ArrowLeft className="h-4 w-4" /> กลับสู่รายการบทเรียน HSK 1
        </button>
      )}

      {/* Hero Welcome Banner */}
      <header className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/90 via-slate-900/95 to-slate-950 p-6 sm:p-10 backdrop-blur-xl shadow-[0_0_40px_rgba(239,68,68,0.18)] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
          <span className="rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> AI System: Online
          </span>
          {voiceStatus === "ready" ? (
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Voice: 中文 Ready ✓
            </span>
          ) : (
            <span className="rounded-full bg-red-500/20 px-3 py-1 text-[10px] font-bold text-red-300 border border-red-500/40 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> ⚠️ No Chinese Voice
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10 pt-2">
          <div
            className="relative group cursor-pointer"
            onClick={() => speak("你好！我是AI小语，欢迎来到智能中文课堂！让我们开始学习吧！")}
            title="คลิกฟังเสียงต้อนรับ!"
          >
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-slate-950 border-2 border-cyan-400/80 shrink-0 shadow-2xl group-hover:scale-105 transition-transform relative">
              <img src="/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/ai_xiaoyu.png" alt="AI เสี่ยวอวี่" className="w-full h-full object-cover" />
              <div className="absolute bottom-1 right-1 px-2 py-0.5 rounded-md bg-cyan-950/90 text-[10px] font-black text-cyan-300 border border-cyan-400">
                🔊 AI 小语
              </div>
            </div>
          </div>
          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="inline-block px-3 py-1 rounded-xl bg-red-500/20 border border-red-500/30 text-xs font-bold text-red-300 mb-1">
              🤖 HSK 1 Lesson 01 Hub
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
              AI 小语，你好！
            </h1>
            <p className="text-sm sm:text-base font-bold text-amber-300">
              AI Xiǎoyǔ, nǐ hǎo! (สวัสดี AI เสี่ยวอวี่!)
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-300">ความก้าวหน้าการเรียนรู้รวม:</span>
            <span className="text-amber-400">{totalScore} / {maxScore} คะแนน ({progressPercent}%)</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      {/* 3 Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Learning */}
        <div
          onClick={() => setCurrentView("learning")}
          className="group relative rounded-3xl border border-red-500/40 bg-gradient-to-b from-slate-900/90 to-red-950/30 p-6 sm:p-8 space-y-5 cursor-pointer hover:border-red-400 hover:scale-[1.02] transition-all shadow-xl backdrop-blur-md flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-500/20 text-red-400 border border-red-500/30 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
              <BookOpen className="h-7 w-7" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-red-400 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20">
                ส่วนที่ 1
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-2 group-hover:text-red-400 transition-colors">
                📖 บทเรียน & ควิซย่อย
              </h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Tone Lab (ฝึก 4 เสียง), คลังศัพท์ 20 คำ, เกร็ดไวยากรณ์ และห้องแชทบทสนทนา 6 สถานการณ์ฉบับเต็ม
              </p>
            </div>
          </div>
          <button className="w-full py-3 rounded-2xl bg-red-600/30 text-red-300 border border-red-500/40 font-bold text-xs flex items-center justify-center gap-2 group-hover:bg-red-600 group-hover:text-white transition-all shadow-md">
            เข้าสู่ห้องเรียน →
          </button>
        </div>

        {/* Card 2: MiniGames */}
        <div
          onClick={() => setCurrentView("minigame")}
          className="group relative rounded-3xl border border-amber-500/40 bg-gradient-to-b from-slate-900/90 to-amber-950/30 p-6 sm:p-8 space-y-5 cursor-pointer hover:border-amber-400 hover:scale-[1.02] transition-all shadow-xl backdrop-blur-md flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition-colors">
              <Gamepad2 className="h-7 w-7" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                  ส่วนที่ 2
                </span>
                <span className="text-xs font-bold text-amber-300">
                  {g1Score + g2Score + g3Score} / 15 คะแนน
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-2 group-hover:text-amber-400 transition-colors">
                🎮 ศูนย์รวมมินิเกม
              </h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                ฝึกฟังพยางค์, เติมพยัญชนะต้น Initials และจับคู่คำศัพท์กับภาพ (15 คะแนนเต็ม)
              </p>
            </div>
          </div>
          <button className="w-full py-3 rounded-2xl bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs flex items-center justify-center gap-2 group-hover:bg-amber-500 group-hover:text-black transition-all shadow-md">
            เริ่มเล่นมินิเกม →
          </button>
        </div>

        {/* Card 3: Practice & Diagnostic */}
        <div
          onClick={() => setCurrentView("practice")}
          className="group relative rounded-3xl border border-emerald-500/40 bg-gradient-to-b from-slate-900/90 to-emerald-950/30 p-6 sm:p-8 space-y-5 cursor-pointer hover:border-emerald-400 hover:scale-[1.02] transition-all shadow-xl backdrop-blur-md flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <ClipboardList className="h-7 w-7" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  ส่วนที่ 3
                </span>
                <span className="text-xs font-bold text-emerald-300">
                  {toneScore + transScore + dlgScore} / 15 คะแนน
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-2 group-hover:text-emerald-400 transition-colors">
                ✍️ แบบฝึกหัด & AI Diagnostic
              </h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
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
