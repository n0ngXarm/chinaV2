import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";

const L01Context = createContext(null);

export function useL01() {
  return useContext(L01Context);
}

export function L01Provider({ children }) {
  // Current view: 'hub' | 'learning' | 'minigame' | 'practice'
  const [currentView, setCurrentView] = useState("hub");

  // Speech Engine State
  const [activeSpeechText, setActiveSpeechText] = useState(null);
  const [voicePaceMode, setVoicePaceMode] = useState("normal");
  const [voiceStatus, setVoiceStatus] = useState("loading");
  const chineseVoiceRef = useRef(null);

  // Display Toggles
  const [showPinyin, setShowPinyin] = useState(true);
  const [showThai, setShowThai] = useState(true);
  const [showEnglish, setShowEnglish] = useState(false);

  // Game Scores
  const [g1Ans, setG1Ans] = useState({});
  const [g2Ans, setG2Ans] = useState({});
  const [g3Match, setG3Match] = useState({});
  const [selMatch, setSelMatch] = useState(null);

  // Exercise Scores
  const [toneDone, setToneDone] = useState({});
  const [transAns, setTransAns] = useState({});
  const [selDlgQ, setSelDlgQ] = useState(null);
  const [dlgMatch, setDlgMatch] = useState({});

  // Micro-Quiz States
  const [quiz1Ans, setQuiz1Ans] = useState(null);
  const [quiz2Ans, setQuiz2Ans] = useState({});
  const [quiz3Ans, setQuiz3Ans] = useState(null);

  // Voice Resolution Engine
  const resolveChineseVoice = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceStatus("unavailable");
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    const femaleChinese = voices.find(v => /^zh[-_]/i.test(v.lang) && /xiaoxiao|yaoyao|huihui|lili|female|Google.*中文|Google.*Chinese|Google.*Mandarin/i.test(v.name));
    const anyChinese = voices.find(v => /^zh[-_]/i.test(v.lang));
    const namedChinese = voices.find(v => /chinese|mandarin|cmn|zhongwen|putonghua/i.test(v.name));
    const resolved = femaleChinese || anyChinese || namedChinese || null;

    if (resolved) {
      chineseVoiceRef.current = resolved;
      setVoiceStatus("ready");
    } else {
      chineseVoiceRef.current = null;
      setVoiceStatus("unavailable");
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceStatus("unavailable");
      return;
    }
    resolveChineseVoice();
    const synth = window.speechSynthesis;
    synth.addEventListener("voiceschanged", resolveChineseVoice);
    const t = setTimeout(() => { if (!chineseVoiceRef.current) resolveChineseVoice(); }, 1000);
    return () => {
      synth.removeEventListener("voiceschanged", resolveChineseVoice);
      clearTimeout(t);
    };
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
    u.voice = chineseVoiceRef.current;
    u.lang = chineseVoiceRef.current.lang;
    u.rate = rate;
    u.pitch = 1.15; // เสียงเสี่ยวอวี่ (สดใส สูงเล็กน้อย)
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

  const speakRole = useCallback((chineseText, speakerRole = "A", customRate = null, onEndCallback = null) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!chineseVoiceRef.current) {
      setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน");
      setTimeout(() => setActiveSpeechText(null), 2000);
      return;
    }
    window.speechSynthesis.cancel();
    const rate = customRate || (voicePaceMode === "slow" ? 0.65 : 0.88);
    const u = new SpeechSynthesisUtterance(chineseText);
    u.voice = chineseVoiceRef.current;
    u.lang = chineseVoiceRef.current.lang;
    u.rate = speakerRole === "A" ? rate : rate * 0.95;
    // 2 เสียงผู้หญิงแยกกันชัดเจน:
    // เสียง A (เสี่ยวอวี่): Pitch 1.25 (สดใส สูงเล็กน้อย Cyber AI)
    // เสียง B (ผู้เรียนหญิง/เพื่อน): Pitch 0.92 (เสียงนุ่ม ทุ้มฟีลธรรมชาติ)
    u.pitch = speakerRole === "A" ? 1.25 : 0.92;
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

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setActiveSpeechText(null);
  }, []);

  const playSuccessSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx(); const now = ctx.currentTime;
      const o1 = ctx.createOscillator(); const g1 = ctx.createGain();
      o1.type = "sine"; o1.frequency.setValueAtTime(523.25, now); g1.gain.setValueAtTime(0.15, now); g1.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      o1.connect(g1); g1.connect(ctx.destination); o1.start(now); o1.stop(now + 0.3);
      const o2 = ctx.createOscillator(); const g2 = ctx.createGain();
      o2.type = "sine"; o2.frequency.setValueAtTime(659.25, now + 0.1); g2.gain.setValueAtTime(0.2, now + 0.1); g2.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      o2.connect(g2); g2.connect(ctx.destination); o2.start(now + 0.1); o2.stop(now + 0.5);
    } catch (e) {}
  };

  const playErrorSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx(); const now = ctx.currentTime;
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(150, now); o.frequency.linearRampToValueAtTime(100, now + 0.25);
      g.gain.setValueAtTime(0.2, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.25);
    } catch (e) {}
  };

  const resetAll = () => {
    setG1Ans({}); setG2Ans({}); setG3Match({}); setSelMatch(null);
    setToneDone({}); setTransAns({}); setSelDlgQ(null); setDlgMatch({});
    setQuiz1Ans(null); setQuiz2Ans({}); setQuiz3Ans(null);
  };

  return (
    <L01Context.Provider value={{
      currentView, setCurrentView,
      activeSpeechText, voicePaceMode, setVoicePaceMode, voiceStatus,
      showPinyin, setShowPinyin, showThai, setShowThai, showEnglish, setShowEnglish,
      g1Ans, setG1Ans, g2Ans, setG2Ans, g3Match, setG3Match, selMatch, setSelMatch,
      toneDone, setToneDone, transAns, setTransAns, selDlgQ, setSelDlgQ, dlgMatch, setDlgMatch,
      quiz1Ans, setQuiz1Ans, quiz2Ans, setQuiz2Ans, quiz3Ans, setQuiz3Ans,
      speak, speakRole, stopSpeech, playSuccessSound, playErrorSound, resetAll
    }}>
      {children}
    </L01Context.Provider>
  );
}
