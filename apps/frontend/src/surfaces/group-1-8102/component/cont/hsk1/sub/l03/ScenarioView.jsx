import React, { useState } from "react";
import { useL03 } from "./L03Context.jsx";
import { L03_SCENARIOS } from "../data/l03Data.js";
import { Volume2, ArrowLeft, CheckCircle2, Sparkles } from "../../../../ui/icon/index.jsx";
import "./l03-theme.css";

export function ScenarioView() {
  const {
    activeScenarioId, setActiveScenarioId, setCurrentView, speak,
    playSuccessSound, playErrorSound
  } = useL03();

  const currentScenario = L03_SCENARIOS.find(s => s.id === activeScenarioId) || L03_SCENARIOS[0];
  const [userAnswers, setUserAnswers] = useState({});

  const handleAnswer = (qId, optionIdx, correctIdx) => {
    if (optionIdx === correctIdx) {
      playSuccessSound();
      setUserAnswers(prev => ({ ...prev, [qId]: true }));
    } else {
      playErrorSound();
      setUserAnswers(prev => ({ ...prev, [qId]: false }));
    }
  };

  return (
    <div className="l03-view">
      <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
        <button
          type="button"
          onClick={() => setCurrentView("hub")}
          className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับ Hub</span>
        </button>

        {/* Scenario Selector */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-slate-800">
          {L03_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveScenarioId(sc.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeScenarioId === sc.id
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              ฉาก {sc.id}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario Stage */}
      <div className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${currentScenario.bgGradient} border border-white/10 shadow-2xl space-y-6 relative overflow-hidden`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-rose-300 text-xs font-bold">
              {currentScenario.badge}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2">{currentScenario.title}</h2>
            <p className="text-xs text-slate-300">{currentScenario.desc}</p>
          </div>
        </div>

        {/* Dialogue turns list (4 turns) */}
        <div className="max-w-xl mx-auto space-y-3">
          {currentScenario.lines.map((l, i) => (
            <div
              key={i}
              onClick={() => speak(l.zh)}
              className="p-4 rounded-2xl bg-slate-900/80 hover:bg-rose-950/40 border border-slate-700/50 cursor-pointer transition-all space-y-1 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-400">{l.name}</span>
                <Volume2 className="w-4 h-4 text-slate-500 group-hover:text-rose-300 transition-colors" />
              </div>
              <div className="text-lg font-black text-white">{l.zh}</div>
              <div className="text-xs font-mono text-cyan-300">{l.pinyin}</div>
              <div className="text-xs text-slate-300">{l.th}</div>
            </div>
          ))}
        </div>

        {/* Quiz Checkpoint */}
        <div className="mt-8 p-6 rounded-2xl bg-slate-950/70 border border-white/10 space-y-4">
          <h4 className="text-sm font-black text-amber-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>คำถามทดสอบความเข้าใจประจำสถานการณ์</span>
          </h4>

          {currentScenario.quizzes.map((quiz) => (
            <div key={quiz.id} className="space-y-3">
              <p className="text-xs sm:text-sm font-bold text-white">{quiz.q}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {quiz.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAnswer(quiz.id, idx, quiz.answer)}
                    className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/60 text-left transition-all space-y-1"
                  >
                    <div className="text-sm font-bold text-cyan-300">{opt.zh}</div>
                    <div className="text-xs text-slate-400">{opt.th}</div>
                  </button>
                ))}
              </div>
              {userAnswers[quiz.id] === true && (
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ถูกต้องแล้ว! เก่งมาก</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
