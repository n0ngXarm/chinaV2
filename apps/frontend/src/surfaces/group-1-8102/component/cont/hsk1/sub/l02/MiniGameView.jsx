import React, { useState } from "react";
import { useL02 } from "./L02Context.jsx";
import { ArrowLeft, Sparkles, RefreshCw, CheckCircle2, Volume2 } from "../../../../ui/icon/index.jsx";
import "./l02-theme.css";

export function MiniGameView() {
  const { setCurrentView, speak, playSuccessSound, playErrorSound } = useL02();

  const [cards, setCards] = useState([
    { id: "j_ü", initial: "j", final: "ü", hasDots: true, target: "ju", solved: false },
    { id: "q_ü", initial: "q", final: "ü", hasDots: true, target: "qu", solved: false },
    { id: "x_ü", initial: "x", final: "ü", hasDots: true, target: "xu", solved: false },
  ]);

  const [score, setScore] = useState(0);

  const eraseDots = (cardId) => {
    setCards(prev => prev.map(c => {
      if (c.id === cardId) {
        if (!c.solved) {
          playSuccessSound();
          setScore(s => s + 10);
          speak(c.target);
        }
        return { ...c, hasDots: false, solved: true };
      }
      return c;
    }));
  };

  const resetGame = () => {
    setCards([
      { id: "j_ü", initial: "j", final: "ü", hasDots: true, target: "ju", solved: false },
      { id: "q_ü", initial: "q", final: "ü", hasDots: true, target: "qu", solved: false },
      { id: "x_ü", initial: "x", final: "ü", hasDots: true, target: "xu", solved: false },
    ]);
    setScore(0);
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

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-300 font-black text-xs">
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
      <div className="p-8 rounded-3xl bg-gradient-to-br from-fuchsia-950/40 via-purple-900/30 to-slate-900 border border-fuchsia-500/30 shadow-2xl text-center space-y-6">
        <div>
          <span className="px-3 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-300 text-xs font-bold">
            🎮 มินิเกม Magic Dots Eraser
          </span>
          <h2 className="text-2xl font-black text-white mt-2">กฎการลบจุดสองจุดบน ü</h2>
          <p className="text-xs text-slate-300 max-w-lg mx-auto mt-1">
            เมื่อพยัญชนะ <span className="text-cyan-300 font-bold">j, q, x</span> ผสมกับสระ <span className="text-rose-300 font-bold">ü</span> ให้กดปุ่มปัดลบจุดสองจุด <span className="text-amber-300 font-bold font-mono text-base">¨</span> ออกเปลี่ยนเป็นรูป u!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {cards.map((c) => (
            <div
              key={c.id}
              className={`p-6 rounded-3xl border transition-all duration-300 ${
                c.solved
                  ? "bg-emerald-950/40 border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.3)]"
                  : "bg-slate-900/80 border-fuchsia-500/40 hover:border-fuchsia-400"
              } space-y-4`}
            >
              <div className="relative inline-block text-4xl sm:text-5xl font-black font-mono tracking-wider">
                <span className="text-cyan-400">{c.initial}</span>
                <span className="text-rose-400">
                  {c.hasDots ? "ü" : "u"}
                </span>
                {c.hasDots && (
                  <span className="absolute -top-3 right-1.5 text-xs text-amber-300 animate-bounce">
                    ¨
                  </span>
                )}
              </div>

              <div className="text-xs text-slate-400">
                {c.solved ? `รูปสะกดที่ถูกต้อง: ${c.target}` : `${c.initial} + ü = ?`}
              </div>

              {c.hasDots ? (
                <button
                  type="button"
                  onClick={() => eraseDots(c.id)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ลบจุดสองจุด!</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => speak(c.target)}
                  className="w-full py-2.5 rounded-xl bg-emerald-600/30 text-emerald-300 font-bold text-xs border border-emerald-500/40 flex items-center justify-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>ออกเสียง ({c.target})</span>
                </button>
              )}
            </div>
          ))}
        </div>

        {cards.every(c => c.solved) && (
          <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-black animate-pulse max-w-md mx-auto">
            🎉 ยินดีด้วย! คุณเข้าใจกฎการลบจุดบน ü สำหรับ j, q, x แล้ว!
          </div>
        )}
      </div>
    </div>
  );
}
