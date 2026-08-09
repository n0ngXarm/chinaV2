import React, { useState } from "react";
import { useL03 } from "./L03Context.jsx";
import { ArrowLeft, Sparkles, RefreshCw, Volume2 } from "../../../../ui/icon/index.jsx";
import "./l03-theme.css";

export function MiniGameView() {
  const { setCurrentView, speak, playSuccessSound, playErrorSound } = useL03();

  const [questions, setQuestions] = useState([
    { id: 1, word: "桌子", py: "zhuōzi", isRetroflex: true, answered: false },
    { id: 2, word: "坐", py: "zuò", isRetroflex: false, answered: false },
    { id: 3, word: "出租车", py: "chūzūchē", isRetroflex: true, answered: false },
    { id: 4, word: "菜", py: "cài", isRetroflex: false, answered: false },
    { id: 5, word: "书", py: "shū", isRetroflex: true, answered: false },
    { id: 6, word: "三", py: "sān", isRetroflex: false, answered: false },
  ]);

  const [score, setScore] = useState(0);

  const handleChoice = (qId, choiceRetroflex) => {
    setQuestions(prev => prev.map(q => {
      if (q.id === qId) {
        const correct = choiceRetroflex === q.isRetroflex;
        if (correct) {
          playSuccessSound();
          setScore(s => s + 10);
          speak(q.word);
        } else {
          playErrorSound();
        }
        return { ...q, answered: true, userCorrect: correct };
      }
      return q;
    }));
  };

  const resetGame = () => {
    setQuestions(questions.map(q => ({ ...q, answered: false, userCorrect: undefined })));
    setScore(0);
  };

  return (
    <div className="l03-view">
      <div className="space-y-6 pb-12">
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

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-black text-xs">
            คะแนน: {score} Pt
          </span>
          <button
            type="button"
            onClick={resetGame}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
            title="เริ่มใหม่"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Game Stage */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-cyan-950/40 via-teal-900/30 to-slate-900 border border-cyan-500/30 shadow-2xl text-center space-y-6">
        <div>
          <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold">
            🎮 มินิเกม Retroflex Tongue Challenge
          </span>
          <h2 className="text-2xl font-black text-white mt-2">จำแนกเสียง ม้วนลิ้น vs ลิ้นแตะฟัน</h2>
          <p className="text-xs text-slate-300 max-w-lg mx-auto mt-1">
            ดูคำศัพท์แล้วแยกว่าออกเสียงแบบ <span className="text-amber-300 font-bold">ม้วนลิ้น (zh, ch, sh, r)</span> หรือ <span className="text-cyan-300 font-bold">ลิ้นแตะฟัน (z, c, s)</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {questions.map((q) => (
            <div
              key={q.id}
              className={`p-5 rounded-3xl border transition-all duration-300 ${
                q.answered
                  ? q.userCorrect
                    ? "bg-emerald-950/40 border-emerald-500/50"
                    : "bg-red-950/40 border-red-500/50"
                  : "bg-slate-900/80 border-cyan-500/30 hover:border-cyan-400"
              } space-y-3`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-white">{q.word}</span>
                <button
                  type="button"
                  onClick={() => speak(q.word)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-xs font-mono text-cyan-300 text-left">{q.py}</div>

              {!q.answered ? (
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleChoice(q.id, true)}
                    className="py-2 rounded-xl bg-amber-600/30 hover:bg-amber-600/50 border border-amber-500/40 text-amber-200 font-bold text-xs"
                  >
                    👅 ม้วนลิ้น
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChoice(q.id, false)}
                    className="py-2 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-500/40 text-cyan-200 font-bold text-xs"
                  >
                    🦷 แตะฟัน
                  </button>
                </div>
              ) : (
                <div className={`text-xs font-bold p-2 rounded-xl ${q.userCorrect ? "bg-emerald-500/20 text-emerald-300" : "bg-red-500/20 text-red-300"}`}>
                  {q.userCorrect ? "✨ ถูกต้อง!" : `❌ เฉลย: ${q.isRetroflex ? "ม้วนลิ้น" : "แตะฟัน"}`}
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
