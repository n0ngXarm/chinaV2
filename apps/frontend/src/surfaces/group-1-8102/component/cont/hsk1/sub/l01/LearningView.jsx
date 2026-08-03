import React, { useState } from "react";
import { useL01 } from "./L01Context.jsx";
import { BookOpen, ArrowLeft, Volume2, Sparkles, CheckCircle2, Flame, MessageSquare } from "../../../../ui/icon/index.jsx";
import { MAIN_20_VOCAB, DIALOGUE_SCENARIOS, INITIALS_DATA, FINALS_DATA } from "../data/l01Data.js";

function Sliders({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  );
}

export function LearningView() {
  const {
    setCurrentView, speak, activeSpeechText, stopSpeech,
    showPinyin, setShowPinyin, showThai, setShowThai, showEnglish, setShowEnglish,
    quiz1Ans, setQuiz1Ans, quiz2Ans, setQuiz2Ans, quiz3Ans, setQuiz3Ans,
    playSuccessSound, playErrorSound
  } = useL01();

  const [audioSpeed, setAudioSpeed] = useState(0.85);

  // Chat Window State
  const [activeScenarioId, setActiveScenarioId] = useState(1);
  const activeScenario = DIALOGUE_SCENARIOS.find(s => s.id === activeScenarioId) || DIALOGUE_SCENARIOS[0];

  // Auto-play state for chat window
  const [autoChatPlaying, setAutoChatPlaying] = useState(false);

  const handlePlayFullChat = (lines) => {
    setAutoChatPlaying(true);
    let index = 0;
    const playNext = () => {
      if (index >= lines.length) {
        setAutoChatPlaying(false);
        return;
      }
      const line = lines[index];
      speak(line.zh, null, () => {
        index++;
        setTimeout(playNext, 800);
      });
    };
    playNext();
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto pb-24 px-2 sm:px-4 text-slate-100">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between gap-4 flex-wrap border-b border-red-500/30 pb-4">
        <button
          type="button"
          onClick={() => { stopSpeech(); setCurrentView("hub"); }}
          className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-slate-900/90 px-4 py-2 text-xs font-bold text-amber-300 hover:bg-red-500/20 transition-all shadow-md"
        >
          <ArrowLeft className="h-4 w-4" /> ← กลับสู่หน้ารวมบทเรียน 1
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button type="button" onClick={() => setShowPinyin(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showPinyin ? "bg-amber-500 text-black" : "text-slate-500 hover:text-white"}`}>Pinyin</button>
            <button type="button" onClick={() => setShowThai(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showThai ? "bg-red-600 text-white" : "text-slate-500 hover:text-white"}`}>ไทย</button>
            <button type="button" onClick={() => setShowEnglish(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showEnglish ? "bg-cyan-600 text-white" : "text-slate-500 hover:text-white"}`}>EN</button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <span className="px-3.5 py-1 rounded-xl bg-red-600 text-white font-black text-xs uppercase tracking-wider shadow-md">
          Section 1
        </span>
        <h1 className="text-3xl font-black text-white">📖 บทเรียน & ควิซย่อย (Interactive Lesson)</h1>
        <p className="text-xs text-slate-400">เรียนรู้พินอิน วรรณยุกต์ คำศัพท์ และฝึกบทสนทนาโต้ตอบ 6 สถานการณ์</p>
      </div>

      {/* 1. Tone Lab */}
      <section className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20"><Flame className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">1. ห้องปฏิบัติการวรรณยุกต์ (Tone Lab)</h3>
            <p className="text-xs text-slate-400">ฟังระดับเสียงวรรณยุกต์ 4 เสียง + เช็คความเข้าใจ</p>
          </div>
        </div>

        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300"><Sliders className="h-4 w-4" /> ความเร็วเสียง: {audioSpeed}x</div>
          <input type="range" min="0.5" max="1.5" step="0.1" value={audioSpeed} onChange={e => setAudioSpeed(parseFloat(e.target.value))} className="w-full sm:w-64 accent-amber-500 cursor-pointer" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { tone:"一声 (เสียง 1)", mark:"ā", pitch:"55", desc:"สูงราบสม่ำเสมอ", sample:"mā (妈 แม่)", text:"妈" },
            { tone:"二声 (เสียง 2)", mark:"á", pitch:"35", desc:"ขึ้นสูงจากกลาง", sample:"má (麻 ป่าน)", text:"麻" },
            { tone:"三声 (เสียง 3)", mark:"ǎ", pitch:"214", desc:"กดต่ำทุ้มลึก", sample:"mǎ (马 ม้า)", text:"马" },
            { tone:"四声 (เสียง 4)", mark:"à", pitch:"51", desc:"ตกจากสูงลงต่ำ", sample:"mà (骂 ด่า)", text:"骂" }
          ].map((t,i) => (
            <div key={i} className="rounded-2xl bg-slate-950/90 p-4 border border-amber-500/20 space-y-3 hover:border-amber-500/50 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400">{t.tone}</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">Pitch {t.pitch}</span>
              </div>
              <div className="text-4xl font-black text-red-400 my-2">{t.mark}</div>
              <p className="text-xs text-slate-400">{t.desc}</p>
              <div className="text-xs font-semibold text-amber-300">ตัวอย่าง: {t.sample}</div>
              <button type="button" onClick={() => speak(t.text, audioSpeed)} className="w-full py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-500/30 transition-colors">
                <Volume2 className="h-4 w-4" /> ฟังเสียง
              </button>
            </div>
          ))}
        </div>

        {/* Micro-Quiz 1 */}
        <div className="bg-amber-950/30 border border-amber-500/40 p-4 sm:p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-black text-amber-300 uppercase">Micro-Quiz 1: Quick Tone Check</span>
          </div>
          <p className="text-sm font-bold text-white">คำว่า "mǎ (马)" ในภาษาจีนคือวรรณยุกต์เสียงใด?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["เสียง 1 (ā)", "เสียง 2 (á)", "เสียง 3 (ǎ)", "เสียง 4 (à)"].map((opt, idx) => {
              const isCorrect = idx === 2;
              const isSelected = quiz1Ans === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => { setQuiz1Ans(idx); isCorrect ? playSuccessSound() : playErrorSound(); }}
                  className={`py-2 rounded-xl font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-500/30 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/30 border-red-500 text-red-300 font-black") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-amber-500/40"}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Vocabulary Deck */}
      <section className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><BookOpen className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">2. คลังคำศัพท์ 20 คำ (Vocabulary Deck)</h3>
            <p className="text-xs text-slate-400">คำศัพท์พื้นฐาน 20 คำ พร้อมรูปภาพและควิซย่อย</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {MAIN_20_VOCAB.map(item => (
            <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-950/80 hover:border-emerald-500/40 transition-all p-3 flex flex-col items-center gap-1.5">
              <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 flex items-center justify-center relative">
                <span className="text-4xl">{item.emoji}</span>
                <button type="button" onClick={() => speak(item.word)} className="absolute top-1 right-1 p-1 rounded-lg bg-slate-950/80 text-amber-300 hover:bg-emerald-600 hover:text-white transition-colors border border-emerald-500/30" title="ฟังเสียง">
                  <Volume2 className="h-3 w-3" />
                </button>
              </div>
              <div className="text-lg font-black text-red-400">{item.word}</div>
              {showPinyin && <div className="text-[11px] font-bold text-amber-300">{item.pinyin}</div>}
              {showThai && <div className="text-[10px] text-slate-300">{item.th}</div>}
            </div>
          ))}
        </div>

        {/* Micro-Quiz 2 */}
        <div className="bg-emerald-950/30 border border-emerald-500/40 p-4 sm:p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-black text-emerald-300 uppercase">Micro-Quiz 2: Interleaved Vocab Check</span>
          </div>
          <p className="text-sm font-bold text-white">คำศัพท์ "学生 (xuéshēng)" แปลว่าอะไร?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["คุณครู", "นักเรียน", "เพื่อน", "แก้วน้ำ"].map((opt, idx) => {
              const isCorrect = idx === 1;
              const isSelected = quiz2Ans[1] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => { setQuiz2Ans(p => ({...p, 1: idx})); isCorrect ? playSuccessSound() : playErrorSound(); }}
                  className={`py-2 rounded-xl font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-500/30 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/30 border-red-500 text-red-300 font-black") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-emerald-500/40"}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Culture & Grammar */}
      <section className="rounded-3xl border border-cyan-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"><BookOpen className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">3. เกร็ดไวยากรณ์ & วัฒนธรรม (Culture & Grammar)</h3>
            <p className="text-xs text-slate-400">การใช้นัยมารยาท 你好 vs 您好 และคำขอบคุณ</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="text-amber-400 font-black text-base">1. 你好 (nǐ hǎo)</div>
            <p className="text-xs text-slate-300">ใช้ทักทายคนทั่วไป เพื่อน หรือคนรุ่นเดียวกัน</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="text-cyan-400 font-black text-base">2. 您好 (nín hǎo)</div>
            <p className="text-xs text-slate-300">ใช้ทักทายผู้ใหญ่ ครูบาอาจารย์ หรือแสดงความเคารพอย่างสูง</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="text-emerald-400 font-black text-base">3. 谢谢 / 不客气</div>
            <p className="text-xs text-slate-300">เมื่อมีคนกล่าว 谢谢 (ขอบคุณ) ควรตอบด้วย 不客气 (ยินดี/ไม่ต้องเกรงใจ)</p>
          </div>
        </div>

        {/* Micro-Quiz 3 */}
        <div className="bg-cyan-950/30 border border-cyan-500/40 p-4 sm:p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-xs font-black text-cyan-300 uppercase">Micro-Quiz 3: Quick Context Check</span>
          </div>
          <p className="text-sm font-bold text-white">หากต้องการทักทาย "คุณครู" ควรใช้คำใดเพื่อความสุภาพถูกต้องที่สุด?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {["你好！ (Nǐ hǎo!)", "您好！ (Nín hǎo!)", "再见！ (Zàijiàn!)"].map((opt, idx) => {
              const isCorrect = idx === 1;
              const isSelected = quiz3Ans === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => { setQuiz3Ans(idx); isCorrect ? playSuccessSound() : playErrorSound(); }}
                  className={`py-2 rounded-xl font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-500/30 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/30 border-red-500 text-red-300 font-black") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-cyan-500/40"}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Full Extended AI Chat Window (6 Multi-turn Scenarios - Group 3 Chat Style) */}
      <section className="rounded-3xl border border-red-500/40 bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20">
              <MessageSquare className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">4. ห้องสนทนาโต้ตอบ 6 สถานการณ์ (Extended AI Chat Window)</h3>
              <p className="text-xs text-slate-400">ฟีลลิ่งห้องแชทบทสนทนาจริง 8 Turns โต้ตอบต่อเนื่องระหว่าง AI เสี่ยวอวี่ กับ ผู้เรียน</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handlePlayFullChat(activeScenario.lines)}
            disabled={autoChatPlaying}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white font-black text-xs shadow-md hover:brightness-110 flex items-center gap-2 disabled:opacity-50"
          >
            <Volume2 className="h-4 w-4" /> {autoChatPlaying ? "กำลังอ่านแชทอัตโนมัติ..." : "▶️ เล่นบทสนทนาอัตโนมัติ"}
          </button>
        </div>

        {/* 6 Scenario Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {DIALOGUE_SCENARIOS.map(s => {
            const isActive = activeScenarioId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => { stopSpeech(); setActiveScenarioId(s.id); }}
                className={`py-2.5 px-3 rounded-2xl font-bold text-xs border text-center transition-all ${isActive ? "bg-red-600 text-white border-red-400 shadow-md ring-2 ring-red-500/40" : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-red-500/30"}`}
              >
                <div className="truncate font-black">{s.title}</div>
                <div className="text-[9px] opacity-80 mt-0.5 truncate">{s.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Chat Thread Container (Left/Right Bubbles) */}
        <div className="rounded-2xl bg-slate-950 p-4 sm:p-6 border border-slate-800 space-y-4 max-h-[500px] overflow-y-auto">
          <div className="text-center text-xs font-bold text-amber-400 border-b border-slate-900 pb-2">
            💬 {activeScenario.title} — ({activeScenario.desc})
          </div>

          {activeScenario.lines.map((line, idx) => {
            const isAI = line.speaker === "A";
            return (
              <div key={idx} className={`flex items-start gap-3 ${isAI ? "justify-start" : "justify-end flex-row-reverse"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shrink-0 ${isAI ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : "bg-red-500/20 text-red-300 border border-red-500/40"}`}>
                  {isAI ? "🤖" : "👤"}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-3.5 border space-y-1 ${isAI ? "bg-slate-900 border-slate-800 rounded-tl-none" : "bg-red-950/40 border-red-500/30 rounded-tr-none text-right"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-black text-white">{line.zh}</span>
                    <button type="button" onClick={() => speak(line.zh)} className="p-1 rounded-lg bg-red-600/20 text-red-300 hover:bg-red-600 hover:text-white transition-colors">
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {showPinyin && <div className="text-[11px] font-bold text-amber-300">{line.pinyin}</div>}
                  {showThai && <div className="text-[10px] text-slate-300">{line.th}</div>}
                  {showEnglish && <div className="text-[10px] text-cyan-300">{line.en}</div>}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
