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
  LESSON_OBJECTIVES,
  CULTURE_TIPS,
  VOCAB_GROUPS,
  TONE_QUIZ,
  GRAMMAR_QUIZ,
  CHAT_SCENARIOS,
  DIALOGUE_MATCH
} from "./data/l01Data.js";

function Square({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 6h12v12H6z" />
    </svg>
  );
}

function Settings({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

const AI_XIAOYU_AVATAR = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80";

// Sound Effects Engine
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
  // TTS Engine States
  const [activeSpeechText, setActiveSpeechText] = useState(null);
  const [voicePaceMode, setVoicePaceMode] = useState("normal");
  const [voiceStatus, setVoiceStatus] = useState("loading");
  const chineseVoiceRef = useRef(null);
  const femaleChineseVoiceRef = useRef(null);
  const maleChineseVoiceRef = useRef(null);

  // Settings Dropdown & Display Toggles
  const [showSettings, setShowSettings] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showThai, setShowThai] = useState(true);
  const [showEnglish, setShowEnglish] = useState(false);

  // Game-Feel States: Current Micro-Step (1..5), Streak Counter, Mascot Instant Reaction
  const [currentStep, setCurrentStep] = useState(1);
  const [streak, setStreak] = useState(0);
  const [mascotFeedback, setMascotFeedback] = useState(null);

  // Scenario State
  const [activeScenarioId, setActiveScenarioId] = useState("intro");

  // Step 1: Tone Quiz Ans
  const [toneAns, setToneAns] = useState({});

  // Step 2: Vocab Quizzes Ans (by Group)
  const [vocabAns, setVocabAns] = useState({});

  // Step 3: Grammar Quiz Ans
  const [grammarAns, setGrammarAns] = useState({});

  // Step 4: Dialogue Match Ans
  const [selDlgQ, setSelDlgQ] = useState(null);
  const [dlgAns, setDlgAns] = useState({});

  // TTS Voice Resolver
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

  const speak = useCallback((chineseText, customRate = null) => {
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
    u.onend = () => setActiveSpeechText(null);
    u.onerror = () => setActiveSpeechText(null);
    window.speechSynthesis.speak(u);
  }, [voicePaceMode]);

  const speakAs = useCallback((chineseText, isAI = true) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!chineseVoiceRef.current) {
      setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน");
      setTimeout(() => setActiveSpeechText(null), 2000);
      return;
    }
    window.speechSynthesis.cancel();
    const rate = voicePaceMode === "slow" ? 0.65 : 0.88;
    const u = new SpeechSynthesisUtterance(chineseText);

    if (isAI) {
      u.voice = femaleChineseVoiceRef.current || chineseVoiceRef.current;
      u.pitch = 1.22; // Cute female pitch
    } else {
      u.voice = maleChineseVoiceRef.current || chineseVoiceRef.current;
      u.pitch = 0.86; // Deeper pitch for User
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
    if (!chineseVoiceRef.current) { setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน"); setTimeout(() => setActiveSpeechText(null), 2000); return; }
    window.speechSynthesis.cancel();
    const msg = "你好！我是AI小语，欢迎和我一起玩游戏学中文！";
    const u = new SpeechSynthesisUtterance(msg);
    u.voice = femaleChineseVoiceRef.current || chineseVoiceRef.current;
    u.lang = u.voice.lang; u.rate = voicePaceMode === "slow" ? 0.65 : 0.88; u.pitch = 1.20;
    u.onstart = () => setActiveSpeechText(msg); u.onend = () => setActiveSpeechText(null); u.onerror = () => setActiveSpeechText(null);
    window.speechSynthesis.speak(u);
  };

  const speakDialogue = (messages) => {
    if (!chineseVoiceRef.current) { setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน"); setTimeout(() => setActiveSpeechText(null), 2000); return; }
    window.speechSynthesis.cancel();

    let i = 0;
    const speakNextLine = () => {
      if (i >= messages.length) { setActiveSpeechText(null); return; }
      const line = messages[i++];
      const u = new SpeechSynthesisUtterance(line.zh);
      u.voice = line.isAI ? (femaleChineseVoiceRef.current || chineseVoiceRef.current) : (maleChineseVoiceRef.current || chineseVoiceRef.current);
      u.pitch = line.isAI ? 1.22 : 0.86;
      u.lang = u.voice.lang;
      u.rate = voicePaceMode === "slow" ? 0.65 : 0.85;
      u.onstart = () => setActiveSpeechText(line.zh);
      u.onend = () => setTimeout(speakNextLine, 350);
      u.onerror = () => setTimeout(speakNextLine, 350);
      window.speechSynthesis.speak(u);
    };
    speakNextLine();
  };

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setActiveSpeechText(null);
  }, []);

  // Mascot Answer Feedback
  const handleAnswerResult = (isCorrect) => {
    if (isCorrect) {
      playSuccessSound();
      setStreak(s => s + 1);
      setMascotFeedback({ isCorrect: true, text: "เก่งมาก! 🎉" });
    } else {
      playErrorSound();
      setStreak(0);
      setMascotFeedback({ isCorrect: false, text: "ใกล้แล้ว ลองใหม่! 💪" });
    }
    setTimeout(() => setMascotFeedback(null), 2200);
  };

  // Scoring
  const toneScore = TONE_QUIZ.filter(q => toneAns[q.id] === q.target).length;
  const vocabScore = Object.keys(vocabAns).filter(k => vocabAns[k].isCorrect).length;
  const grammarScore = GRAMMAR_QUIZ.filter(q => grammarAns[q.id] === q.answer).length;
  const dlgScore = DIALOGUE_MATCH.filter(q => dlgAns[q.id] === q.a).length;
  const totalScore = toneScore + vocabScore + grammarScore + dlgScore;
  const maxScore = 20;

  const resetAll = () => {
    setToneAns({}); setVocabAns({}); setGrammarAns({}); setDlgAns({});
    setStreak(0); setCurrentStep(1); setMascotFeedback(null);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-32 px-3 sm:px-6 text-slate-100 font-sans">
      
      {/* ========== COMPACT TOP BAR (Streak + Progress Dots + Dropdown Settings) ========== */}
      <header className="flex items-center justify-between bg-slate-950/90 p-3 rounded-2xl border border-red-500/30 backdrop-blur-xl shadow-lg relative">
        <div className="flex items-center gap-3">
          {onBack && (
            <button type="button" onClick={onBack} className="p-2 rounded-xl bg-slate-900 text-amber-300 hover:bg-red-600 hover:text-white transition-all border border-slate-800">
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => setCurrentStep(step)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentStep === step
                    ? "bg-amber-400 ring-4 ring-amber-400/30 scale-125"
                    : currentStep > step
                    ? "bg-emerald-500"
                    : "bg-slate-800"
                }`}
                title={`ขั้นที่ ${step}`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Streak Counter */}
          <div className="flex items-center gap-1 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30 text-xs font-black text-amber-300">
            <Flame className="h-4 w-4 text-amber-400 animate-pulse" />
            <span>x{streak}</span>
          </div>

          {/* Settings Dropdown Button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowSettings(v => !v)}
              className="p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              title="การตั้งค่าแสดงผล"
            >
              <Settings className="h-4 w-4" />
            </button>

            {showSettings && (
              <div className="absolute right-0 top-11 z-50 w-48 rounded-2xl bg-slate-950 border border-slate-800 p-3 shadow-2xl space-y-2">
                <div className="text-[11px] font-black text-amber-400 uppercase border-b border-slate-800 pb-1">ตั้งค่าตัวเลือก</div>
                <button type="button" onClick={() => setShowPinyin(v => !v)} className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-bold text-left flex justify-between ${showPinyin ? "bg-amber-500/20 text-amber-300" : "text-slate-400"}`}>
                  <span>Pinyin</span><span>{showPinyin ? "✓" : "✗"}</span>
                </button>
                <button type="button" onClick={() => setShowThai(v => !v)} className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-bold text-left flex justify-between ${showThai ? "bg-red-500/20 text-red-300" : "text-slate-400"}`}>
                  <span>คำแปลไทย</span><span>{showThai ? "✓" : "✗"}</span>
                </button>
                <button type="button" onClick={() => setVoicePaceMode(m => m === "slow" ? "normal" : "slow")} className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-bold text-left flex justify-between ${voicePaceMode === "slow" ? "bg-purple-500/20 text-purple-300" : "text-slate-400"}`}>
                  <span>พูดช้า 🐢</span><span>{voicePaceMode === "slow" ? "✓" : "✗"}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ========== STEP [0]: MASCOT HERO & OBJECTIVE CHIPS (Compact Single Row) ========== */}
      <section className="rounded-3xl border border-red-500/30 bg-gradient-to-r from-red-950/80 via-slate-900 to-slate-950 p-4 sm:p-6 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row items-center gap-4 relative overflow-hidden">
        <div className="relative group cursor-pointer shrink-0" onClick={playWelcomeVoice} title="คลิกฟังเสียงต้อนรับ">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-slate-950 border-2 border-amber-400 shadow-md">
            <img src={AI_XIAOYU_AVATAR} alt="AI Xiaoyu" className="w-full h-full object-cover" />
          </div>
          <span className="absolute -bottom-1.5 -right-1.5 px-2 py-0.5 rounded-full bg-red-600 text-[9px] font-black text-white shadow-md border border-red-400">AI 小语</span>
        </div>

        <div className="space-y-2 text-center sm:text-left flex-1">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <h1 className="text-2xl sm:text-3xl font-black text-white">你好，AI 小语！</h1>
            <span className="text-xs font-bold text-amber-300">(HSK 1 Lesson 01)</span>
          </div>

          {/* 4 Objective Chips in Single Row */}
          <div className="flex flex-wrap items-center gap-1.5 justify-center sm:justify-start pt-1">
            {LESSON_OBJECTIVES.map((obj, i) => (
              <span key={i} className="px-2.5 py-1 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] font-bold text-amber-300 flex items-center gap-1 shadow-sm">
                <span>{obj.icon}</span> <span>{obj.title}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Instant Mascot Feedback Bubble */}
        {mascotFeedback && (
          <div className={`absolute top-2 right-4 px-3 py-1.5 rounded-full border text-xs font-black shadow-lg animate-bounce ${
            mascotFeedback.isCorrect ? "bg-emerald-500 text-black border-emerald-400" : "bg-red-600 text-white border-amber-400"
          }`}>
            {mascotFeedback.text}
          </div>
        )}
      </section>

      {/* ========== STEPPER NAVIGATION CONTROL (5 Micro Steps) ========== */}
      <div className="flex items-center justify-between gap-1 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto text-xs font-bold scrollbar-none">
        {[
          { step: 1, label: "1. 🎵 Tone Lab" },
          { step: 2, label: "2. 📘 คำศัพท์ 20 คำ" },
          { step: 3, label: "3. 💡 ไวยากรณ์" },
          { step: 4, label: "4. 🗣️ บทสนทนา" },
          { step: 5, label: "5. 🏆 สรุปผล" }
        ].map((s) => (
          <button
            key={s.step}
            type="button"
            onClick={() => setCurrentStep(s.step)}
            className={`px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
              currentStep === s.step
                ? "bg-gradient-to-r from-red-600 to-amber-600 text-white shadow-md font-black scale-[1.02]"
                : "text-slate-400 hover:text-white hover:bg-slate-900"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* ========== STEP 1: TONE LAB + INSTANT MINI-QUIZ (3 Qs) ========== */}
      {currentStep === 1 && (
        <section className="space-y-6 animate-fade-in">
          <div className="rounded-3xl border border-amber-500/30 bg-slate-900/80 p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Flame className="h-5 w-5 text-amber-400" />
              <h3 className="text-base font-black text-white">1. ห้องปฏิบัติการวรรณยุกต์ (Tone Lab)</h3>
            </div>

            {/* 4 Tones Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { tone: "เสียง 1", mark: "ā", sample: "bā (八)", text: "八" },
                { tone: "เสียง 2", mark: "á", sample: "bá (拔)", text: "拔" },
                { tone: "เสียง 3", mark: "ǎ", sample: "bǎ (把)", text: "把" },
                { tone: "เสียง 4", mark: "à", sample: "bà (爸)", text: "爸" }
              ].map((t, i) => (
                <div key={i} className="rounded-2xl bg-slate-950 p-3.5 border border-slate-800 text-center space-y-2 hover:border-amber-500/40 transition-colors">
                  <span className="text-[10px] font-bold text-amber-400">{t.tone}</span>
                  <div className="text-3xl font-black text-red-400">{t.mark}</div>
                  <div className="text-[11px] text-slate-300 font-semibold">{t.sample}</div>
                  <button type="button" onClick={() => speak(t.text)} className="w-full py-1.5 rounded-xl bg-amber-500/20 text-amber-300 text-xs font-bold hover:bg-amber-500/30 flex items-center justify-center gap-1">
                    <Volume2 className="h-3.5 w-3.5" /> ฟัง
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Instant Tone Quiz (3 Questions) */}
          <div className="rounded-3xl border border-amber-500/40 bg-slate-950/90 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-400">⚡️ มินิเกมทายวรรณยุกต์ (3 ข้อ)</span>
              <span className="text-xs font-bold text-slate-400">{toneScore}/3</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TONE_QUIZ.map((q) => (
                <div key={q.id} className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400">ข้อ {q.id}</span>
                    <button type="button" onClick={() => speak(q.audio)} className="px-2.5 py-1 rounded-xl bg-amber-500 text-black font-black text-xs flex items-center gap-1 hover:bg-amber-400">
                      <Volume2 className="h-3.5 w-3.5" /> ฟัง 🔊
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {q.opts.map((o) => {
                      const isSel = toneAns[q.id] === o;
                      const isCor = o === q.target;
                      return (
                        <button
                          key={o}
                          type="button"
                          onClick={() => {
                            setToneAns(p => ({ ...p, [q.id]: o }));
                            handleAnswerResult(isCor);
                          }}
                          className={`py-1.5 rounded-xl border text-center font-bold text-xs transition-all ${
                            isSel
                              ? isCor
                                ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black"
                                : "bg-red-500/20 border-red-500 text-red-300 font-black"
                              : "bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-500/40"
                          }`}
                        >
                          {o}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========== STEP 2: VOCABULARY IN 4 BATCHES (5 WORDS EACH) + MINI MATCH QUIZZES ========== */}
      {currentStep === 2 && (
        <section className="space-y-6 animate-fade-in">
          {VOCAB_GROUPS.map((group) => (
            <div key={group.groupId} className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h4 className="text-sm font-black text-emerald-300">{group.title}</h4>
                <span className="text-[11px] font-bold text-slate-400">5 คำศัพท์ + ควิซ 3 ข้อ</span>
              </div>

              {/* 5 Word Cards Grid (Strict Pure Emojis!) */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {group.words.map((w) => (
                  <div key={w.id} className="rounded-2xl bg-slate-950 p-3 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-1 text-center group">
                    <div className="text-3xl my-1 group-hover:scale-110 transition-transform">{w.emoji}</div>
                    <div className="text-lg font-black text-red-400">{w.word}</div>
                    {showPinyin && <div className="text-xs font-bold text-amber-300">{w.pinyin}</div>}
                    {showThai && <div className="text-[11px] text-slate-300">{w.th}</div>}
                    <button type="button" onClick={() => speak(w.word)} className="mt-1 w-full py-1 rounded-xl bg-emerald-500/20 text-emerald-300 text-[10px] font-bold hover:bg-emerald-500/30 flex items-center justify-center gap-1">
                      <Volume2 className="h-3 w-3" /> ฟัง
                    </button>
                  </div>
                ))}
              </div>

              {/* Instant 3 Mini Matching Questions for this Batch */}
              <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-emerald-500/20 space-y-2">
                <span className="text-[11px] font-black text-emerald-400 block">🎮 ควิซจับคู่สั้นประจำหมวด ({group.title}):</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {group.quiz.map((q, idx) => {
                    const qKey = `${group.groupId}_${idx}`;
                    const currentAns = vocabAns[qKey];
                    return (
                      <div key={idx} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between gap-2">
                        <span className="text-2xl">{q.q}</span>
                        <div className="flex gap-1 flex-1 justify-end">
                          {q.opts.map((opt) => {
                            const isSel = currentAns?.ans === opt;
                            const isCor = opt === q.answer;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setVocabAns(p => ({ ...p, [qKey]: { ans: opt, isCorrect: isCor } }));
                                  handleAnswerResult(isCor);
                                }}
                                className={`px-2 py-1 rounded-lg text-xs font-bold border transition-all ${
                                  isSel
                                    ? isCor
                                      ? "bg-emerald-500 text-black border-emerald-400 font-black"
                                      : "bg-red-500 text-white border-red-400 font-black"
                                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-emerald-500/40"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ========== STEP 3: GRAMMAR & CULTURE (2 SHORT CARDS) + MINI-QUIZ (2 Qs) ========== */}
      {currentStep === 3 && (
        <section className="space-y-6 animate-fade-in">
          <div className="rounded-3xl border border-purple-500/30 bg-slate-900/80 p-5 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Sparkles className="h-5 w-5 text-purple-400" />
              <h3 className="text-base font-black text-white">3. เกร็ดไวยากรณ์ & วัฒนธรรม (Grammar & Culture)</h3>
            </div>

            {/* 2 Short Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CULTURE_TIPS.map((tip, i) => (
                <div key={i} className="rounded-2xl bg-slate-950 p-4 border border-purple-500/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-black text-xs text-purple-300">
                      <span>{tip.icon}</span> <span>{tip.title}</span>
                    </div>
                    <button type="button" onClick={() => speak(tip.zh)} className="p-1 rounded-lg bg-purple-500/20 text-purple-300 hover:bg-purple-500/40">
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-sm font-black text-amber-300 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">{tip.zh}</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Instant Mini-Quiz (2 Questions) */}
          <div className="rounded-3xl border border-purple-500/40 bg-slate-950/90 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-purple-300">⚡️ มินิควิซไวยากรณ์ (2 ข้อ)</span>
              <span className="text-xs font-bold text-slate-400">{grammarScore}/2</span>
            </div>
            <div className="space-y-3">
              {GRAMMAR_QUIZ.map((q) => (
                <div key={q.id} className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-xs font-bold text-white">ข้อ {q.id}: {q.q}</p>
                  <div className="flex flex-wrap gap-2">
                    {q.opts.map((o) => {
                      const isSel = grammarAns[q.id] === o;
                      const isCor = o === q.answer;
                      return (
                        <button
                          key={o}
                          type="button"
                          onClick={() => {
                            setGrammarAns(p => ({ ...p, [q.id]: o }));
                            handleAnswerResult(isCor);
                          }}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                            isSel
                              ? isCor
                                ? "bg-emerald-500 text-black border-emerald-400 font-black"
                                : "bg-red-500 text-white border-red-400 font-black"
                              : "bg-slate-950 text-slate-300 border-slate-800 hover:border-purple-500/40"
                          }`}
                        >
                          {o}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========== STEP 4: DIALOGUE SCENARIOS (3 RICH SCENARIOS) + SENTENCE MATCH ========== */}
      {currentStep === 4 && (
        <section className="space-y-6 animate-fade-in">
          <div className="rounded-3xl border border-red-500/30 bg-slate-900/80 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-red-400" />
                <h3 className="text-base font-black text-white">4. ห้องสนทนาโต้ตอบสถานการณ์</h3>
              </div>
              <div className="flex gap-1.5">
                {CHAT_SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveScenarioId(sc.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all border ${
                      activeScenarioId === sc.id
                        ? "bg-red-600 text-white border-amber-400 shadow-md font-black"
                        : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"
                    }`}
                  >
                    {sc.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Scenario Messages with Dual Speaker Playback */}
            {(() => {
              const curSc = CHAT_SCENARIOS.find(s => s.id === activeScenarioId) || CHAT_SCENARIOS[0];
              return (
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-slate-950 p-3 rounded-2xl border border-slate-800">
                    <span className="text-xs font-bold text-amber-300">{curSc.desc}</span>
                    <button type="button" onClick={() => speakDialogue(curSc.messages)} className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-red-500 shadow-md">
                      <Volume2 className="h-3.5 w-3.5" /> 🔊 เล่นทั้งหมด (2 เสียง)
                    </button>
                  </div>

                  <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 max-h-96 overflow-y-auto">
                    {curSc.messages.map((d, idx) => (
                      <div key={idx} className={`flex items-start gap-2.5 ${d.isAI ? "flex-row" : "flex-row-reverse"}`}>
                        <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0 font-bold text-xs">
                          {d.isAI ? "🤖" : "👤"}
                        </div>
                        <div className={`max-w-[80%] rounded-2xl p-3 border space-y-1 ${
                          d.isAI ? "bg-slate-900 border-red-500/30 rounded-tl-none" : "bg-amber-950/40 border-amber-500/30 rounded-tr-none text-right"
                        }`}>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-black text-white">{d.zh}</span>
                            <button type="button" onClick={() => speakAs(d.zh, d.isAI)} className="p-1 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/40" title="ฟังเสียง">
                              <Volume2 className="h-3 w-3" />
                            </button>
                          </div>
                          {showPinyin && <div className="text-[11px] font-semibold text-amber-300">{d.pinyin}</div>}
                          {showThai && <div className="text-[11px] text-slate-300">{d.th}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Sentence Matching Quiz (3 Questions) */}
          <div className="rounded-3xl border border-pink-500/40 bg-slate-950/90 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-pink-300">⚡️ เกมจับคู่ประโยคตอบรับ (3 ข้อ)</span>
              <span className="text-xs font-bold text-slate-400">{dlgScore}/3</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-pink-400 block">เลือกประโยคทักทาย:</span>
                {DIALOGUE_MATCH.map((q) => {
                  const isMatched = dlgAns[q.id] === q.a;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelDlgQ(q)}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                        isMatched
                          ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black"
                          : selDlgQ?.id === q.id
                          ? "bg-pink-500/20 border-pink-500 text-pink-300 ring-2 ring-pink-500/50 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-200 hover:border-pink-500/40"
                      }`}
                    >
                      <span>{q.q}</span>
                      {isMatched && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold text-emerald-400 block">เลือกประโยคตอบรับ:</span>
                {[DIALOGUE_MATCH[2], DIALOGUE_MATCH[0], DIALOGUE_MATCH[1]].map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      if (selDlgQ) {
                        const isCor = selDlgQ.a === a.a;
                        setDlgAns(p => ({ ...p, [selDlgQ.id]: a.a }));
                        handleAnswerResult(isCor);
                        setSelDlgQ(null);
                      }
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-900 text-left hover:border-emerald-500/40 transition-all flex items-center justify-between text-xs font-bold"
                  >
                    <span>{a.a}</span>
                    <span className="text-[10px] text-slate-400">({a.aTh})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========== STEP 5: COMPACT RESULTS & BADGES UNLOCKED ========== */}
      {currentStep === 5 && (
        <section className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950/70 p-6 text-center space-y-6 shadow-2xl backdrop-blur-xl animate-fade-in">
          <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-amber-500/20 to-red-500/20 text-amber-300 border border-amber-500/40 shadow-inner">
            <Award className="h-8 w-8" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-white">🏆 สรุปผลการเรียน HSK 1 Lesson 01</h3>
            <p className="text-xs text-slate-400 mt-1">คะแนนรวมทั้งหมด: <span className="text-amber-400 font-black text-lg">{totalScore}</span> / {maxScore}</p>
          </div>

          {/* Unlocked Badges Row */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className={`px-3 py-2 rounded-2xl border text-xs font-black flex items-center gap-1.5 ${toneScore >= 2 ? "bg-amber-500/20 border-amber-400 text-amber-300" : "bg-slate-900 border-slate-800 text-slate-600"}`}>
              <span>🏅</span> <span>นักวรรณยุกต์มือใหม่</span>
            </div>
            <div className={`px-3 py-2 rounded-2xl border text-xs font-black flex items-center gap-1.5 ${vocabScore >= 8 ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900 border-slate-800 text-slate-600"}`}>
              <span>🏅</span> <span>เจ้าแห่งคำศัพท์ 20 คำ</span>
            </div>
            <div className={`px-3 py-2 rounded-2xl border text-xs font-black flex items-center gap-1.5 ${dlgScore >= 2 ? "bg-pink-500/20 border-pink-400 text-pink-300" : "bg-slate-900 border-slate-800 text-slate-600"}`}>
              <span>🏅</span> <span>เซียนสนทนาจีน</span>
            </div>
          </div>

          {/* 1-Line Mascot Comment */}
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 max-w-md mx-auto text-xs font-bold text-amber-300">
            {totalScore >= 16 ? "🎉 สุโค่ย! คุณเก่งภาษาจีนมากๆ พร้อมลุยบทถัดไปแล้ว!" : "💪 ยอดเยี่ยมมากครับ! ลองทบทวนจุดที่ผิดแล้วมาเก็บเต็มกัน!"}
          </div>

          <div className="pt-2">
            <button type="button" onClick={resetAll} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-black shadow-lg hover:brightness-110 transition-all border border-red-400/40">
              <RefreshCw className="h-4 w-4" /> เล่นใหม่อีกครั้ง
            </button>
          </div>
        </section>
      )}

      {/* Floating Stop Speech Pill */}
      {activeSpeechText && (
        <div className="fixed bottom-6 right-4 z-50 animate-bounce">
          <button
            type="button"
            onClick={stopSpeech}
            className="px-4 py-2 rounded-full bg-red-600 text-white font-black text-xs border border-amber-400 shadow-xl flex items-center gap-2 hover:bg-red-500 transition-all backdrop-blur-md"
          >
            <Square className="h-3.5 w-3.5 fill-white" />
            <span>🛑 หยุดเล่นเสียง</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default SubjectL01;
