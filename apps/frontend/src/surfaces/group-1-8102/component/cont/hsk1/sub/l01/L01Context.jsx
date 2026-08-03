import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from "react";

const L01Context = createContext(null);

export function L01Provider({ children }) {
  // Navigation Route State ('learning' | 'minigame' | 'practice')
  const [subRoute, setSubRoute] = useState(() => {
    try {
      const path = window.location.pathname;
      if (path.includes("/minigame") || path.includes("/games")) return "minigame";
      if (path.includes("/practice") || path.includes("/exercises")) return "practice";
    } catch (_) {}
    return "learning";
  });

  const navigateTo = (route) => {
    setSubRoute(route);
    try {
      const currentPath = window.location.pathname.replace(/\/$/, "");
      const basePath = currentPath.split("/hsk1/l01")[0] + "/hsk1/l01";
      const targetUrl = route === "learning" ? `${basePath}/learning` : route === "minigame" ? `${basePath}/minigame` : `${basePath}/practice`;
      if (!window.location.pathname.includes(route)) {
        window.history.pushState({}, "", targetUrl);
      }
    } catch (_) {}
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.includes("/minigame") || path.includes("/games")) setSubRoute("minigame");
      else if (path.includes("/practice") || path.includes("/exercises")) setSubRoute("practice");
      else setSubRoute("learning");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Display Toggles
  const [showPinyin, setShowPinyin] = useState(true);
  const [showThai, setShowThai] = useState(true);
  const [showEnglish, setShowEnglish] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(false);

  // Audio / Speech Engine
  const [activeSpeechText, setActiveSpeechText] = useState(null);
  const [voicePaceMode, setVoicePaceMode] = useState("normal");
  const [voiceStatus, setVoiceStatus] = useState("loading");
  const chineseVoiceRef = useRef(null);
  const femaleChineseVoiceRef = useRef(null);
  const maleChineseVoiceRef = useRef(null);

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
    u.onend = () => { setActiveSpeechText(null); if (onEndCallback) onEndCallback(); };
    u.onerror = () => { setActiveSpeechText(null); if (onEndCallback) onEndCallback(); };
    window.speechSynthesis.speak(u);
  }, [voicePaceMode]);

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
      u.pitch = 1.22;
    } else {
      u.voice = maleChineseVoiceRef.current || chineseVoiceRef.current;
      u.pitch = 0.86;
    }

    u.lang = u.voice.lang;
    u.rate = rate;
    u.onstart = () => setActiveSpeechText(chineseText);
    u.onend = () => setActiveSpeechText(null);
    u.onerror = () => setActiveSpeechText(null);
    window.speechSynthesis.speak(u);
  }, [voicePaceMode]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setActiveSpeechText(null);
  }, []);

  // Shared Learning & Micro-Quiz State (Section 1)
  const [audioSpeed, setAudioSpeed] = useState(0.85);
  const [mq1Ans, setMq1Ans] = useState({});
  const [mq2Ans, setMq2Ans] = useState({});
  const [mq3Ans, setMq3Ans] = useState({});
  const [activeChatScenarioId, setActiveChatScenarioId] = useState("intro");

  // Shared MiniGame State (Section 2)
  const [activeGameId, setActiveGameId] = useState("all");
  const [g1Ans, setG1Ans] = useState({});
  const [g2Ans, setG2Ans] = useState({});
  const [g3Match, setG3Match] = useState({});
  const [selMatch, setSelMatch] = useState(null);

  // Shared Practice & Exercises State (Section 3)
  const [toneDone, setToneDone] = useState({});
  const [transAns, setTransAns] = useState({});
  const [selDlgQ, setSelDlgQ] = useState(null);
  const [dlgMatch, setDlgMatch] = useState({});

  // Reset All Scores
  const resetAllScores = () => {
    setMq1Ans({}); setMq2Ans({}); setMq3Ans({});
    setG1Ans({}); setG2Ans({}); setG3Match({}); setSelMatch(null);
    setToneDone({}); setTransAns({}); setSelDlgQ(null); setDlgMatch({});
  };

  const value = {
    subRoute, setSubRoute, navigateTo,
    showPinyin, setShowPinyin,
    showThai, setShowThai,
    showEnglish, setShowEnglish,
    lowDataMode, setLowDataMode,
    activeSpeechText, voicePaceMode, setVoicePaceMode, voiceStatus,
    speak, speakAs, stopSpeech,
    audioSpeed, setAudioSpeed,
    mq1Ans, setMq1Ans,
    mq2Ans, setMq2Ans,
    mq3Ans, setMq3Ans,
    activeChatScenarioId, setActiveChatScenarioId,
    activeGameId, setActiveGameId,
    g1Ans, setG1Ans,
    g2Ans, setG2Ans,
    g3Match, setG3Match,
    selMatch, setSelMatch,
    toneDone, setToneDone,
    transAns, setTransAns,
    selDlgQ, setSelDlgQ,
    dlgMatch, setDlgMatch,
    resetAllScores
  };

  return <L01Context.Provider value={value}>{children}</L01Context.Provider>;
}

export function useL01() {
  const context = useContext(L01Context);
  if (!context) throw new Error("useL01 must be used within L01Provider");
  return context;
}
