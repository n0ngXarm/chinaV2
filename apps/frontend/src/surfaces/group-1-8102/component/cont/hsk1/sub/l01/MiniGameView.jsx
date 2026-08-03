import React, { useState } from "react";
import { useL01 } from "./L01Context.jsx";
import { Volume2, CheckCircle2 } from "../../../../ui/icon/index.jsx";
import { HAS_IMAGE, MAIN_20_VOCAB } from "../data/l01Data.js";

function Gamepad2({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5M9 5m6 0a3 3 0 013 3v8a3 3 0 01-3 3H9a3 3 0 01-3-3V8a3 3 0 013-3h6zM6 11h4m-2-2v4m7-2h.01M17 13h.01" />
    </svg>
  );
}

const getAssetPath = (filename) => {
  try {
    return new URL(`../../../../../doc/HSK1/lesson-01/assets/vocabulary/${filename}`, import.meta.url).href;
  } catch (e) {
    return `/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/${filename}`;
  }
};

const playSuccessSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx(); const now = ctx.currentTime;
    const o1 = ctx.createOscillator(); const g1 = ctx.createGain();
    o1.type="sine"; o1.frequency.setValueAtTime(523.25,now); g1.gain.setValueAtTime(0.15,now); g1.gain.exponentialRampToValueAtTime(0.001,now+0.3);
    o1.connect(g1); g1.connect(ctx.destination); o1.start(now); o1.stop(now+0.3);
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

export function MiniGameView({ g1Score, g2Score, g3Score, totalGameScore }) {
  const {
    speak,
    activeGameId, setActiveGameId,
    g1Ans, setG1Ans,
    g2Ans, setG2Ans,
    g3Match, setG3Match,
    selMatch, setSelMatch
  } = useL01();

  const [imgErrors, setImgErrors] = useState({});
  const handleImageError = (id) => setImgErrors(prev => ({ ...prev, [id]: true }));

  const g1Q = [
    { id:1, target:"bā", audio:"八", opts:["bā","pá","mǎ","fà"] },
    { id:2, target:"máo", audio:"毛", opts:["mā","máo","mǎo","mào"] },
    { id:3, target:"gǒu", audio:"狗", opts:["gōu","góu","gǒu","gòu"] },
    { id:4, target:"chá", audio:"茶", opts:["chā","chá","chǎ","chà"] },
    { id:5, target:"xué", audio:"学", opts:["xiē","xué","xǔe","xuè"] }
  ];

  const g2Q = [
    { id:1, audio:"八", fin:"ā", tgt:"b", opts:["b","p","m","f"] },
    { id:2, audio:"他", fin:"ā", tgt:"t", opts:["d","t","n","l"] },
    { id:3, audio:"狗", fin:"ǒu", tgt:"g", opts:["g","k","h","j"] },
    { id:4, audio:"茶", fin:"á", tgt:"ch", opts:["zh","ch","sh","r"] },
    { id:5, audio:"喝", fin:"ē", tgt:"h", opts:["g","k","h","f"] }
  ];

  const MATCH_5 = MAIN_20_VOCAB.filter(v => HAS_IMAGE.includes(v.id));

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between border-b border-emerald-500/30 pb-3 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1 rounded-xl bg-emerald-500 text-black font-black text-xs uppercase tracking-wider shadow-md">Section 2</span>
          <h2 className="text-2xl font-black text-white">🎮 Playground & Mini-Games (ศูนย์รวมมินิเกม)</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-emerald-300 bg-emerald-950/60 px-4 py-1.5 rounded-xl border border-emerald-500/30">
            คะแนนมินิเกมรวม: {totalGameScore} / 15
          </span>
        </div>
      </div>

      {/* Game Selector Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: "all", label: "🕹️ เล่นทุกเกม (All Games)" },
          { id: "g1", label: "🎯 Game 1: ฟังเลือกพยางค์", score: g1Score },
          { id: "g2", label: "🔤 Game 2: เติมพยัญชนะต้น", score: g2Score },
          { id: "g3", label: "🖼️ Game 3: จับคู่คำกับภาพ", score: g3Score }
        ].map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActiveGameId(g.id)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all whitespace-nowrap border flex items-center gap-2 ${
              activeGameId === g.id
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-amber-300 shadow-md scale-[1.02]"
                : "bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white"
            }`}
          >
            <span>{g.label}</span>
            {g.score !== undefined && (
              <span className="px-2 py-0.5 rounded-full bg-slate-900 text-amber-300 text-[10px] border border-amber-500/30">
                {g.score}/5
              </span>
            )}
          </button>
        ))}
      </div>

      {/* G1 */}
      {(activeGameId === "all" || activeGameId === "g1") && (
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
      )}

      {/* G2 */}
      {(activeGameId === "all" || activeGameId === "g2") && (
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
      )}

      {/* G3 */}
      {(activeGameId === "all" || activeGameId === "g3") && (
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
      )}
    </div>
  );
}
