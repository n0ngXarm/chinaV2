import React from "react";
import { useL01 } from "./L01Context.jsx";
import { ArrowLeft, Volume2, CheckCircle2, Award, RefreshCw, MessageSquare } from "../../../../ui/icon/index.jsx";
import { TONE_DRILL, DIALOGUE_MATCH, SHUFFLED_ANSWERS, TRANSLATION_QUIZ } from "../data/l01Data.js";

function Gamepad2({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5M9 5m6 0a3 3 0 013 3v8a3 3 0 01-3 3H9a3 3 0 01-3-3V8a3 3 0 013-3h6zM6 11h4m-2-2v4m7-2h.01M17 13h.01" />
    </svg>
  );
}

function Pencil({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  );
}

export function PracticeView() {
  const {
    setCurrentView, speak, stopSpeech,
    g1Ans, g2Ans, g3Match,
    toneDone, setToneDone, transAns, setTransAns,
    selDlgQ, setSelDlgQ, dlgMatch, setDlgMatch,
    playSuccessSound, playErrorSound, resetAll
  } = useL01();

  const g1Score = Object.keys(g1Ans).length;
  const g2Score = Object.keys(g2Ans).length;
  const g3Score = Object.keys(g3Match).length;
  const toneScore = Object.values(toneDone).filter(Boolean).length;
  const transScore = TRANSLATION_QUIZ.filter(q => transAns[q.id] === q.answer).length;
  const dlgScore = DIALOGUE_MATCH.filter(q => dlgMatch[q.id] === q.a).length;

  const totalScore = g1Score + g2Score + g3Score + toneScore + transScore + dlgScore;
  const maxScore = 30;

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

        <div className="text-xs font-bold text-emerald-900 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-4 py-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 shadow-sm">
          คะแนนรวมสะสม: {totalScore} / {maxScore}
        </div>
      </div>

      <div className="space-y-2 border-l-4 border-emerald-700 dark:border-emerald-500 pl-4">
        <span className="px-3 py-1 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-black text-xs uppercase tracking-wider border border-emerald-200 dark:border-emerald-800">
          PAGE 03 · แบบฝึกหัด & ประเมินผล
        </span>
        <h1 className="text-3xl font-black text-stone-900 dark:text-white font-serif flex items-center gap-2">
          <Pencil className="h-7 w-7 text-emerald-800 dark:text-emerald-400" />
          <span>✍️ สมุดแบบฝึกหัด & AI Diagnostic Center</span>
        </h1>
        <p className="text-xs text-stone-600 dark:text-slate-400">ประเมินผลการเรียนรู้อย่างเป็นระบบและรับรายงานจุดแข็ง/จุดปรับปรุง</p>
      </div>

      {/* Exercise 1 (FIXED TTS AUDIO LOGIC) */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800"><Pencil className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">แบบฝึกหัด 1: ฝึกอ่านออกเสียงวรรณยุกต์ (5 กลุ่ม)</h3>
              <p className="text-xs text-stone-500 dark:text-slate-400">กดฟังเสียงแต่ละตัวอักษร ฝึกพูดตาม แล้วกดเช็ค ✅</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-900 dark:text-purple-300 border border-purple-300 dark:border-purple-800">{toneScore}/5</span>
        </div>
        <div className="space-y-3">
          {TONE_DRILL.map(group => (
            <div key={group.id} className={`bg-[#FAF8F5] dark:bg-slate-950 p-4 rounded-2xl border transition-all ${toneDone[group.id] ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20" : "border-stone-300 dark:border-slate-800"}`}>
              {/* Group label */}
              {group.label && (
                <div className="text-[10px] font-black text-purple-700 dark:text-purple-400 uppercase tracking-wider mb-2 px-1">
                  {group.label}
                </div>
              )}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs font-bold text-stone-600 dark:text-slate-400">กลุ่ม {group.id}:</span>
                  {group.tones.map((tone, idx) => (
                    <button key={idx} type="button"
                      onClick={() => speak(group.audioTexts ? group.audioTexts[idx] : group.chars[idx])}
                      className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-purple-300 dark:border-purple-800 hover:bg-purple-700 hover:text-white transition-colors text-center shadow-sm flex flex-col items-center gap-0.5">
                      <div className="text-lg font-black text-purple-900 dark:text-purple-300">{tone}</div>
                      <div className="text-[11px] font-bold text-stone-700 dark:text-slate-300 flex items-center gap-1">
                        <Volume2 className="h-3 w-3 text-purple-500" />
                        <span className="font-serif text-red-800 dark:text-red-400">
                          {group.audioTexts ? group.audioTexts[idx] : group.chars[idx]}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => { setToneDone(p => ({...p, [group.id]: !p[group.id]})); if (!toneDone[group.id]) playSuccessSound(); }}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${toneDone[group.id] ? "bg-emerald-600 text-white shadow" : "bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 border border-stone-300 dark:border-slate-800 hover:border-emerald-600"}`}>
                  {toneDone[group.id] ? "✅ ฝึกแล้ว" : "☐ ฝึกพูดตามแล้วกดเช็ค"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* Exercise 2 (WITH AUDIO BUTTONS) */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-pink-50 dark:bg-pink-950/40 text-pink-800 dark:text-pink-300 border border-pink-200 dark:border-pink-800"><MessageSquare className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">แบบฝึกหัด 2: จับคู่บทสนทนา (5 ข้อ)</h3>
              <p className="text-xs text-stone-500 dark:text-slate-400">กดฟังเสียงแต่ละตัวเลือก → คลิกคำถามซ้าย → คลิกคำตอบขวา</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950/60 text-pink-900 dark:text-pink-300 border border-pink-300 dark:border-pink-800">{dlgScore}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-pink-900 dark:text-pink-300 block mb-2">คำถาม (เลือกก่อน)</span>
            {DIALOGUE_MATCH.map(q => {
              const matched = dlgMatch[q.id] === q.a;
              return (
                <div key={q.id} className="flex items-center gap-2">
                  <button type="button" onClick={() => speak(q.q)} className="p-2 rounded-xl bg-pink-100 dark:bg-slate-800 text-pink-800 dark:text-pink-300 hover:bg-pink-600 hover:text-white transition-colors border border-pink-200 dark:border-slate-700 shrink-0" title="ฟังเสียงคำถาม">
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => setSelDlgQ(q)}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${matched ? "bg-emerald-100 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-300 font-black" : selDlgQ?.id === q.id ? "bg-pink-100 dark:bg-pink-950/40 border-pink-500 text-pink-900 dark:text-pink-300 ring-2 ring-pink-400" : "bg-[#FAF8F5] dark:bg-slate-950 border-stone-300 dark:border-slate-800 text-stone-800 dark:text-slate-200 hover:border-pink-500"}`}>
                    <div>
                      <span className="text-sm font-black text-stone-900 dark:text-white font-serif">{q.q}</span>
                      <span className="text-[10px] text-amber-800 dark:text-amber-300 ml-2 font-bold">({q.qPy})</span>
                      <span className="text-[10px] text-stone-500 dark:text-slate-400 ml-2">{q.qTh}</span>
                    </div>
                    {matched && <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300 block mb-2">คำตอบ (จับคู่)</span>
            {SHUFFLED_ANSWERS.map(a => (
              <div key={a.id} className="flex items-center gap-2">
                <button type="button" onClick={() => speak(a.a)} className="p-2 rounded-xl bg-emerald-100 dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white transition-colors border border-emerald-200 dark:border-slate-700 shrink-0" title="ฟังเสียงคำตอบ">
                  <Volume2 className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => { if (selDlgQ) { setDlgMatch(p => ({...p, [selDlgQ.id]: a.a})); selDlgQ.a === a.a ? playSuccessSound() : playErrorSound(); setSelDlgQ(null); } }}
                  className="w-full p-3 rounded-2xl border border-stone-300 dark:border-slate-800 bg-[#FAF8F5] dark:bg-slate-950 text-left hover:border-emerald-600 transition-all shadow-sm">
                  <span className="text-sm font-black text-stone-900 dark:text-white font-serif">{a.a}</span>
                  <span className="text-[10px] text-amber-800 dark:text-amber-300 ml-2 font-bold">({a.aPy})</span>
                  <span className="text-[10px] text-stone-500 dark:text-slate-400 ml-2">{a.aTh}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exercise 3 (WITH PINYIN LABELS) */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-950/40 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800"><Pencil className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">แบบฝึกหัด 3: แปลคำศัพท์ ไทย → จีน (5 ข้อ)</h3>
              <p className="text-xs text-stone-500 dark:text-slate-400">เห็นคำไทย → เลือกคำจีน+พินอินที่ถูกต้อง</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-900 dark:text-orange-300 border border-orange-300 dark:border-orange-800">{transScore}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRANSLATION_QUIZ.map(q => (
            <div key={q.id} className="bg-[#FAF8F5] dark:bg-slate-950 p-4 rounded-2xl border border-stone-300 dark:border-slate-800 space-y-3 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-stone-600 dark:text-slate-400">ข้อ {q.id}:</span>
                <span className="text-lg font-black text-orange-900 dark:text-orange-300 bg-orange-100 dark:bg-orange-950/60 px-4 py-1 rounded-xl border border-orange-300 dark:border-orange-800">{q.th}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {q.options.map((optObj, idx) => {
                  const optZh = typeof optObj === "string" ? optObj : optObj.zh;
                  const optPy = typeof optObj === "string" ? "" : optObj.py;
                  const sel = transAns[q.id] === optZh, cor = optZh === q.answer;
                  return (
                    <button key={idx} type="button" onClick={() => { setTransAns(p => ({...p, [q.id]: optZh})); cor ? playSuccessSound() : playErrorSound(); }}
                      className={`py-2 px-1 rounded-xl border text-center transition-all ${sel ? (cor ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-white dark:bg-slate-900 border-stone-300 dark:border-slate-800 text-stone-800 dark:text-slate-200 hover:border-orange-600"}`}>
                      <div className="text-base font-black font-serif">{optZh}</div>
                      {optPy && <div className="text-[10px] font-bold text-amber-800 dark:text-amber-300 mt-0.5">{optPy}</div>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Diagnostic Center */}
      <section className="rounded-3xl border-2 border-amber-600/40 dark:border-amber-500/30 bg-gradient-to-br from-[#FAF8F5] dark:from-slate-950 via-white dark:via-slate-900 to-red-50 dark:to-red-950/40 p-6 sm:p-10 text-center space-y-6 shadow-md">
        <div className="inline-flex p-4 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800 shadow-inner mb-1">
          <Award className="h-10 w-10" />
        </div>
        <div>
          <h3 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-white font-serif">📊 AI Diagnostic Center</h3>
          <p className="text-xs text-stone-600 dark:text-slate-400 mt-1">สรุปคะแนนประเมินผลการเรียนรวมเต็ม 30 คะแนน</p>
        </div>

        <div className="max-w-xl mx-auto p-5 rounded-2xl bg-white dark:bg-slate-950 border border-stone-300 dark:border-slate-800 text-left space-y-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-red-700 dark:border-cyan-400 shrink-0 shadow bg-slate-900 flex items-center justify-center">
              <img
                src={new URL("../../doc/HSK1/lesson-01/assets/xiaoyu.png", import.meta.url).href}
                alt="AI Xiaoyu"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
              />
              <div className="hidden inset-0 bg-cyan-500 rounded-full items-center justify-center text-white font-black text-xs">
                🤖
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-red-900 dark:text-cyan-300">AI เสี่ยวอวี่ (Diagnostic Report)</div>
              <div className="text-xs text-amber-800 dark:text-amber-300 font-semibold">
                {totalScore >= 24 ? "Status: Mastered 🚀" : totalScore >= 14 ? "Status: Intermediate ⚡️" : "Status: Need Practice 🔄"}
              </div>
            </div>
          </div>
          <p className="text-xs text-stone-700 dark:text-slate-300 leading-relaxed italic">
            {totalScore >= 24
              ? `"ยอดเยี่ยมค่ะ! คะแนน ${totalScore}/${maxScore} ระดับเหรียญทอง! คุณเข้าใจพินอิน วรรณยุกต์ คำศัพท์ และบทสนทนาแม่นยำมาก!"`
              : totalScore >= 14
              ? `"ทำได้ดีค่ะ! ${totalScore}/${maxScore} ลองกลับไปทบทวนในมินิเกมและแบบฝึกหัดอีกครั้งเพื่อเก็บคะแนนเต็มนะคะ!"`
              : `"ไม่ต้องกังวลค่ะ! ค่อยๆ กลับไปฝึกฟังในส่วนบทเรียนแล้วกลับมาสะสมคะแนนได้ไม่จำกัดค่ะ!"`}
          </p>
        </div>

        <div className="inline-flex items-center justify-center gap-3 bg-white dark:bg-slate-950 px-6 py-4 rounded-2xl border border-stone-300 dark:border-slate-800 shadow-sm flex-wrap">
          <div className="text-sm font-black text-stone-900 dark:text-white">
            คะแนนรวมปัจจุบัน: <span className="text-2xl font-black text-red-800 dark:text-amber-400 font-serif">{totalScore} / {maxScore}</span>
          </div>
        </div>

        <div className="pt-2">
          <button type="button" onClick={resetAll} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-700 text-white text-xs font-black shadow hover:bg-red-800 transition-all border border-red-800">
            <RefreshCw className="h-4 w-4" /> รีเซ็ตคะแนนทั้งหมด
          </button>
        </div>
      </section>
    </div>
  );
}
