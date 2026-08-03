import React from "react";
import { useL01 } from "./L01Context.jsx";
import { ArrowLeft, Volume2 } from "../../../../ui/icon/index.jsx";

function Zap({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

const getAssetPath = (filename) => {
  try {
    return new URL(`../../../../../doc/HSK1/lesson-01/assets/vocabulary/${filename}`, import.meta.url).href;
  } catch (e) {
    return `/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/${filename}`;
  }
};
const AI_XIAOYU_FALLBACK = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80";

export function L01NavHub({ onBack, mq1Score = 0, mq2Score = 0, mq3Score = 0, totalGameScore = 0, totalExerciseScore = 0 }) {
  const {
    subRoute, navigateTo,
    showPinyin, setShowPinyin,
    showThai, setShowThai,
    showEnglish, setShowEnglish,
    lowDataMode, setLowDataMode,
    voicePaceMode, setVoicePaceMode,
    voiceStatus, activeSpeechText, speakAs
  } = useL01();

  const lessonProgressPercent = Math.round(((mq1Score + mq2Score + mq3Score) / 10) * 100);
  const gameProgressPercent = Math.round((totalGameScore / 15) * 100);
  const exerciseProgressPercent = Math.round((totalExerciseScore / 15) * 100);

  const [aiImgError, setAiImgError] = React.useState(false);
  const aiAvatarSrc = aiImgError ? AI_XIAOYU_FALLBACK : getAssetPath("ai_xiaoyu.png");

  const playWelcomeVoice = () => {
    speakAs("你好！我是AI小语，欢迎来到智能中文课堂！让我们开始学习吧！", true);
  };

  return (
    <div className="space-y-6">
      {onBack && (
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-slate-900/90 px-4 py-2.5 text-xs font-bold text-amber-300 hover:bg-red-500/20 transition-all shadow-md backdrop-blur-md">
          <ArrowLeft className="h-4 w-4" /> กลับสู่รายการบทเรียน HSK 1
        </button>
      )}

      {/* Hero Header */}
      <header className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/90 via-slate-900/95 to-slate-950 p-6 sm:p-8 backdrop-blur-xl shadow-[0_0_40px_rgba(239,68,68,0.18)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> AI System: Online
            </span>
            {voiceStatus === "ready" ? (
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Voice: 中文 Dual Voice Ready ✓
              </span>
            ) : (
              <span className="rounded-full bg-red-500/20 px-3 py-1 text-[10px] font-bold text-red-300 border border-red-500/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> ⚠️ No Chinese Voice
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button type="button" onClick={() => setShowPinyin(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showPinyin ? "bg-amber-500 text-black" : "text-slate-500 hover:text-white"}`}>Pinyin</button>
              <button type="button" onClick={() => setShowThai(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showThai ? "bg-red-600 text-white" : "text-slate-500 hover:text-white"}`}>ไทย</button>
              <button type="button" onClick={() => setShowEnglish(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showEnglish ? "bg-cyan-600 text-white" : "text-slate-500 hover:text-white"}`}>EN</button>
              <button type="button" onClick={() => setLowDataMode(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${lowDataMode ? "bg-purple-600 text-white" : "text-slate-500 hover:text-white"}`}>⚡️ Smooth</button>
            </div>

            <div className="flex items-center gap-1 bg-slate-950/90 px-3 py-1 rounded-2xl border border-amber-500/30 text-xs font-bold text-amber-300">
              <button type="button" onClick={() => setVoicePaceMode("slow")} className={`px-2.5 py-1 rounded-xl transition-all ${voicePaceMode==="slow"?"bg-amber-500 text-black font-black":"text-slate-400 hover:text-white"}`}>🐢 ช้า</button>
              <button type="button" onClick={() => setVoicePaceMode("normal")} className={`px-2.5 py-1 rounded-xl transition-all ${voicePaceMode==="normal"?"bg-amber-500 text-black font-black":"text-slate-400 hover:text-white"}`}>⚡️ ปกติ</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5 relative z-10 pt-1">
          <div className="relative group cursor-pointer" onClick={playWelcomeVoice} title="คลิกฟังเสียงต้อนรับภาษาจีน!">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-950 border-2 border-amber-400/80 shrink-0 shadow-2xl group-hover:scale-105 transition-transform duration-300">
              <img src={aiAvatarSrc} alt="AI เสี่ยวอวี่" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-1.5 rounded-full bg-red-600/90 text-amber-300 border border-amber-400 shadow-lg flex items-center gap-1 text-[11px] font-bold">
                  <Volume2 className="h-4 w-4 animate-bounce text-amber-300" /> ฟังเสียง 🔊
                </div>
              </div>
              {activeSpeechText && (
                <div className="absolute bottom-0 inset-x-0 bg-slate-950/90 p-1 flex items-center justify-center gap-1 border-t border-amber-500/40">
                  <span className="w-1.5 h-3 bg-amber-400 animate-bounce" /><span className="w-1.5 h-5 bg-red-500 animate-bounce delay-75" /><span className="w-1.5 h-2 bg-amber-300 animate-bounce delay-150" />
                  <span className="text-[10px] font-black text-amber-300 ml-1">กำลังพูด...</span>
                </div>
              )}
            </div>
            <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-red-600 text-[10px] font-black text-white shadow-md border border-red-400 flex items-center gap-1"><Zap className="h-3 w-3" /> AI 小语</span>
          </div>
          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <div className="inline-block px-3 py-0.5 rounded-xl bg-red-500/20 border border-red-500/30 text-[11px] font-bold text-red-300">🤖 HSK 1 Lesson 01</div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight drop-shadow-md">AI 小语，你好！</h1>
            <p className="text-xs sm:text-sm font-bold text-amber-300">AI Xiǎoyǔ, nǐ hǎo! (สวัสดี AI เสี่ยวอวี่!)</p>
          </div>
        </div>
      </header>

      {/* Sub-Routes Switcher Navigation Bar */}
      <nav className="sticky top-3 z-40 rounded-3xl bg-slate-950/95 border-2 border-red-500/40 p-2 backdrop-blur-xl shadow-2xl space-y-2">
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "learning", path: "/learning", icon: "📖", title: "1. บทเรียนและควิซ", progress: lessonProgressPercent, color: "from-amber-600 to-red-600" },
            { id: "minigame", path: "/minigame", icon: "🎮", title: "2. มินิเกม", progress: gameProgressPercent, color: "from-emerald-600 to-teal-600" },
            { id: "practice", path: "/practice", icon: "✍️", title: "3. แบบฝึกหัด", progress: exerciseProgressPercent, color: "from-purple-600 to-indigo-600" }
          ].map((tab) => {
            const isActive = subRoute === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateTo(tab.id)}
                className={`py-3 px-2 sm:px-4 rounded-2xl transition-all duration-300 relative flex flex-col items-center justify-center space-y-1 border ${
                  isActive
                    ? `bg-gradient-to-r ${tab.color} text-white border-amber-300/80 shadow-lg scale-[1.02] font-black`
                    : "bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black">
                  <span>{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.title}</span>
                  <span className="sm:hidden">{tab.title.split('.')[1]}</span>
                </div>
                <div className="w-full max-w-[120px] bg-slate-950/80 rounded-full h-1.5 overflow-hidden border border-slate-800">
                  <div className="bg-amber-400 h-full transition-all duration-500" style={{ width: `${tab.progress}%` }} />
                </div>
                <span className="text-[9px] font-bold text-amber-300">{tab.progress}% สำเร็จ</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
