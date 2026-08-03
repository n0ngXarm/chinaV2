import React from "react";
import { useL01 } from "./L01Context.jsx";
import { ArrowLeft, Volume2, CheckCircle2 } from "../../../../ui/icon/index.jsx";
import { MAIN_20_VOCAB, HAS_IMAGE } from "../data/l01Data.js";

function Gamepad2({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5M9 5m6 0a3 3 0 013 3v8a3 3 0 01-3 3H9a3 3 0 01-3-3V8a3 3 0 013-3h6zM6 11h4m-2-2v4m7-2h.01M17 13h.01" />
    </svg>
  );
}

export function MiniGameView() {
  const {
    setCurrentView, speak, stopSpeech,
    g1Ans, setG1Ans, g2Ans, setG2Ans,
    g3Match, setG3Match, selMatch, setSelMatch,
    playSuccessSound, playErrorSound
  } = useL01();

  // Game 1 Questions
  const g1Q = [
    { id:1, target:"bā", audio:"八", opts:["bā","pá","mǎ","fà"] },
    { id:2, target:"máo", audio:"毛", opts:["mā","máo","mǎo","mào"] },
    { id:3, target:"gǒu", audio:"狗", opts:["gōu","góu","gǒu","gòu"] },
    { id:4, target:"chá", audio:"茶", opts:["chā","chá","chǎ","chà"] },
    { id:5, target:"xué", audio:"学", opts:["xiē","xué","xǔe","xuè"] }
  ];

  // Game 2 Questions
  const g2Q = [
    { id:1, audio:"八", fin:"ā", tgt:"b", opts:["b","p","m","f"] },
    { id:2, audio:"他", fin:"ā", tgt:"t", opts:["d","t","n","l"] },
    { id:3, audio:"狗", fin:"ǒu", tgt:"g", opts:["g","k","h","j"] },
    { id:4, audio:"茶", fin:"á", tgt:"ch", opts:["zh","ch","sh","r"] },
    { id:5, audio:"喝", fin:"ē", tgt:"h", opts:["g","k","h","f"] }
  ];

  // Game 3 Vocabulary
  const MATCH_5 = MAIN_20_VOCAB.filter(v => HAS_IMAGE.includes(v.id));

  const g1Score = g1Q.filter(q => g1Ans[q.id] === q.target).length;
  const g2Score = g2Q.filter(q => g2Ans[q.id] === q.tgt).length;
  const g3Score = Object.keys(g3Match).filter(k => g3Match[k] === k).length;
  const totalGameScore = g1Score + g2Score + g3Score;

  return (
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto pb-24 px-2 sm:px-4 text-slate-800 dark:text-slate-100 bg-[#FAF7F2] dark:bg-slate-950 min-h-screen p-4 sm:p-6 rounded-3xl border border-stone-300 dark:border-slate-800 shadow-xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap border-b border-stone-300 dark:border-slate-800 pb-4">
        <button
          type="button"
          onClick={() => { stopSpeech(); setCurrentView("hub"); }}
          className="inline-flex items-center gap-2 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-bold text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" /> ← กลับสู่สารบัญหลัก HSK 1
        </button>

        <div className="text-xs font-bold text-amber-900 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 px-4 py-1.5 rounded-xl border border-amber-300 dark:border-amber-800 shadow-sm">
          คะแนนเกมรวม: {totalGameScore} / 15
        </div>
      </div>

      <div className="space-y-2 border-l-4 border-amber-600 dark:border-amber-500 pl-4">
        <span className="px-3 py-1 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 font-black text-xs uppercase tracking-wider border border-amber-200 dark:border-amber-800">
          PAGE 02 · โซนกิจกรรม
        </span>
        <h1 className="text-3xl font-black text-stone-900 dark:text-white font-serif">🎮 ศูนย์รวมมินิเกม (Playground Zone)</h1>
        <p className="text-xs text-stone-600 dark:text-slate-400">ฝึกทักษะความแม่นยำผ่านมินิเกม 3 โหมด สนุกและท้าทาย</p>
      </div>

      {/* Game 1 */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800"><Gamepad2 className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">เกม 1: เลือกพยางค์จากเสียง (5 ข้อ)</h3>
              <p className="text-xs text-stone-500 dark:text-slate-400">กดฟังเสียงแล้วคลิกพยางค์ที่ถูกต้อง</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800">{g1Score}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {g1Q.map(q => (
            <div key={q.id} className="bg-[#FAF8F5] dark:bg-slate-950 p-4 rounded-2xl border border-stone-300 dark:border-slate-700 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-600 dark:text-slate-400">ข้อ {q.id}</span>
                <button type="button" onClick={() => speak(q.audio)} className="px-3 py-1.5 rounded-xl bg-amber-700 text-white font-black text-xs flex items-center gap-1 shadow hover:bg-amber-800"><Volume2 className="h-4 w-4" /> ฟัง 🔊</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {q.opts.map(o => {
                  const sel = g1Ans[q.id] === o, cor = o === q.target;
                  return (
                    <button key={o} type="button" onClick={() => { setG1Ans(p => ({...p, [q.id]: o})); cor ? playSuccessSound() : playErrorSound(); }}
                      className={`py-3 rounded-2xl border text-center font-bold text-sm transition-all ${sel ? (cor ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-white dark:bg-slate-900 border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-amber-600"}`}>
                      {o}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Game 2 */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-800"><Gamepad2 className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">เกม 2: เติมพยัญชนะต้น Initials (5 ข้อ)</h3>
              <p className="text-xs text-stone-500 dark:text-slate-400">ฟังเสียงเต็มแล้วเลือกพยัญชนะต้น</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-red-900 dark:text-red-300 border border-red-300 dark:border-red-800">{g2Score}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {g2Q.map(q => (
            <div key={q.id} className="bg-[#FAF8F5] dark:bg-slate-950 p-4 rounded-2xl border border-stone-300 dark:border-slate-700 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-stone-600 dark:text-slate-400">ข้อ {q.id}:</span>
                  <div className="text-xl font-black text-red-900 dark:text-red-300 bg-white dark:bg-slate-900 px-3 py-1 rounded-xl border border-stone-300 dark:border-slate-700 font-serif">
                    <span className="text-red-700 dark:text-red-400 underline decoration-dashed underline-offset-4">{g2Ans[q.id] || "_"}</span><span>{q.fin}</span>
                  </div>
                </div>
                <button type="button" onClick={() => speak(q.audio)} className="px-3 py-1.5 rounded-xl bg-red-700 text-white font-bold text-xs flex items-center gap-1 shadow hover:bg-red-800"><Volume2 className="h-4 w-4" /> ฟัง 🔊</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {q.opts.map(o => {
                  const sel = g2Ans[q.id] === o, cor = o === q.tgt;
                  return (
                    <button key={o} type="button" onClick={() => { setG2Ans(p => ({...p, [q.id]: o})); cor ? playSuccessSound() : playErrorSound(); }}
                      className={`py-2.5 rounded-xl border text-center font-bold text-sm transition-all ${sel ? (cor ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-white dark:bg-slate-900 border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-red-600"}`}>
                      {o}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Game 3 */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"><Gamepad2 className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">เกม 3: จับคู่คำศัพท์กับรูปภาพ (5 ข้อ)</h3>
              <p className="text-xs text-stone-500 dark:text-slate-400">คลิกเลือกคำศัพท์ → คลิกจับคู่รูป</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">{g3Score}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-900 dark:text-amber-300 block mb-2">คลิกเลือกคำศัพท์</span>
            {MATCH_5.map(v => {
              const matched = g3Match[v.id] === v.id;
              return (
                <button key={v.id} type="button" onClick={() => setSelMatch(v)}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${matched ? "bg-emerald-100 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-300 font-black" : selMatch?.id === v.id ? "bg-amber-100 dark:bg-amber-950/60 border-amber-500 dark:border-amber-600 text-amber-900 dark:text-amber-300 ring-2 ring-amber-400" : "bg-[#FAF8F5] dark:bg-slate-950 border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-emerald-600"}`}>
                  <div className="flex items-center gap-3"><span className="text-lg font-black text-red-900 dark:text-red-300 font-serif">{v.word}</span><span className="text-xs font-bold text-amber-800 dark:text-amber-300">({v.pinyin})</span></div>
                  {matched && <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />}
                </button>
              );
            })}
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300 block mb-2">คลิกจับคู่รูปภาพ</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[MATCH_5[2], MATCH_5[0], MATCH_5[4], MATCH_5[1], MATCH_5[3]].map(img => (
                <button key={img.id} type="button" onClick={() => { if (selMatch) { setG3Match(p => ({...p, [selMatch.id]: img.id})); selMatch.id === img.id ? playSuccessSound() : playErrorSound(); setSelMatch(null); } }}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-[#FAF8F5] dark:bg-slate-950 border-2 border-stone-300 dark:border-slate-700 hover:border-emerald-600 transition-all p-3 flex flex-col items-center justify-center shadow-sm">
                  <span className="text-5xl">{img.emoji}</span>
                  <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs">คลิกจับคู่</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
