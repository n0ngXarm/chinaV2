import React, { useState } from "react";
import { useL01 } from "./L01Context.jsx";
import { MessageSquare, Volume2, CheckCircle2, Award, RefreshCw } from "../../../../ui/icon/index.jsx";
import {
  TONE_DRILL,
  TRANSLATION_QUIZ,
  DIALOGUE_MATCH,
  SHUFFLED_ANSWERS
} from "../data/l01Data.js";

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
const AI_XIAOYU_FALLBACK = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80";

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

export function PracticeView({ toneScore, dlgScore, transScore, g1Score, g2Score, g3Score, grandTotalScore, maxGrandScore }) {
  const {
    speak,
    speakAs,
    toneDone, setToneDone,
    transAns, setTransAns,
    selDlgQ, setSelDlgQ,
    dlgMatch, setDlgMatch,
    resetAllScores
  } = useL01();

  const [aiImgError, setAiImgError] = useState(false);
  const aiAvatarSrc = aiImgError ? AI_XIAOYU_FALLBACK : getAssetPath("ai_xiaoyu.png");

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between border-b border-purple-500/30 pb-3 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1 rounded-xl bg-purple-600 text-white font-black text-xs uppercase tracking-wider shadow-md">Section 3</span>
          <h2 className="text-2xl font-black text-white">✍️ แบบฝึกหัด & ประเมินผล (Exercises & Diagnostic Center)</h2>
        </div>
        <span className="text-xs font-bold text-purple-300 bg-purple-950/60 px-4 py-1.5 rounded-xl border border-purple-500/30">
          คะแนนแบบฝึกหัด: {toneScore + dlgScore + transScore} / 15
        </span>
      </div>

      {/* E1: Tone Reading Drill */}
      <section className="rounded-3xl border border-purple-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20"><Gamepad2 className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">แบบฝึกหัด 1: ฝึกอ่านออกเสียงวรรณยุกต์ (5 กลุ่ม)</h3>
              <p className="text-xs text-slate-400">กดฟังเสียงแต่ละตัวอักษร ฝึกพูดตาม แล้วกดเช็ค ✅</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">{toneScore}/5</span>
        </div>
        <div className="space-y-3">
          {TONE_DRILL.map(group => (
            <div key={group.id} className={`bg-slate-950 p-4 rounded-2xl border transition-all ${toneDone[group.id]?"border-emerald-500/50 bg-emerald-950/20":"border-slate-800"}`}>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs font-bold text-slate-400">กลุ่ม {group.id}:</span>
                  {group.tones.map((tone, idx) => (
                    <button key={idx} type="button" onClick={() => speak(group.chars[idx])} className="px-3 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 transition-colors text-center">
                      <div className="text-lg font-black text-purple-300">{tone}</div>
                      <div className="text-[10px] text-slate-400">{group.chars[idx]}</div>
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => { setToneDone(p => ({...p, [group.id]: !p[group.id]})); if(!toneDone[group.id]) playSuccessSound(); }}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${toneDone[group.id]?"bg-emerald-500 text-black shadow-md":"bg-slate-900 text-slate-400 border border-slate-700 hover:border-emerald-500/50"}`}>
                  {toneDone[group.id] ? "✅ ฝึกแล้ว" : "☐ ฝึกพูดตามแล้วกดเช็ค"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* E2: Dialogue Match */}
      <section className="rounded-3xl border border-pink-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-pink-500/10 text-pink-400 border border-pink-500/20"><MessageSquare className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">แบบฝึกหัด 2: จับคู่บทสนทนา (5 ข้อ)</h3>
              <p className="text-xs text-slate-400">คลิกคำถามซ้าย → คลิกคำตอบขวาที่ถูกต้อง (กด 🔊 เพื่อฟังเสียงได้)</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">{dlgScore}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-pink-400 block mb-2">คำถาม (เลือกก่อน)</span>
            {DIALOGUE_MATCH.map(q => {
              const matched = dlgMatch[q.id] === q.a;
              return <button key={q.id} type="button" onClick={() => setSelDlgQ(q)}
                className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${matched?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black":selDlgQ?.id===q.id?"bg-pink-500/20 border-pink-500 text-pink-300 ring-2 ring-pink-500/50":"bg-slate-950 border-slate-800 text-slate-200 hover:border-pink-500/40"}`}>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={(e) => { e.stopPropagation(); speak(q.q); }} className="p-1.5 rounded-lg bg-pink-500/20 text-pink-300 hover:bg-pink-500/40 transition-colors">
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <div><span className="text-sm font-black text-white">{q.q}</span><span className="text-[10px] text-slate-400 ml-2">{q.qTh}</span></div>
                </div>
                {matched && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
              </button>;
            })}
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-400 block mb-2">คำตอบ (จับคู่)</span>
            {SHUFFLED_ANSWERS.map(a => (
              <button key={a.id} type="button" onClick={() => { if(selDlgQ){setDlgMatch(p=>({...p,[selDlgQ.id]:a.a})); selDlgQ.a===a.a?playSuccessSound():playErrorSound(); setSelDlgQ(null);} }}
                className="w-full p-3 rounded-2xl border border-slate-800 bg-slate-950 text-left hover:border-emerald-500/40 transition-all flex items-center justify-between">
                <div>
                  <span className="text-sm font-black text-white">{a.a}</span><span className="text-[10px] text-slate-400 ml-2">{a.aTh}</span>
                </div>
                <button type="button" onClick={(e) => { e.stopPropagation(); speak(a.a); }} className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/40 transition-colors">
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* E3: Translation Quiz */}
      <section className="rounded-3xl border border-orange-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-400 border border-orange-500/20"><Gamepad2 className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">แบบฝึกหัด 3: แปลคำศัพท์ ไทย → จีน (5 ข้อ)</h3>
              <p className="text-xs text-slate-400">เห็นคำไทย → เลือกคำจีนที่ตรง (มีพินอินกำกับใต้ตัวจีน)</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30">{transScore}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRANSLATION_QUIZ.map(q => (
            <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400">ข้อ {q.id}:</span>
                <span className="text-lg font-black text-orange-400 bg-orange-500/10 px-4 py-1 rounded-xl border border-orange-500/30">{q.th}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {q.options.map(o => {
                  const sel = transAns[q.id]===o.zh, cor = o.zh===q.answer;
                  return <button key={o.zh} type="button" onClick={() => { setTransAns(p=>({...p,[q.id]:o.zh})); cor?playSuccessSound():playErrorSound(); }}
                    className={`py-2 px-1 rounded-xl border text-center font-bold transition-all flex flex-col items-center justify-center ${sel?(cor?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black shadow-md":"bg-red-500/20 border-red-500 text-red-300 font-black"):"bg-slate-900 border-slate-800 text-slate-200 hover:border-orange-500/40"}`}>
                    <span className="text-base font-black text-white">{o.zh}</span>
                    <span className="text-[10px] text-amber-300 font-normal">{o.pinyin}</span>
                  </button>;
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Diagnostic Center */}
      <section className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950/70 p-6 sm:p-10 text-center space-y-6 shadow-2xl backdrop-blur-xl">
        <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-amber-500/20 to-red-500/20 text-amber-300 border border-amber-500/40 shadow-inner mb-1"><Award className="h-10 w-10" /></div>
        <div>
          <h3 className="text-2xl sm:text-4xl font-black text-white">📊 AI Diagnostic Center</h3>
          <p className="text-xs text-slate-400 mt-1">สรุปคะแนนจาก มินิเกม 3 ข้อ + แบบฝึกหัด 3 ข้อ (รวมทั้งสิ้น 30 คะแนน)</p>
        </div>

        <div className="max-w-xl mx-auto p-5 rounded-2xl bg-slate-950/80 border border-red-500/30 text-left space-y-3 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400 cursor-pointer" onClick={() => speakAs("你好！我是AI小语", true)}><img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" /></div>
            <div>
              <div className="text-xs font-bold text-red-400">AI เสี่ยวอวี่ (Diagnostic Report)</div>
              <div className="text-xs text-amber-300 font-semibold">{grandTotalScore>=24?"Status: Mastered 🚀":grandTotalScore>=14?"Status: Intermediate ⚡️":"Status: Need Practice 🔄"}</div>
            </div>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed italic">
            {grandTotalScore>=24?`"ยอดเยี่ยมค่ะ! คะแนน ${grandTotalScore}/${maxGrandScore} ระดับเหรียญทอง! คุณเข้าใจพินอิน วรรณยุกต์ คำศัพท์ และบทสนทนาแม่นยำมาก!"`:grandTotalScore>=14?`"ทำได้ดีค่ะ! ${grandTotalScore}/${maxGrandScore} ลองกลับไปทบทวนแล้วเล่นใหม่เพื่อเก็บคะแนนเต็มนะคะ!"`:`"ไม่ต้องกังวลค่ะ! ค่อยๆ ฝึกฟังในเฟส 1 แล้วกลับมาเล่นใหม่ได้ไม่จำกัด!"`}
          </p>
        </div>

        <div className="inline-flex items-center justify-center gap-3 bg-slate-950/90 px-6 py-4 rounded-2xl border border-slate-800 shadow-md flex-wrap">
          {[
            {l:"เกม 1",s:g1Score,m:5,c:"text-amber-400"},
            {l:"เกม 2",s:g2Score,m:5,c:"text-red-400"},
            {l:"เกม 3",s:g3Score,m:5,c:"text-emerald-400"},
            {l:"ฝึกอ่าน",s:toneScore,m:5,c:"text-purple-400"},
            {l:"จับคู่สนทนา",s:dlgScore,m:5,c:"text-pink-400"},
            {l:"แปลคำ",s:transScore,m:5,c:"text-orange-400"}
          ].map((x,i) => (
            <div key={i} className="text-xs text-slate-400 font-bold">{x.l}: <span className={x.c}>{x.s}/{x.m}</span></div>
          ))}
          <div className="text-sm font-black text-white border-l border-slate-700 pl-3">
            รวม: <span className="text-2xl font-black text-amber-400">{grandTotalScore}/{maxGrandScore}</span>
          </div>
        </div>

        <div className="pt-2">
          <button type="button" onClick={resetAllScores} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-black shadow-xl hover:brightness-110 transition-all border border-red-400/40">
            <RefreshCw className="h-4 w-4" /> รีเซ็ตคะแนนทั้งหมด
          </button>
        </div>
      </section>
    </div>
  );
}
