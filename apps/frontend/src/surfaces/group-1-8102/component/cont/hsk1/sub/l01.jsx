import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  BookOpen,
  ArrowLeft,
  MessageSquare,
  Volume2,
  CheckCircle2,
  Sparkles,
  Flame,
  Award,
  RefreshCw
} from "../../../ui/icon/index.jsx";

import {
  HAS_IMAGE,
  LESSON_OBJECTIVES,
  CULTURE_TIPS,
  ESSENTIAL_20_PHRASES,
  MAIN_20_VOCAB,
  CHAT_SCENARIOS,
  INITIALS_DATA,
  FINALS_DATA,
  TONE_DRILL,
  TRANSLATION_QUIZ,
  DIALOGUE_MATCH,
  SHUFFLED_ANSWERS
} from "./data/l01Data.js";

// Inline Custom Icons
function Sliders({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  );
}

function Gamepad2({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5M9 5m6 0a3 3 0 013 3v8a3 3 0 01-3 3H9a3 3 0 01-3-3V8a3 3 0 013-3h6zM6 11h4m-2-2v4m7-2h.01M17 13h.01" />
    </svg>
  );
}

function Zap({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function Square({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 6h12v12H6z" />
    </svg>
  );
}

const getAssetPath = (filename) => {
  try {
    return new URL(`../../../../doc/HSK1/lesson-01/assets/vocabulary/${filename}`, import.meta.url).href;
  } catch (e) {
    return `/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/${filename}`;
  }
};
const AI_XIAOYU_FALLBACK = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80";

// Web Audio API Sound Effects
const playSuccessSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx(); const now = ctx.currentTime;
    const o1 = ctx.createOscillator(); const g1 = ctx.createGain();
    o1.type="sine"; o1.frequency.setValueAtTime(523.25,now); g1.gain.setValueAtTime(0.15,now); g1.gain.exponentialRampToValueAtTime(0.001,now+0.3);
    o1.connect(g1); g1.connect(ctx.destination); o1.start(now); o1.stop(now+0.3);
    const o2 = ctx.createOscillator(); const g2 = ctx.createGain();
    o2.type="sine"; o2.frequency.setValueAtTime(659.25,now+0.1); g2.gain.setValueAtTime(0.2,now+0.1); g2.gain.exponentialRampToValueAtTime(0.001,now+0.5);
    o2.connect(g2); g2.connect(ctx.destination); o2.start(now+0.1); o2.stop(now+0.5);
  } catch(e){}
};
const playErrorSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx(); const now = ctx.currentTime;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type="sawtooth"; o.frequency.setValueAtTime(150,now); o.frequency.linearRampToValueAtTime(100,now+0.25);
    g.gain.setValueAtTime(0.2,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.25);
    o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now+0.25);
  } catch(e){}
};

export function SubjectL01({ onBack }) {
  // Speech Engine States
  const [activeSpeechText, setActiveSpeechText] = useState(null);
  const [voicePaceMode, setVoicePaceMode] = useState("normal");
  const [voiceStatus, setVoiceStatus] = useState("loading");
  const chineseVoiceRef = useRef(null);
  const femaleChineseVoiceRef = useRef(null);
  const maleChineseVoiceRef = useRef(null);

  // UI Control & Display Toggles
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showPinyin, setShowPinyin] = useState(true);
  const [showThai, setShowThai] = useState(true);
  const [showEnglish, setShowEnglish] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(false);

  // Active Section Stepper
  const [activeSection, setActiveSection] = useState("phrases");

  // Chat Scenarios State
  const [activeChatScenarioId, setActiveChatScenarioId] = useState("intro");

  // Voice Resolution Engine with Dual Speaker Profile Matching
  const resolveChineseVoice = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) { setVoiceStatus("unavailable"); return; }
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    const female = voices.find(v => /^zh[-_]/i.test(v.lang) && /xiaoxiao|yaoyao|huihui|lili|female|Google.*中文|Google.*Chinese|Google.*Mandarin/i.test(v.name))
      || voices.find(v => /^zh[-_]/i.test(v.lang));

    const male = voices.find(v => /^zh[-_]/i.test(v.lang) && /yunyang|yunxi|kangkang|yun|male|boy/i.test(v.name))
      || voices.find(v => /^zh[-_]/i.test(v.lang) && v !== female)
      || female;

    const resolved = female || male || null;
    if (resolved) {
      femaleChineseVoiceRef.current = female || resolved;
      maleChineseVoiceRef.current = male || resolved;
      chineseVoiceRef.current = resolved;
      setVoiceStatus("ready");
    } else {
      chineseVoiceRef.current = null;
      setVoiceStatus("unavailable");
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) { setVoiceStatus("unavailable"); return; }
    resolveChineseVoice();
    const synth = window.speechSynthesis;
    synth.addEventListener("voiceschanged", resolveChineseVoice);
    const t = setTimeout(() => { if (!chineseVoiceRef.current) resolveChineseVoice(); }, 1000);
    return () => { synth.removeEventListener("voiceschanged", resolveChineseVoice); clearTimeout(t); };
  }, [resolveChineseVoice]);

  const speak = useCallback((chineseText, customRate = null, onEndCallback = null) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!chineseVoiceRef.current) {
      setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน");
      setTimeout(() => setActiveSpeechText(null), 2000);
      return;
    }
    window.speechSynthesis.cancel();
    const rate = customRate || (voicePaceMode === "slow" ? 0.65 : 0.88);
    const u = new SpeechSynthesisUtterance(chineseText);
    u.voice = femaleChineseVoiceRef.current || chineseVoiceRef.current;
    u.lang = u.voice.lang;
    u.rate = rate;
    u.pitch = 1.15;
    u.onstart = () => setActiveSpeechText(chineseText);
    u.onend = () => {
      setActiveSpeechText(null);
      if (onEndCallback) onEndCallback();
    };
    u.onerror = () => {
      setActiveSpeechText(null);
      if (onEndCallback) onEndCallback();
    };
    window.speechSynthesis.speak(u);
  }, [voicePaceMode]);

  // Distinct Speaker Voice Engine (AI Xiaoyu vs User)
  const speakAs = useCallback((chineseText, isAI = true, customRate = null) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!chineseVoiceRef.current) {
      setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน");
      setTimeout(() => setActiveSpeechText(null), 2000);
      return;
    }
    window.speechSynthesis.cancel();
    const rate = customRate || (voicePaceMode === "slow" ? 0.65 : 0.88);
    const u = new SpeechSynthesisUtterance(chineseText);

    if (isAI) {
      u.voice = femaleChineseVoiceRef.current || chineseVoiceRef.current;
      u.pitch = 1.22; // Cute female pitch (Miku style)
    } else {
      u.voice = maleChineseVoiceRef.current || chineseVoiceRef.current;
      u.pitch = 0.86; // Distinct deeper pitch for User/Speaker A
    }

    u.lang = u.voice.lang;
    u.rate = rate;
    u.onstart = () => setActiveSpeechText(chineseText);
    u.onend = () => setActiveSpeechText(null);
    u.onerror = () => setActiveSpeechText(null);
    window.speechSynthesis.speak(u);
  }, [voicePaceMode]);

  const playWelcomeVoice = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!chineseVoiceRef.current) { setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน"); setTimeout(() => setActiveSpeechText(null), 2500); return; }
    window.speechSynthesis.cancel();
    const msg = "你好！我是AI小语，欢迎来到智能中文课堂！让我们开始学习吧！";
    const u = new SpeechSynthesisUtterance(msg);
    u.voice = femaleChineseVoiceRef.current || chineseVoiceRef.current;
    u.lang = u.voice.lang; u.rate = voicePaceMode === "slow" ? 0.65 : 0.88; u.pitch = 1.20;
    u.onstart = () => setActiveSpeechText(msg); u.onend = () => setActiveSpeechText(null); u.onerror = () => setActiveSpeechText(null);
    window.speechSynthesis.speak(u);
  };

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setActiveSpeechText(null);
  }, []);

  // Speak dialogue scenario messages in sequence with distinct speaker voices!
  const speakDialogue = (messages) => {
    if (!chineseVoiceRef.current) { setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน"); setTimeout(() => setActiveSpeechText(null), 2000); return; }
    window.speechSynthesis.cancel();

    let i = 0;
    const speakNextLine = () => {
      if (i >= messages.length) {
        setActiveSpeechText(null);
        return;
      }
      const line = messages[i];
      i++;
      const u = new SpeechSynthesisUtterance(line.zh);
      if (line.isAI) {
        u.voice = femaleChineseVoiceRef.current || chineseVoiceRef.current;
        u.pitch = 1.22;
      } else {
        u.voice = maleChineseVoiceRef.current || chineseVoiceRef.current;
        u.pitch = 0.86;
      }
      u.lang = u.voice.lang;
      u.rate = voicePaceMode === "slow" ? 0.65 : 0.85;
      u.onstart = () => setActiveSpeechText(line.zh);
      u.onend = () => setTimeout(speakNextLine, 350);
      u.onerror = () => setTimeout(speakNextLine, 350);
      window.speechSynthesis.speak(u);
    };

    speakNextLine();
  };

  // Image error handling & AI avatar
  const [imgErrors, setImgErrors] = useState({});
  const handleImageError = (id) => setImgErrors(prev => ({ ...prev, [id]: true }));
  const [aiImgError, setAiImgError] = useState(false);
  const aiAvatarSrc = aiImgError ? AI_XIAOYU_FALLBACK : getAssetPath("ai_xiaoyu.png");

  // Learning States
  const [audioSpeed, setAudioSpeed] = useState(0.85);
  const filteredPhrases = ESSENTIAL_20_PHRASES.filter(p => selectedCategory === "all" || p.category === selectedCategory);

  // Phase 2: Game States
  const [g1Ans, setG1Ans] = useState({});
  const g1Q = [
    { id:1, target:"bā", audio:"八", opts:["bā","pá","mǎ","fà"] },
    { id:2, target:"máo", audio:"毛", opts:["mā","máo","mǎo","mào"] },
    { id:3, target:"gǒu", audio:"狗", opts:["gōu","góu","gǒu","gòu"] },
    { id:4, target:"chá", audio:"茶", opts:["chā","chá","chǎ","chà"] },
    { id:5, target:"xué", audio:"学", opts:["xiē","xué","xǔe","xuè"] }
  ];
  const [g2Ans, setG2Ans] = useState({});
  const g2Q = [
    { id:1, audio:"八", fin:"ā", tgt:"b", opts:["b","p","m","f"] },
    { id:2, audio:"他", fin:"ā", tgt:"t", opts:["d","t","n","l"] },
    { id:3, audio:"狗", fin:"ǒu", tgt:"g", opts:["g","k","h","j"] },
    { id:4, audio:"茶", fin:"á", tgt:"ch", opts:["zh","ch","sh","r"] },
    { id:5, audio:"喝", fin:"ē", tgt:"h", opts:["g","k","h","f"] }
  ];
  const [selMatch, setSelMatch] = useState(null);
  const [g3Match, setG3Match] = useState({});
  const MATCH_5 = MAIN_20_VOCAB.filter(v => HAS_IMAGE.includes(v.id));

  // Exercises
  const [toneDone, setToneDone] = useState({});
  const [transAns, setTransAns] = useState({});
  const [selDlgQ, setSelDlgQ] = useState(null);
  const [dlgMatch, setDlgMatch] = useState({});

  // Scoring
  const g1Score = g1Q.filter(q => g1Ans[q.id] === q.target).length;
  const g2Score = g2Q.filter(q => g2Ans[q.id] === q.tgt).length;
  const g3Score = Object.keys(g3Match).filter(k => g3Match[k] === k).length;
  const toneScore = Object.values(toneDone).filter(Boolean).length;
  const transScore = TRANSLATION_QUIZ.filter(q => transAns[q.id] === q.answer).length;
  const dlgScore = DIALOGUE_MATCH.filter(q => dlgMatch[q.id] === q.a).length;
  const totalScore = g1Score + g2Score + g3Score + toneScore + transScore + dlgScore;
  const maxScore = 30;

  const resetAll = () => {
    setG1Ans({}); setG2Ans({}); setG3Match({}); setSelMatch(null);
    setToneDone({}); setTransAns({}); setSelDlgQ(null); setDlgMatch({});
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Vocab card renderer
  const VocabCard = ({ item }) => {
    const hasFile = item.file && HAS_IMAGE.includes(item.id);
    const hasErr = imgErrors[item.id];
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.2)] transition-all p-3.5 flex flex-col justify-between space-y-2 group">
        <div>
          {hasFile && !hasErr ? (
            <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative mb-2">
              <img src={getAssetPath(item.file)} alt={item.word} onError={() => handleImageError(item.id)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <button type="button" onClick={(e) => { e.stopPropagation(); speak(item.word); }} className="absolute top-1.5 right-1.5 p-1.5 rounded-xl bg-slate-950/90 text-amber-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30 shadow-md" title="ฟังเสียง">
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-slate-900 via-slate-850 to-slate-800 border border-slate-700/80 flex items-center justify-center relative mb-2 shadow-inner">
              <span className="text-4xl group-hover:scale-110 transition-transform">{item.emoji}</span>
              <button type="button" onClick={(e) => { e.stopPropagation(); speak(item.word); }} className="absolute top-1.5 right-1.5 p-1.5 rounded-xl bg-slate-950/90 text-amber-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30 shadow-md" title="ฟังเสียง">
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
          <div className="flex items-center justify-between gap-1">
            <span className="text-xl font-black text-red-400">{item.word}</span>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-red-500/10 text-red-300 border border-red-500/30">{item.pos} {item.posLabel}</span>
          </div>
        </div>

        <div className="space-y-0.5 border-t border-slate-800/80 pt-2">
          {showPinyin && <div className="text-xs font-bold text-amber-300">{item.pinyin}</div>}
          {showThai && <div className="text-xs text-slate-200">{item.th}</div>}
          {showEnglish && <div className="text-[11px] text-cyan-300">{item.en}</div>}
        </div>
      </div>
    );
  };

  return (
    <div className={`space-y-10 animate-fade-in max-w-5xl mx-auto pb-32 px-2 sm:px-4 text-slate-100 ${lowDataMode ? "disable-animations" : ""}`}>
      {onBack && (
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-slate-900/90 px-4 py-2.5 text-xs font-bold text-amber-300 hover:bg-red-500/20 transition-all shadow-md backdrop-blur-md">
          <ArrowLeft className="h-4 w-4" /> กลับสู่รายการบทเรียน HSK 1
        </button>
      )}

      {/* ========== STICKY STEPPER NAVIGATION BAR ========== */}
      <nav className="sticky top-3 z-40 rounded-2xl bg-slate-950/90 border border-red-500/30 p-2 backdrop-blur-xl shadow-2xl flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
        {[
          { id: "phrases", label: "01 💬 20 ประโยค" },
          { id: "tone-lab", label: "02 🎵 Tone Lab" },
          { id: "vocab", label: "03 📘 คลังศัพท์ 20 คำ" },
          { id: "pinyin-table", label: "04 🔤 พยัญชนะ/สระ" },
          { id: "culture-tips", label: "05 💡 เกร็ดไวยากรณ์" },
          { id: "chat-window", label: "06 🗣️ แชตโต้ตอบ" },
          { id: "playground", label: "07 🎮 แบบฝึกหัด" }
        ].map((step) => (
          <button
            key={step.id}
            type="button"
            onClick={() => scrollToSection(step.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all flex items-center gap-1 border ${
              activeSection === step.id
                ? "bg-gradient-to-r from-red-600 to-amber-600 text-white border-amber-400/80 shadow-md scale-[1.02]"
                : "bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
            }`}
          >
            {step.label}
          </button>
        ))}
      </nav>

      {/* ========== WELCOME HERO & OBJECTIVES ========== */}
      <header className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/90 via-slate-900/95 to-slate-950 p-6 sm:p-10 backdrop-blur-xl shadow-[0_0_40px_rgba(239,68,68,0.18)] space-y-6">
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

          {/* DISPLAY TOGGLES & SPEED CONTROL */}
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

        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10 pt-2">
          <div className="relative group cursor-pointer" onClick={playWelcomeVoice} title="คลิกฟังเสียงต้อนรับภาษาจีน!">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-slate-950 border-2 border-amber-400/80 shrink-0 shadow-2xl group-hover:scale-105 transition-transform duration-300">
              <img src={aiAvatarSrc} alt="AI เสี่ยวอวี่" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-2 rounded-full bg-red-600/90 text-amber-300 border border-amber-400 shadow-lg flex items-center gap-1 text-xs font-bold">
                  <Volume2 className="h-5 w-5 animate-bounce text-amber-300" /> ฟังเสียง 🔊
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
          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="inline-block px-3 py-1 rounded-xl bg-red-500/20 border border-red-500/30 text-xs font-bold text-red-300 mb-1">🤖 HSK 1 Lesson 01</div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">AI 小语，你好！</h1>
            <p className="text-sm sm:text-base font-bold text-amber-300">AI Xiǎoyǔ, nǐ hǎo! (สวัสดี AI เสี่ยวอวี่!)</p>
            <p className="text-xs text-slate-300">(💡 <em>คลิกที่รูปน้องเสี่ยวอวี่เพื่อฟังเสียงต้อนรับภาษาจีน!</em>)</p>
          </div>
        </div>

        {/* Embedded Lesson Objectives Grid */}
        <div className="border-t border-slate-800/80 pt-6 space-y-3">
          <h3 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <span>🎯 วัตถุประสงค์การเรียนรู้ประจำบท (Lesson Objectives)</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {LESSON_OBJECTIVES.map((obj, i) => (
              <div key={i} className="rounded-2xl bg-slate-950/70 p-3.5 border border-slate-800/80 space-y-1 hover:border-amber-500/40 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{obj.icon}</span>
                  <span className="text-xs font-black text-white">{obj.title}</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{obj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ========== PHASE 1: LEARNING ========== */}
      <div className="space-y-10">
        <div className="flex items-center gap-3 border-b border-red-500/30 pb-3">
          <span className="px-3.5 py-1 rounded-xl bg-red-600 text-white font-black text-xs uppercase tracking-wider shadow-md">Phase 1</span>
          <h2 className="text-2xl font-black text-white">📘 ส่วนบทเรียน Interactive</h2>
        </div>

        {/* S1: 20 Everyday Phrases */}
        <section id="phrases" className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20"><BookOpen className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">ส่วนที่ 1: 20 ประโยคสนทนาติดปาก</h3>
                <p className="text-xs text-slate-400">ฝึกฟังและออกเสียง 20 ประโยคจีนที่ใช้บ่อยที่สุด</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              {[{id:"all",l:"🌟 ทั้งหมด"},{id:"greeting",l:"👋 ทักทาย"},{id:"courtesy",l:"🙏 มารยาท"},{id:"intro",l:"🙋‍♂️ แนะนำตัว"},{id:"daily",l:"⚡️ ติดปาก"}].map(c => (
                <button key={c.id} type="button" onClick={() => setSelectedCategory(c.id)} className={`px-2.5 py-1 rounded-lg font-bold transition-all ${selectedCategory===c.id?"bg-red-600 text-white shadow-md":"text-slate-400 hover:text-white"}`}>{c.l}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredPhrases.map((p) => (
              <div key={p.id} className={`rounded-2xl p-4 border transition-all flex flex-col justify-between space-y-2 ${activeSpeechText===p.zh?"bg-slate-950 border-amber-400 ring-2 ring-amber-400/50":"bg-slate-950/80 border-slate-800 hover:border-red-500/40"}`}>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800">#{p.id}</span>
                    <button type="button" onClick={() => speak(p.zh)} className="p-1.5 rounded-lg bg-red-600/20 text-red-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30 flex items-center gap-1 text-[11px] font-bold"><Volume2 className="h-3.5 w-3.5" />ฟัง</button>
                  </div>
                  <div className="text-2xl font-black text-red-400 pt-1">{p.zh}</div>
                  {showPinyin && <div className="text-xs font-bold text-amber-300">{p.pinyin}</div>}
                  {showThai && <div className="text-xs text-slate-200">{p.th}</div>}
                </div>
                <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-800/80 italic">💡 {p.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* S2: Tone Lab */}
        <section id="tone-lab" className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20"><Flame className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">ส่วนที่ 2: ห้องปฏิบัติการวรรณยุกต์ (Tone Lab)</h3>
              <p className="text-xs text-slate-400">ทดลองฟังเสียงวรรณยุกต์ 4 เสียง พร้อมปรับความเร็ว</p>
            </div>
          </div>
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300"><Sliders className="h-4 w-4" /> ความเร็วเสียง: {audioSpeed}x</div>
            <input type="range" min="0.5" max="1.5" step="0.1" value={audioSpeed} onChange={e => setAudioSpeed(parseFloat(e.target.value))} className="w-full sm:w-64 accent-amber-500 cursor-pointer" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { tone:"一声 (เสียง 1)", mark:"ā", pitch:"55", desc:"สูงราบสม่ำเสมอ", sample:"bā (八 แปด)", text:"八" },
              { tone:"二声 (เสียง 2)", mark:"á", pitch:"35", desc:"ขึ้นสูงจากกลาง", sample:"bá (拔 ถอน)", text:"拔" },
              { tone:"三声 (เสียง 3)", mark:"ǎ", pitch:"214", desc:"กดต่ำทุ้มลึก", sample:"bǎ (把 จับ)", text:"把" },
              { tone:"四声 (เสียง 4)", mark:"à", pitch:"51", desc:"ตกจากสูงลงต่ำ", sample:"bà (爸 พ่อ)", text:"爸" }
            ].map((t,i) => (
              <div key={i} className="rounded-2xl bg-slate-950/90 p-4 border border-amber-500/20 space-y-3 hover:border-amber-500/50 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400">{t.tone}</span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">Pitch {t.pitch}</span>
                </div>
                <div className="text-4xl font-black text-red-400 my-2">{t.mark}</div>
                <p className="text-xs text-slate-400">{t.desc}</p>
                <div className="text-xs font-semibold text-amber-300">ตัวอย่าง: {t.sample}</div>
                <button type="button" onClick={() => speak(t.text, audioSpeed)} className="w-full py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-500/30 transition-colors">
                  <Volume2 className="h-4 w-4" /> ฟังเสียง
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* S3: 20 Vocabulary Gallery */}
        <section id="vocab" className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><BookOpen className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">ส่วนที่ 3: คลังคำศัพท์ 20 คำ (Vocabulary Gallery)</h3>
              <p className="text-xs text-slate-400">คำศัพท์ HSK1 บทที่ 1 ครบ 20 คำ พร้อมป้ายกำกับประเภทคำ (Part of Speech)</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {MAIN_20_VOCAB.map(item => <VocabCard key={item.id} item={item} />)}
          </div>
        </section>

        {/* S4: Initials & Finals Reference */}
        <section id="pinyin-table" className="rounded-3xl border border-cyan-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"><BookOpen className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">ส่วนที่ 4: ตารางพยัญชนะต้น & สระ (Initials & Finals)</h3>
              <p className="text-xs text-slate-400">ตารางอ้างอิง 11 พยัญชนะต้น (声母) + 15 สระ (韵母) พร้อมตัวอย่าง</p>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-black text-cyan-300">🔤 พยัญชนะต้น (声母 Initials) — 11 ตัว</h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {INITIALS_DATA.map((d,i) => (
                <div key={i} className="rounded-xl bg-slate-950 p-3 border border-slate-800 hover:border-cyan-500/40 transition-all text-center space-y-1">
                  <div className="text-2xl font-black text-cyan-400">{d.initial}</div>
                  <div className="text-xs text-slate-400">{d.example} {showPinyin && `(${d.pinyin})`}</div>
                  {showThai && <div className="text-[10px] text-slate-500">{d.th}</div>}
                  <button type="button" onClick={() => speak(d.example)} className="mt-1 px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 text-[10px] font-bold hover:bg-cyan-500/30 transition-colors flex items-center gap-1 mx-auto">
                    <Volume2 className="h-3 w-3" /> ฟัง
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-black text-cyan-300">🔡 สระ (韵母 Finals) — 15 ตัว</h4>
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-5 gap-2">
              {FINALS_DATA.map((d,i) => (
                <div key={i} className="rounded-xl bg-slate-950 p-3 border border-slate-800 hover:border-cyan-500/40 transition-all text-center space-y-1">
                  <div className="text-xl font-black text-amber-400">{d.final}</div>
                  <div className="text-xs text-slate-400">{d.example} {showPinyin && `(${d.pinyin})`}</div>
                  {showThai && <div className="text-[10px] text-slate-500">{d.th}</div>}
                  <button type="button" onClick={() => speak(d.example)} className="mt-1 px-2 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-[10px] font-bold hover:bg-amber-500/30 transition-colors flex items-center gap-1 mx-auto">
                    <Volume2 className="h-3 w-3" /> ฟัง
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* S5: Culture & Grammar Note Cards */}
        <section id="culture-tips" className="rounded-3xl border border-purple-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20"><Sparkles className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">ส่วนที่ 5: เกร็ดไวยากรณ์ & วัฒนธรรมน่ารู้ (Culture & Grammar Notes)</h3>
              <p className="text-xs text-slate-400">เกร็ดความรู้สำคัญในการใช้ภาษาจีนให้ถูกต้องและสุภาพในชีวิตจริง</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CULTURE_TIPS.map((tip, i) => (
              <div key={i} className="rounded-2xl bg-slate-950 p-5 border border-purple-500/20 space-y-3 hover:border-purple-500/50 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{tip.icon}</span>
                    <h4 className="text-sm font-black text-white">{tip.title}</h4>
                  </div>
                </div>
                <div className="text-lg font-black text-amber-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span>{tip.zh}</span>
                  <button type="button" onClick={() => speak(tip.zh)} className="p-1 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/40"><Volume2 className="h-4 w-4" /></button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* S6: Extended AI Chat Window with Multiple Scenarios & Distinct Voices */}
        <section id="chat-window" className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20">
                <MessageSquare className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  ส่วนที่ 6: ห้องสนทนาโต้ตอบหลากสถานการณ์ (Extended AI Chat Window)
                </h3>
                <p className="text-xs text-slate-400">
                  แชตโต้ตอบยาวและมีมิติ พร้อมเสียงพูดที่แตกต่างกันอย่างชัดเจนระหว่างผู้เรียนกับ AI เสี่ยวอวี่
                </p>
              </div>
            </div>
          </div>

          {/* Scenario Selector Chips */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-400 block">เลือกสถานการณ์สนทนา (6 Scenarios):</span>
            <div className="flex flex-wrap gap-2">
              {CHAT_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActiveChatScenarioId(sc.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                    activeChatScenarioId === sc.id
                      ? "bg-gradient-to-r from-red-600 to-amber-600 text-white border-amber-400/60 shadow-lg font-black scale-[1.02]"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  <span>{sc.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Current Active Scenario Description & Controls */}
          {(() => {
            const currentScenario = CHAT_SCENARIOS.find(s => s.id === activeChatScenarioId) || CHAT_SCENARIOS[0];
            return (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 flex-wrap gap-2">
                  <div>
                    <span className="text-sm font-black text-amber-300">{currentScenario.title}</span>
                    <p className="text-xs text-slate-400">{currentScenario.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakDialogue(currentScenario.messages)}
                    className="px-4 py-2 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center gap-2 hover:bg-red-500 transition-colors shadow-md"
                  >
                    <Volume2 className="h-4 w-4" /> 🔊 เล่นเสียงบทสนทนานี้ทั้งหมด (เสียงโต้ตอบ 2 ตัวละคร)
                  </button>
                </div>

                {/* Chat Bubbles */}
                <div className="space-y-4 bg-slate-950/90 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-inner max-h-[500px] overflow-y-auto">
                  {currentScenario.messages.map((d, idx) => (
                    <div key={idx} className={`flex items-start gap-3 ${d.isAI ? "flex-row" : "flex-row-reverse"}`}>
                      <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-700 shadow-md">
                        {d.isAI ? (
                          <img
                            src={aiAvatarSrc}
                            alt="AI Xiaoyu"
                            onError={() => setAiImgError(true)}
                            className="w-full h-full object-cover cursor-pointer"
                            onClick={playWelcomeVoice}
                            title="ฟังเสียงต้อนรับ"
                          />
                        ) : (
                          <div className="w-full h-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-black text-xs">
                            คุณ
                          </div>
                        )}
                      </div>

                      <div className={`max-w-[80%] rounded-2xl p-4 border space-y-1.5 shadow-md ${
                        d.isAI ? "bg-slate-900 border-red-500/30 rounded-tl-none text-left" : "bg-amber-950/40 border-amber-500/30 rounded-tr-none text-right"
                      }`}>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-base font-black text-white">{d.zh}</span>
                          <button
                            type="button"
                            onClick={() => speakAs(d.zh, d.isAI)}
                            className="p-1.5 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/40 transition-colors"
                            title={d.isAI ? "ฟังเสียง AI เสี่ยวอวี่" : "ฟังเสียงผู้เรียน"}
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        {showPinyin && <div className="text-xs font-semibold text-amber-300">{d.pinyin}</div>}
                        {showThai && <div className="text-xs text-slate-300">{d.th}</div>}
                        {showEnglish && <div className="text-xs text-cyan-300">{d.en}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </section>
      </div>

      {/* ========== PHASE 2: PLAYGROUND ========== */}
      <div id="playground" className="space-y-10 pt-6">
        <div className="flex items-center justify-between border-b border-amber-500/40 pb-3 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1 rounded-xl bg-amber-500 text-black font-black text-xs uppercase tracking-wider shadow-md">Phase 2</span>
            <h2 className="text-2xl font-black text-white">🎮 Playground & แบบฝึกหัด</h2>
          </div>
          <div className="text-xs font-bold text-amber-300 bg-amber-950/60 px-4 py-1.5 rounded-xl border border-amber-500/30">
            คะแนนรวม: {totalScore} / {maxScore}
          </div>
        </div>

        {/* G1: Audio Word Ring */}
        <section className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">เกม 1: เลือกพยางค์จากเสียง (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">กดฟังเสียงแล้วคลิกพยางค์ที่ถูกต้อง</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">{g1Score}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {g1Q.map(q => (
              <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">ข้อ {q.id}</span>
                  <button type="button" onClick={() => speak(q.audio)} className="px-3 py-1.5 rounded-xl bg-amber-500 text-black font-black text-xs flex items-center gap-1 shadow-md hover:bg-amber-400"><Volume2 className="h-4 w-4" /> ฟัง 🔊</button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {q.opts.map(o => {
                    const sel = g1Ans[q.id]===o, cor = o===q.target;
                    return <button key={o} type="button" onClick={() => { setG1Ans(p=>({...p,[q.id]:o})); cor?playSuccessSound():playErrorSound(); }}
                      className={`py-3 rounded-2xl border text-center font-bold text-sm transition-all ${sel?(cor?"bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-4 ring-emerald-500/40 font-black":"bg-red-500/20 border-red-500 text-red-300 ring-4 ring-red-500/40"):"bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500/40"}`}>{o}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* G2: Fill Initial */}
        <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">เกม 2: เติมพยัญชนะต้น (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">ฟังเสียงเต็มแล้วเลือกพยัญชนะต้น</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">{g2Score}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {g2Q.map(q => (
              <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">ข้อ {q.id}:</span>
                    <div className="text-xl font-black text-amber-400 bg-slate-900 px-3 py-1 rounded-xl border border-slate-800">
                      <span className="text-red-400 underline decoration-wavy underline-offset-4">{g2Ans[q.id]||"_"}</span><span>{q.fin}</span>
                    </div>
                  </div>
                  <button type="button" onClick={() => speak(q.audio)} className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center gap-1 shadow-md hover:bg-red-500"><Volume2 className="h-4 w-4" /> ฟัง 🔊</button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {q.opts.map(o => {
                    const sel = g2Ans[q.id]===o, cor = o===q.tgt;
                    return <button key={o} type="button" onClick={() => { setG2Ans(p=>({...p,[q.id]:o})); cor?playSuccessSound():playErrorSound(); }}
                      className={`py-2.5 rounded-xl border text-center font-bold text-sm transition-all ${sel?(cor?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black":"bg-red-500/20 border-red-500 text-red-300 font-black"):"bg-slate-900 border-slate-800 text-slate-200 hover:border-red-500/40"}`}>{o}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* G3: Click to Match */}
        <section className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">เกม 3: จับคู่คำศัพท์กับรูปภาพ (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">คลิกเลือกคำศัพท์ → คลิกจับคู่รูป</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">{g3Score}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-400 block mb-2">คลิกเลือกคำศัพท์</span>
              {MATCH_5.map(v => {
                const matched = g3Match[v.id]===v.id;
                return <button key={v.id} type="button" onClick={() => setSelMatch(v)}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${matched?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black":selMatch?.id===v.id?"bg-amber-500/20 border-amber-500 text-amber-300 ring-2 ring-amber-500/50":"bg-slate-950 border-slate-800 text-slate-200 hover:border-emerald-500/40"}`}>
                  <div className="flex items-center gap-3"><span className="text-lg font-black text-red-400">{v.word}</span><span className="text-xs font-bold text-amber-300">({v.pinyin})</span></div>
                  {matched && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                </button>;
              })}
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 block mb-2">คลิกจับคู่รูปภาพ</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[MATCH_5[2],MATCH_5[0],MATCH_5[4],MATCH_5[1],MATCH_5[3]].map(img => (
                  <button key={img.id} type="button" onClick={() => { if(selMatch){setG3Match(p=>({...p,[selMatch.id]:img.id})); selMatch.id===img.id?playSuccessSound():playErrorSound(); setSelMatch(null);} }}
                    className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-emerald-500 transition-all p-1">
                    <img src={getAssetPath(img.file)} alt="" onError={() => handleImageError(img.id)} className="w-full h-full object-cover rounded-xl" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs">คลิกจับคู่</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* E1: Tone Reading Drill */}
        <section className="rounded-3xl border border-purple-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">แบบฝึกหัด 1: ฝึกอ่านออกเสียงวรรณยุกต์ (5 กลุ่ม)</h3>
                <p className="text-xs text-slate-400">กดฟังเสียงแต่ละตัวอักษร ฝึกพูดตาม แล้วกดเช็ค ✅</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">{toneScore}/5</span>
          </div>
          <div className="space-y-3">
            {TONE_DRILL.map(group => (
              <div key={group.id} className={`bg-slate-950 p-4 rounded-2xl border transition-all ${toneDone[group.id]?"border-emerald-500/50 bg-emerald-950/20":"border-slate-800"}`}>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs font-bold text-slate-400">กลุ่ม {group.id}:</span>
                    {group.tones.map((tone, idx) => (
                      <button key={idx} type="button" onClick={() => speak(group.chars[idx])} className="px-3 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 transition-colors text-center">
                        <div className="text-lg font-black text-purple-300">{tone}</div>
                        <div className="text-[10px] text-slate-400">{group.chars[idx]}</div>
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={() => { setToneDone(p => ({...p, [group.id]: !p[group.id]})); if(!toneDone[group.id]) playSuccessSound(); }}
                    className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${toneDone[group.id]?"bg-emerald-500 text-black shadow-md":"bg-slate-900 text-slate-400 border border-slate-700 hover:border-emerald-500/50"}`}>
                    {toneDone[group.id] ? "✅ ฝึกแล้ว" : "☐ ฝึกพูดตามแล้วกดเช็ค"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* E2: Dialogue Match */}
        <section className="rounded-3xl border border-pink-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-pink-500/10 text-pink-400 border border-pink-500/20"><MessageSquare className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">แบบฝึกหัด 2: จับคู่บทสนทนา (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">คลิกคำถามซ้าย → คลิกคำตอบขวาที่ถูกต้อง (กด 🔊 เพื่อฟังเสียงได้)</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">{dlgScore}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-pink-400 block mb-2">คำถาม (เลือกก่อน)</span>
              {DIALOGUE_MATCH.map(q => {
                const matched = dlgMatch[q.id] === q.a;
                return <button key={q.id} type="button" onClick={() => setSelDlgQ(q)}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${matched?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black":selDlgQ?.id===q.id?"bg-pink-500/20 border-pink-500 text-pink-300 ring-2 ring-pink-500/50":"bg-slate-950 border-slate-800 text-slate-200 hover:border-pink-500/40"}`}>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={(e) => { e.stopPropagation(); speak(q.q); }} className="p-1.5 rounded-lg bg-pink-500/20 text-pink-300 hover:bg-pink-500/40 transition-colors" title="ฟังเสียงคำถาม">
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    <div><span className="text-sm font-black text-white">{q.q}</span><span className="text-[10px] text-slate-400 ml-2">{q.qTh}</span></div>
                  </div>
                  {matched && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                </button>;
              })}
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 block mb-2">คำตอบ (จับคู่)</span>
              {SHUFFLED_ANSWERS.map(a => (
                <button key={a.id} type="button" onClick={() => { if(selDlgQ){setDlgMatch(p=>({...p,[selDlgQ.id]:a.a})); selDlgQ.a===a.a?playSuccessSound():playErrorSound(); setSelDlgQ(null);} }}
                  className="w-full p-3 rounded-2xl border border-slate-800 bg-slate-950 text-left hover:border-emerald-500/40 transition-all flex items-center justify-between">
                  <div>
                    <span className="text-sm font-black text-white">{a.a}</span><span className="text-[10px] text-slate-400 ml-2">{a.aTh}</span>
                  </div>
                  <button type="button" onClick={(e) => { e.stopPropagation(); speak(a.a); }} className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/40 transition-colors" title="ฟังเสียงคำตอบ">
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* E3: Translation Quiz */}
        <section className="rounded-3xl border border-orange-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-400 border border-orange-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">แบบฝึกหัด 3: แปลคำศัพท์ ไทย → จีน (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">เห็นคำไทย → เลือกคำจีนที่ตรง (มีพินอินกำกับใต้ตัวจีน)</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30">{transScore}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRANSLATION_QUIZ.map(q => (
              <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400">ข้อ {q.id}:</span>
                  <span className="text-lg font-black text-orange-400 bg-orange-500/10 px-4 py-1 rounded-xl border border-orange-500/30">{q.th}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {q.options.map(o => {
                    const sel = transAns[q.id]===o.zh, cor = o.zh===q.answer;
                    return <button key={o.zh} type="button" onClick={() => { setTransAns(p=>({...p,[q.id]:o.zh})); cor?playSuccessSound():playErrorSound(); }}
                      className={`py-2 px-1 rounded-xl border text-center font-bold transition-all flex flex-col items-center justify-center ${sel?(cor?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black shadow-md":"bg-red-500/20 border-red-500 text-red-300 font-black"):"bg-slate-900 border-slate-800 text-slate-200 hover:border-orange-500/40"}`}>
                      <span className="text-base font-black text-white">{o.zh}</span>
                      <span className="text-[10px] text-amber-300 font-normal">{o.pinyin}</span>
                    </button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Diagnostic Center */}
        <section className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950/70 p-6 sm:p-10 text-center space-y-6 shadow-2xl backdrop-blur-xl">
          <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-amber-500/20 to-red-500/20 text-amber-300 border border-amber-500/40 shadow-inner mb-1"><Award className="h-10 w-10" /></div>
          <div>
            <h3 className="text-2xl sm:text-4xl font-black text-white">📊 AI Diagnostic Center</h3>
            <p className="text-xs text-slate-400 mt-1">สรุปคะแนนจากเกม 3 ข้อ + แบบฝึกหัด 3 ข้อ</p>
          </div>

          <div className="max-w-xl mx-auto p-5 rounded-2xl bg-slate-950/80 border border-red-500/30 text-left space-y-3 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400 cursor-pointer" onClick={playWelcomeVoice}><img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" /></div>
              <div>
                <div className="text-xs font-bold text-red-400">AI เสี่ยวอวี่ (Diagnostic Report)</div>
                <div className="text-xs text-amber-300 font-semibold">{totalScore>=24?"Status: Mastered 🚀":totalScore>=14?"Status: Intermediate ⚡️":"Status: Need Practice 🔄"}</div>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed italic">
              {totalScore>=24?`"ยอดเยี่ยมค่ะ! คะแนน ${totalScore}/${maxScore} ระดับเหรียญทอง! คุณเข้าใจพินอิน วรรณยุกต์ คำศัพท์ และบทสนทนาแม่นยำมาก!"`:totalScore>=14?`"ทำได้ดีค่ะ! ${totalScore}/${maxScore} ลองกลับไปทบทวนแล้วเล่นใหม่เพื่อเก็บคะแนนเต็มนะคะ!"`:`"ไม่ต้องกังวลค่ะ! ค่อยๆ ฝึกฟังในเฟส 1 แล้วกลับมาเล่นใหม่ได้ไม่จำกัด!"`}
            </p>
          </div>

          <div className="inline-flex items-center justify-center gap-3 bg-slate-950/90 px-6 py-4 rounded-2xl border border-slate-800 shadow-md flex-wrap">
            {[
              {l:"เกม 1",s:g1Score,m:5,c:"text-amber-400"},
              {l:"เกม 2",s:g2Score,m:5,c:"text-red-400"},
              {l:"เกม 3",s:g3Score,m:5,c:"text-emerald-400"},
              {l:"ฝึกอ่าน",s:toneScore,m:5,c:"text-purple-400"},
              {l:"จับคู่สนทนา",s:dlgScore,m:5,c:"text-pink-400"},
              {l:"แปลคำ",s:transScore,m:5,c:"text-orange-400"}
            ].map((x,i) => (
              <div key={i} className="text-xs text-slate-400 font-bold">{x.l}: <span className={x.c}>{x.s}/{x.m}</span></div>
            ))}
            <div className="text-sm font-black text-white border-l border-slate-700 pl-3">
              รวม: <span className="text-2xl font-black text-amber-400">{totalScore}/{maxScore}</span>
            </div>
          </div>

          <div className="pt-2">
            <button type="button" onClick={resetAll} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-black shadow-xl hover:brightness-110 transition-all border border-red-400/40">
              <RefreshCw className="h-4 w-4" /> รีเซ็ตคะแนนทั้งหมด
            </button>
          </div>
        </section>
      </div>

      {/* Floating Stop Speech Pill (Visible whenever any speech is playing) */}
      {activeSpeechText && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 animate-bounce">
          <button
            type="button"
            onClick={stopSpeech}
            className="px-4 py-2.5 rounded-full bg-red-600/95 text-white font-black text-xs border-2 border-amber-400 shadow-[0_0_20px_rgba(239,68,68,0.6)] flex items-center gap-2 hover:bg-red-500 transition-all backdrop-blur-md"
          >
            <Square className="h-4 w-4 fill-white" />
            <span>🛑 หยุดเล่นเสียงทันที</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default SubjectL01;
