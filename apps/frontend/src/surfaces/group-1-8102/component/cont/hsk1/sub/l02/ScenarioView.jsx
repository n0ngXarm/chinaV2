import React, { useState } from "react";
import { useL02 } from "./L02Context.jsx";
import { L02_SCENARIOS } from "../data/l02Data.js";
import { Volume2, ArrowLeft, CheckCircle2, Sparkles, MessageSquare } from "../../../../ui/icon/index.jsx";
import "./l02-theme.css";

export function ScenarioView() {
  const {
    activeScenarioId, setActiveScenarioId, setCurrentView, speak,
    playSuccessSound, playErrorSound
  } = useL02();

  const currentScenario = L02_SCENARIOS.find(s => s.id === activeScenarioId) || L02_SCENARIOS[0];
  const [userAnswers, setUserAnswers] = useState({});
  const [callActive, setCallActive] = useState(false);
  const [exchangeSuccess, setExchangeSuccess] = useState(false);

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
    <div className="l02-view space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
        <button
          type="button"
          onClick={() => setCurrentView("hub")}
          className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับ Hub</span>
        </button>

        {/* Scenario Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-slate-800">
          {L02_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setActiveScenarioId(sc.id);
                setCallActive(false);
                setExchangeSuccess(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeScenarioId === sc.id
                  ? "bg-emerald-600 text-white shadow-md"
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
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-bold">
              {currentScenario.badge}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2">{currentScenario.title}</h2>
            <p className="text-xs text-slate-300">{currentScenario.desc}</p>
          </div>
        </div>

        {/* Scenario Type 1: Voice Call Simulator */}
        {currentScenario.type === "voice_call" && (
          <div className="max-w-md mx-auto p-6 rounded-3xl bg-slate-900/80 border border-amber-500/30 text-center space-y-6 shadow-2xl">
            <div className="relative inline-block">
              <div className={`w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-4xl shadow-xl ${callActive ? "animate-pulse ring-4 ring-amber-400/50" : ""}`}>
                👩‍🏫
              </div>
              {callActive && (
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900" />
              )}
            </div>

            <div>
              <h3 className="text-lg font-black text-white">คุณครู (Teacher)</h3>
              <p className="text-xs text-slate-400">{callActive ? "กำลังสายคุยบอกลา..." : "กดปุ่มโทรเพื่อเริ่มบทสนทนา"}</p>
            </div>

            <div className="space-y-3">
              {currentScenario.lines.map((l, i) => (
                <div
                  key={i}
                  onClick={() => speak(l.zh)}
                  className="p-3 rounded-2xl bg-slate-800/60 hover:bg-amber-900/30 border border-slate-700/50 text-left space-y-1 cursor-pointer transition-all"
                >
                  <div className="text-xs font-bold text-amber-400">{l.name}</div>
                  <div className="text-base font-black text-white">{l.zh}</div>
                  <div className="text-xs font-mono text-cyan-300">{l.pinyin}</div>
                  <div className="text-xs text-slate-400">{l.th}</div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setCallActive(!callActive);
                speak(currentScenario.lines[0].zh);
              }}
              className={`w-full py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                callActive
                  ? "bg-red-600 hover:bg-red-500 text-white"
                  : "bg-emerald-600 hover:bg-emerald-500 text-white"
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>{callActive ? "วางสาย" : "กดโทรฟังบทสนทนา 老师，再见！"}</span>
            </button>
          </div>
        )}

        {/* Scenario Type 2: Comic Apology Scene */}
        {currentScenario.type === "comic_apology" && (
          <div className="max-w-xl mx-auto space-y-6">
            <div className="p-6 rounded-3xl bg-slate-900/80 border border-rose-500/30 space-y-4">
              <div className="flex items-center justify-center gap-6 text-5xl p-4 bg-slate-800/40 rounded-2xl">
                <span>💥</span>
                <span className="text-2xl font-black text-rose-400">Oops! (ทำของตก)</span>
                <span>📦</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  onClick={() => speak(currentScenario.lines[0].zh)}
                  className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-2 cursor-pointer hover:scale-[1.02] transition-all"
                >
                  <span className="text-xs font-bold text-rose-300">ฝ่าย A (ผู้ขอโทษ)</span>
                  <div className="text-xl font-black text-white">{currentScenario.lines[0].zh}</div>
                  <div className="text-xs font-mono text-cyan-300">{currentScenario.lines[0].pinyin}</div>
                  <div className="text-xs text-slate-300">{currentScenario.lines[0].th}</div>
                </div>

                <div
                  onClick={() => speak(currentScenario.lines[1].zh)}
                  className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-2 cursor-pointer hover:scale-[1.02] transition-all"
                >
                  <span className="text-xs font-bold text-emerald-300">ฝ่าย B (ตอบรับ)</span>
                  <div className="text-xl font-black text-white">{currentScenario.lines[1].zh}</div>
                  <div className="text-xs font-mono text-cyan-300">{currentScenario.lines[1].pinyin}</div>
                  <div className="text-xs text-slate-300">{currentScenario.lines[1].th}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Scenario Type 3: Digital Card Exchange */}
        {currentScenario.type === "card_exchange" && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="p-6 rounded-3xl bg-slate-900/80 border border-teal-500/30 text-center space-y-4 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-400 to-emerald-500 mx-auto flex items-center justify-center text-3xl shadow-lg">
                🎴
              </div>
              <h3 className="text-lg font-black text-teal-300">นามบัตรดิจิทัลมิตรภาพ</h3>
              
              <div className="space-y-3">
                {currentScenario.lines.map((l, i) => (
                  <div
                    key={i}
                    onClick={() => speak(l.zh)}
                    className="p-3 rounded-2xl bg-slate-800/60 hover:bg-teal-900/30 border border-slate-700/50 text-left space-y-1 cursor-pointer transition-all"
                  >
                    <div className="text-xs font-bold text-teal-400">{l.name}</div>
                    <div className="text-base font-black text-white">{l.zh}</div>
                    <div className="text-xs font-mono text-cyan-300">{l.pinyin}</div>
                    <div className="text-xs text-slate-300">{l.th}</div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setExchangeSuccess(true);
                  speak(currentScenario.lines[1].zh);
                  playSuccessSound();
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-black text-sm transition-all shadow-lg"
              >
                {exchangeSuccess ? "✨ แลกคอนแทกต์สำเร็จแล้ว!" : "🤝 แตะเพื่อแลกเปลี่ยนคำทักทาย (很高兴认识你)"}
              </button>
            </div>
          </div>
        )}

        {/* Scenario Type 4: Classroom Intro */}
        {currentScenario.type === "classroom_intro" && (
          <div className="max-w-xl mx-auto space-y-4">
            <div className="p-6 rounded-3xl bg-slate-900/80 border border-blue-500/30 space-y-4 text-center">
              <div className="text-5xl">📢 🏫</div>
              <h3 className="text-lg font-black text-blue-300">ยืนแนะนำตัวหน้าชั้นเรียน</h3>

              <div className="space-y-3 text-left">
                {currentScenario.lines.map((l, i) => (
                  <div
                    key={i}
                    onClick={() => speak(l.zh)}
                    className="p-4 rounded-2xl bg-slate-800/60 hover:bg-blue-900/30 border border-slate-700/50 space-y-1 cursor-pointer transition-all"
                  >
                    <div className="text-xs font-bold text-blue-400">{l.name}</div>
                    <div className="text-lg font-black text-white">{l.zh}</div>
                    <div className="text-xs font-mono text-cyan-300">{l.pinyin}</div>
                    <div className="text-xs text-slate-300">{l.th}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quiz Checkpoint for the active Scenario */}
        <div className="mt-8 p-6 rounded-2xl bg-slate-950/70 border border-white/10 space-y-4">
          <h4 className="text-sm font-black text-amber-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>คำถามทดสอบความเข้าใจประจำสถานการณ์</span>
          </h4>

          {currentScenario.quizzes.map((quiz) => (
            <div key={quiz.id} className="space-y-3">
              <p className="text-xs sm:text-sm font-bold text-white">{quiz.q}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {quiz.options.map((opt, idx) => {
                  const isAnswered = userAnswers[quiz.id] !== undefined;
                  const isCorrect = idx === quiz.answer;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAnswer(quiz.id, idx, quiz.answer)}
                      className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/60 text-left transition-all space-y-1"
                    >
                      <div className="text-sm font-bold text-cyan-300">{opt.zh}</div>
                      <div className="text-xs text-slate-400">{opt.th}</div>
                    </button>
                  );
                })}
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
  );
}
