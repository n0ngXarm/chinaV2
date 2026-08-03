import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from "react";

const L02Context = createContext(null);

export function L02Provider({ children }) {
  const [currentView, setCurrentView] = useState("hub"); // 'hub' | 'learning' | 'scenario' | 'practice' | 'minigame'
  const [learningTab, setLearningTab] = useState("pinyin"); // 'pinyin' | 'vocab' | 'grammar' | 'dialogue'
  const [activeScenarioId, setActiveScenarioId] = useState(1);
  const [activeSpeechText, setActiveSpeechText] = useState(null);

  // Settings
  const [showPinyin, setShowPinyin] = useState(true);
  const [showThai, setShowThai] = useState(true);
  const [showEnglish, setShowEnglish] = useState(false);

  // Stats / Progress
  const [progress, setProgress] = useState({
    pinyinDone: false,
    vocabDone: false,
    grammarDone: false,
    scenarioDone: false,
    practiceScore: 0
  });

  const synthRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setActiveSpeechText(null);
    }
  }, []);

  const speak = useCallback((text, lang = "zh-CN", speed = 0.9) => {
    if (!synthRef.current || !text) return;
    synthRef.current.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = speed;

    const voices = synthRef.current.getVoices();
    const zhVoice = voices.find(v => v.lang.includes("zh") || v.lang.includes("cmn"));
    if (zhVoice) utter.voice = zhVoice;

    utter.onstart = () => setActiveSpeechText(text);
    utter.onend = () => setActiveSpeechText(null);
    utter.onerror = () => setActiveSpeechText(null);

    synthRef.current.speak(utter);
  }, []);

  const playSuccessSound = useCallback(() => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15); // E5
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {
      // fallback silent
    }
  }, []);

  const playErrorSound = useCallback(() => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) {
      // fallback silent
    }
  }, []);

  return (
    <L02Context.Provider
      value={{
        currentView, setCurrentView,
        learningTab, setLearningTab,
        activeScenarioId, setActiveScenarioId,
        activeSpeechText, speak, stopSpeech,
        showPinyin, setShowPinyin,
        showThai, setShowThai,
        showEnglish, setShowEnglish,
        progress, setProgress,
        playSuccessSound, playErrorSound
      }}
    >
      {children}
    </L02Context.Provider>
  );
}

export function useL02() {
  const context = useContext(L02Context);
  if (!context) {
    throw new Error("useL02 must be used within L02Provider");
  }
  return context;
}
