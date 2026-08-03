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
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto pb-24 px-2 sm:px-4 text-slate-800 bg-[#FAF7F2] min-h-screen p-4 sm:p-6 rounded-3xl border border-stone-300 shadow-xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap border-b border-stone-300 pb-4">
        <button
          type="button"
          onClick={() => { stopSpeech(); setCurrentView("hub"); }}
          className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-stone-800 hover:bg-stone-100 transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" /> ← กลับสู่สารบัญหลัก HSK 1
        </button>

        <div className="text-xs font-bold text-emerald-900 bg-emerald-100 px-4 py-1.5 rounded-xl border border-emerald-300 shadow-sm">
          คะแนนรวมสะสม: {totalScore} / {maxScore}
        </div>
      </div>

      <div className="space-y-2 border-l-4 border-emerald-700 pl-4">
        <span className="px-3 py-1 rounded bg-emerald-100 text-emerald-900 font-black text-xs uppercase tracking-wider border border-emerald-200">
          PAGE 03 · แบบฝึกหัด & ประเมินผล
        </span>
        <h1 className="text-3xl font-black text-stone-900 font-serif flex items-center gap-2">
          <Pencil className="h-7 w-7 text-emerald-800" />
          <span>✍️ สมุดแบบฝึกหัด & AI Diagnostic Center</span>
        </h1>
        <p className="text-xs text-stone-600">ประเมินผลการเรียนรู้อย่างเป็นระบบและรับรายงานจุดแข็ง/จุดปรับปรุง</p>
      </div>

      {/* Exercise 1 */}
      <section className="rounded-3xl border-2 border-stone-300 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-purple-50 text-purple-800 border border-purple-200"><Pencil className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 font-serif">แบบฝึกหัด 1: ฝึกอ่านออกเสียงวรรณยุกต์ (5 กลุ่ม)</h3>
              <p className="text-xs text-stone-500">กดฟังเสียงแต่ละตัวอักษร ฝึกพูดตาม แล้วกดเช็ค ✅</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-300">{toneScore}/5</span>
        </div>
        <div className="space-y-3">
          {TONE_DRILL.map(group => (
            <div key={group.id} className={`bg-[#FAF8F5] p-4 rounded-2xl border transition-all ${toneDone[group.id] ? "border-emerald-500 bg-emerald-50/50" : "border-stone-300"}`}>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs font-bold text-stone-600">กลุ่ม {group.id}:</span>
                  {group.tones.map((tone, idx) => (
                    <button key={idx} type="button" onClick={() => speak(group.chars[idx])} className="px-3 py-2 rounded-xl bg-white border border-purple-300 hover:bg-purple-700 hover:text-white transition-colors text-center shadow-sm">
                      <div className="text-lg font-black text-purple-900 font-serif">{tone}</div>
                      <div className="text-[10px] text-stone-500">{group.chars[idx]}</div>
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => { setToneDone(p => ({...p, [group.id]: !p[group.id]})); if (!toneDone[group.id]) playSuccessSound(); }}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${toneDone[group.id] ? "bg-emerald-600 text-white shadow" : "bg-white text-stone-700 border border-stone-300 hover:border-emerald-600"}`}>
                  {toneDone[group.id] ? "✅ ฝึกแล้ว" : "☐ ฝึกพูดตามแล้วกดเช็ค"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Exercise 2 */}
      <section className="rounded-3xl border-2 border-stone-300 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-pink-50 text-pink-800 border border-pink-200"><MessageSquare className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 font-serif">แบบฝึกหัด 2: จับคู่บทสนทนา (5 ข้อ)</h3>
              <p className="text-xs text-stone-500">คลิกคำถามซ้าย → คลิกคำตอบขวาที่ถูกต้อง</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-100 text-pink-900 border border-pink-300">{dlgScore}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-pink-900 block mb-2">คำถาม (เลือกก่อน)</span>
            {DIALOGUE_MATCH.map(q => {
              const matched = dlgMatch[q.id] === q.a;
              return (
                <button key={q.id} type="button" onClick={() => setSelDlgQ(q)}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${matched ? "bg-emerald-100 border-emerald-500 text-emerald-900 font-black" : selDlgQ?.id === q.id ? "bg-pink-100 border-pink-500 text-pink-900 ring-2 ring-pink-400" : "bg-[#FAF8F5] border-stone-300 text-stone-800 hover:border-pink-500"}`}>
                  <div><span className="text-sm font-black text-stone-900 font-serif">{q.q}</span><span className="text-[10px] text-stone-500 ml-2">{q.qTh}</span></div>
                  {matched && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                </button>
              );
            })}
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-900 block mb-2">คำตอบ (จับคู่)</span>
            {SHUFFLED_ANSWERS.map(a => (
              <button key={a.id} type="button" onClick={() => { if (selDlgQ) { setDlgMatch(p => ({...p, [selDlgQ.id]: a.a})); selDlgQ.a === a.a ? playSuccessSound() : playErrorSound(); setSelDlgQ(null); } }}
                className="w-full p-3 rounded-2xl border border-stone-300 bg-[#FAF8F5] text-left hover:border-emerald-600 transition-all shadow-sm">
                <span className="text-sm font-black text-stone-900 font-serif">{a.a}</span><span className="text-[10px] text-stone-500 ml-2">{a.aTh}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Exercise 3 */}
      <section className="rounded-3xl border-2 border-stone-300 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-orange-50 text-orange-800 border border-orange-200"><Pencil className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 font-serif">แบบฝึกหัด 3: แปลคำศัพท์ ไทย → จีน (5 ข้อ)</h3>
              <p className="text-xs text-stone-500">เห็นคำไทย → เลือกคำจีนที่ตรง</p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-300">{transScore}/5</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRANSLATION_QUIZ.map(q => (
            <div key={q.id} className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-300 space-y-3 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-stone-600">ข้อ {q.id}:</span>
                <span className="text-lg font-black text-orange-900 bg-orange-100 px-4 py-1 rounded-xl border border-orange-300">{q.th}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {q.options.map(o => {
                  const sel = transAns[q.id] === o, cor = o === q.answer;
                  return (
                    <button key={o} type="button" onClick={() => { setTransAns(p => ({...p, [q.id]: o})); cor ? playSuccessSound() : playErrorSound(); }}
                      className={`py-3 rounded-xl border text-center font-bold text-sm transition-all font-serif ${sel ? (cor ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-white border-stone-300 text-stone-800 hover:border-orange-600"}`}>{o}</button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Diagnostic Center */}
      <section className="rounded-3xl border-2 border-amber-600/40 bg-gradient-to-br from-[#FAF8F5] via-white to-red-50 p-6 sm:p-10 text-center space-y-6 shadow-md">
        <div className="inline-flex p-4 rounded-full bg-amber-100 text-amber-900 border border-amber-300 shadow-inner mb-1">
          <Award className="h-10 w-10" />
        </div>
        <div>
          <h3 className="text-2xl sm:text-4xl font-black text-stone-900 font-serif">📊 AI Diagnostic Center</h3>
          <p className="text-xs text-stone-600 mt-1">สรุปคะแนนประเมินผลการเรียนรวมเต็ม 30 คะแนน</p>
        </div>

        <div className="max-w-xl mx-auto p-5 rounded-2xl bg-white border border-stone-300 text-left space-y-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-red-700 shrink-0 shadow">
              <img src="/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/ai_xiaoyu.png" alt="AI Xiaoyu" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-xs font-bold text-red-900">AI เสี่ยวอวี่ (Diagnostic Report)</div>
              <div className="text-xs text-amber-800 font-semibold">
                {totalScore >= 24 ? "Status: Mastered 🚀" : totalScore >= 14 ? "Status: Intermediate ⚡️" : "Status: Need Practice 🔄"}
              </div>
            </div>
          </div>
          <p className="text-xs text-stone-700 leading-relaxed italic">
            {totalScore >= 24
              ? `"ยอดเยี่ยมค่ะ! คะแนน ${totalScore}/${maxScore} ระดับเหรียญทอง! คุณเข้าใจพินอิน วรรณยุกต์ คำศัพท์ และบทสนทนาแม่นยำมาก!"`
              : totalScore >= 14
              ? `"ทำได้ดีค่ะ! ${totalScore}/${maxScore} ลองกลับไปทบทวนในมินิเกมและแบบฝึกหัดอีกครั้งเพื่อเก็บคะแนนเต็มนะคะ!"`
              : `"ไม่ต้องกังวลค่ะ! ค่อยๆ กลับไปฝึกฟังในส่วนบทเรียนแล้วกลับมาสะสมคะแนนได้ไม่จำกัดค่ะ!"`}
          </p>
        </div>

        <div className="inline-flex items-center justify-center gap-3 bg-white px-6 py-4 rounded-2xl border border-stone-300 shadow-sm flex-wrap">
          <div className="text-sm font-black text-stone-900">
            คะแนนรวมปัจจุบัน: <span className="text-2xl font-black text-red-800 font-serif">{totalScore} / {maxScore}</span>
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
