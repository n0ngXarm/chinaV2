import React, { useState } from "react";
import { useL01 } from "./L01Context.jsx";
import { BookOpen, ArrowLeft, Volume2, Sparkles, Flame, MessageSquare, CheckCircle2, X } from "../../../../ui/icon/index.jsx";
import { ESSENTIAL_20_PHRASES, MAIN_20_VOCAB, DIALOGUE_SCENARIOS } from "../data/l01Data.js";

function Sliders({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  );
}

// Xiaoyu avatar component
function XiaoyuAvatar({ size = "md", border = "border-red-400", bg = "bg-red-950" }) {
  const sizeMap = { sm: "w-8 h-8", md: "w-12 h-12", lg: "w-16 h-16", xl: "w-20 h-20" };
  return (
    <div className={`${sizeMap[size]} rounded-full overflow-hidden border-2 ${border} ${bg} flex items-center justify-center shrink-0 shadow-lg`}>
      <img
        src={new URL("../../doc/HSK1/lesson-01/assets/xiaoyu.png", import.meta.url).href}
        alt="AI เสี่ยวอวี่"
        className="w-full h-full object-cover"
        onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
      />
      <div className="hidden w-full h-full bg-gradient-to-br from-cyan-400 to-blue-500 items-center justify-center text-white font-black text-lg">
        小语
      </div>
    </div>
  );
}

export function LearningView() {
  const {
    setCurrentView, speak, speakRole, activeSpeechText, stopSpeech,
    showPinyin, setShowPinyin, showThai, setShowThai, showEnglish, setShowEnglish,
    quiz1Ans, setQuiz1Ans, quiz2Ans, setQuiz2Ans, quiz3Ans, setQuiz3Ans,
    playSuccessSound, playErrorSound
  } = useL01();

  const [audioSpeed, setAudioSpeed] = useState(0.85);
  const [phraseCategory, setPhraseCategory] = useState("all");
  const [dailyQuizAns, setDailyQuizAns] = useState(null);
  const [vQuizAns, setVQuizAns] = useState({});

  // Dialogue state
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [chatQuizAns, setChatQuizAns] = useState({});
  const [autoChatPlaying, setAutoChatPlaying] = useState(false);
  const [playingIdx, setPlayingIdx] = useState(-1);

  const filteredPhrases = ESSENTIAL_20_PHRASES.filter(p => phraseCategory === "all" || p.category === phraseCategory);

  const handlePlayFullChat = (lines) => {
    setAutoChatPlaying(true);
    let index = 0;
    const playNext = () => {
      if (index >= lines.length) { setAutoChatPlaying(false); setPlayingIdx(-1); return; }
      // Skip quiz line slot (idx 3 is quiz, which is between lines)
      const line = lines[index];
      setPlayingIdx(index);
      speakRole(line.zh, line.speaker, null, () => {
        index++;
        setTimeout(playNext, 700);
      });
    };
    playNext();
  };

  const handleCloseScenario = () => {
    stopSpeech();
    setAutoChatPlaying(false);
    setPlayingIdx(-1);
    setSelectedScenario(null);
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto pb-24 px-2 sm:px-4 text-slate-800 dark:text-slate-100 bg-[#FAF7F2] dark:bg-slate-950 min-h-screen p-4 sm:p-6 rounded-3xl border border-stone-300 dark:border-slate-800 shadow-xl relative">

      {/* Top Header Navigation */}
      <div className="flex items-center justify-between gap-4 flex-wrap border-b border-stone-300 dark:border-slate-800 pb-4">
        <button
          type="button"
          onClick={() => { stopSpeech(); setCurrentView("hub"); }}
          className="inline-flex items-center gap-2 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-bold text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" /> ← กลับสู่สารบัญหลัก HSK 1
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-xl border border-stone-300 dark:border-slate-800 text-xs shadow-sm">
            <button type="button" onClick={() => setShowPinyin(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showPinyin ? "bg-red-700 dark:bg-red-600 text-white" : "text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white"}`}>Pinyin</button>
            <button type="button" onClick={() => setShowThai(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showThai ? "bg-amber-700 dark:bg-amber-600 text-white" : "text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white"}`}>ไทย</button>
            <button type="button" onClick={() => setShowEnglish(v => !v)} className={`px-2.5 py-1 rounded-lg font-bold ${showEnglish ? "bg-cyan-700 dark:bg-cyan-600 text-white" : "text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white"}`}>EN</button>
          </div>
        </div>
      </div>

      <div className="space-y-2 border-l-4 border-red-700 dark:border-red-500 pl-4">
        <span className="px-3 py-1 rounded bg-red-100 dark:bg-red-950/60 text-red-900 dark:text-red-300 font-black text-xs uppercase tracking-wider border border-red-200 dark:border-red-800">
          PAGE 01 · ตำราเรียน
        </span>
        <h1 className="text-3xl font-black text-stone-900 dark:text-white font-serif">📖 บทเรียน & ควิซย่อย (Interactive Lesson)</h1>
        <p className="text-xs text-stone-600 dark:text-slate-400">เรียนรู้ประโยคติดปาก, พินอิน, วรรณยุกต์, คลังศัพท์ 20 คำ และ 6 บทสนทนาแบบ Classroom Story</p>
      </div>

      {/* PART 1: 20 Everyday Phrases */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-800"><BookOpen className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">1. 20 ประโยคสนทนาติดปากประจำวัน</h3>
              <p className="text-xs text-stone-500 dark:text-slate-400">ฝึกฟังและออกเสียง 20 ประโยคจีนที่ใช้บ่อยในชีวิตประจำวัน</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 bg-stone-100 dark:bg-slate-800 p-1 rounded-xl border border-stone-300 dark:border-slate-700 text-xs">
            {[{id:"all",l:"🌟 ทั้งหมด"},{id:"greeting",l:"👋 ทักทาย"},{id:"courtesy",l:"🙏 มารยาท"},{id:"intro",l:"🙋 แนะนำตัว"},{id:"daily",l:"⚡️ ติดปาก"}].map(c => (
              <button key={c.id} type="button" onClick={() => setPhraseCategory(c.id)} className={`px-2.5 py-1 rounded-lg font-bold transition-all ${phraseCategory === c.id ? "bg-red-700 text-white shadow-sm" : "text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white"}`}>{c.l}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredPhrases.map((p) => (
            <div key={p.id} className="rounded-2xl p-4 border border-stone-300 dark:border-slate-700 bg-[#FAF8F5] dark:bg-slate-950 hover:border-red-600 transition-all flex flex-col justify-between space-y-2 shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded bg-stone-200 dark:bg-slate-800 text-stone-700 dark:text-slate-300">#{p.id}</span>
                  <button type="button" onClick={() => speak(p.zh)} className="p-1.5 rounded-lg bg-red-100 dark:bg-red-950/60 text-red-800 dark:text-red-300 hover:bg-red-700 hover:text-white transition-colors border border-red-200 dark:border-red-800 flex items-center gap-1 text-[11px] font-bold"><Volume2 className="h-3.5 w-3.5" />ฟัง</button>
                </div>
                <div className="text-2xl font-black text-red-900 dark:text-red-300 font-serif pt-1">{p.zh}</div>
                {showPinyin && <div className="text-xs font-bold text-amber-800 dark:text-amber-300">{p.pinyin}</div>}
                {showThai && <div className="text-xs text-stone-700 dark:text-slate-300">{p.th}</div>}
              </div>
              <div className="text-[10px] text-stone-500 dark:text-slate-400 pt-2 border-t border-stone-200 dark:border-slate-800 italic">💡 {p.note}</div>
            </div>
          ))}
        </div>

        {/* Quiz */}
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 p-4 sm:p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-red-700 dark:text-red-400" />
            <span className="text-xs font-black text-red-900 dark:text-red-300 uppercase">ควิซย่อย: ประโยคติดปากประจำวัน</span>
          </div>
          <p className="text-sm font-bold text-stone-900 dark:text-white">คำว่า "不客气 (bú kèqi)" แปลว่าอะไรในภาษาไทย?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["ขอโทษครับ", "ขอบคุณครับ", "ยินดีครับ / ไม่ต้องเกรงใจ", "ลาก่อนครับ"].map((opt, idx) => {
              const isCorrect = idx === 2;
              const isSelected = dailyQuizAns === idx;
              return (
                <button key={idx} type="button" onClick={() => { setDailyQuizAns(idx); isCorrect ? playSuccessSound() : playErrorSound(); }}
                  className={`py-2 rounded-xl font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-white dark:bg-slate-900 border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-red-600"}`}>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 2: Tone Lab */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800"><Flame className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">2. ห้องปฏิบัติการวรรณยุกต์ (Tone Lab)</h3>
            <p className="text-xs text-stone-500 dark:text-slate-400">ฟังระดับเสียงวรรณยุกต์ 4 เสียง + เช็คความเข้าใจ — ปุ่มฟังเสียงส่งตัวอักษรจีนจริงๆ เพื่อให้เสียงต่างกันชัดเจน</p>
          </div>
        </div>

        <div className="bg-[#FAF8F5] dark:bg-slate-950 p-4 rounded-2xl border border-stone-300 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300"><Sliders className="h-4 w-4" /> ความเร็วเสียง: {audioSpeed}x</div>
          <input type="range" min="0.5" max="1.5" step="0.1" value={audioSpeed} onChange={e => setAudioSpeed(parseFloat(e.target.value))} className="w-full sm:w-64 accent-amber-700 cursor-pointer" />
        </div>

        {/* Tone cards — 4 เสียงอ้างอิง */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { tone:"一声 (เสียง 1)", mark:"— ā", pitch:"55", desc:"สูงราบ ระดับ 5 ตลอด", sample:"mā (妈 แม่)", text:"妈", color:"blue" },
            { tone:"二声 (เสียง 2)", mark:"/ á", pitch:"35", desc:"ขึ้นสูงจากกลาง (3→5)", sample:"má (麻 ป่าน)", text:"麻", color:"green" },
            { tone:"三声 (เสียง 3)", mark:"∨ ǎ", pitch:"214", desc:"กดลง-ทุ้ม-ขึ้นเล็กน้อย", sample:"mǎ (马 ม้า)", text:"马", color:"amber" },
            { tone:"四声 (เสียง 4)", mark:"\\ à", pitch:"51", desc:"ตกฮวบจากสูงสุด (5→1)", sample:"mà (骂 ด่า)", text:"骂", color:"red" }
          ].map((t,i) => (
            <div key={i} className={`rounded-2xl bg-[#FAF8F5] dark:bg-slate-950 p-4 border border-amber-200 dark:border-amber-800/50 space-y-3 hover:border-amber-500 dark:hover:border-amber-400 transition-all shadow-sm`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900 dark:text-amber-300">{t.tone}</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Pitch {t.pitch}</span>
              </div>
              <div className="text-4xl font-black text-red-800 dark:text-red-300 font-serif my-2">{t.mark}</div>
              <p className="text-xs text-stone-600 dark:text-slate-400">{t.desc}</p>
              <div className="text-xs font-semibold text-amber-900 dark:text-amber-400">ตัวอย่าง: {t.sample}</div>
              <button type="button" onClick={() => speak(t.text, audioSpeed)} className="w-full py-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-700 hover:text-white dark:hover:bg-amber-600 transition-colors">
                <Volume2 className="h-4 w-4" /> ฟังเสียง
              </button>
            </div>
          ))}
        </div>

        {/* Micro-Quiz 1 */}
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 p-4 sm:p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" />
            <span className="text-xs font-black text-amber-900 dark:text-amber-300 uppercase">Micro-Quiz: Quick Tone Check</span>
          </div>
          <p className="text-sm font-bold text-stone-900 dark:text-white">คำว่า "mǎ (马)" ในภาษาจีนคือวรรณยุกต์เสียงใด?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["เสียง 1 (ā)", "เสียง 2 (á)", "เสียง 3 (ǎ)", "เสียง 4 (à)"].map((opt, idx) => {
              const isCorrect = idx === 2;
              const isSelected = quiz1Ans === idx;
              return (
                <button key={idx} type="button" onClick={() => { setQuiz1Ans(idx); isCorrect ? playSuccessSound() : playErrorSound(); }}
                  className={`py-2 rounded-xl font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-white dark:bg-slate-900 border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-amber-600"}`}>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 3: Vocabulary Deck */}
      <section className="rounded-3xl border-2 border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"><BookOpen className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">3. คลังคำศัพท์ 20 คำ (Tian Zi Ge Cards)</h3>
            <p className="text-xs text-stone-500 dark:text-slate-400">คำศัพท์ 20 คำในกรอบตารางคัดลายมือจีน (田字格) + ควิซย่อย</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {MAIN_20_VOCAB.map(item => (
            <div key={item.id} className="rounded-2xl border border-stone-300 dark:border-slate-800 bg-[#FAF8F5] dark:bg-slate-900 hover:border-emerald-600 transition-all p-3 flex flex-col items-center gap-2 shadow-sm">
              <div className="w-full aspect-square rounded-xl bg-white dark:bg-slate-950 border-2 border-dashed border-red-300 dark:border-red-500/40 flex flex-col items-center justify-center relative p-1.5 shadow-inner">
                <span className="text-3xl font-serif font-black text-red-900 dark:text-red-400">{item.word}</span>
                <div className="mt-1 p-1 rounded-xl bg-amber-50 dark:bg-slate-900 border border-amber-200 dark:border-slate-800 flex items-center justify-center">
                  <span className="text-3xl sm:text-4xl">{item.emoji}</span>
                </div>
                <button type="button" onClick={() => speak(item.word)} className="absolute top-1 right-1 p-1 rounded-md bg-stone-100 dark:bg-slate-900 text-stone-700 dark:text-amber-300 hover:bg-emerald-700 hover:text-white transition-colors border border-stone-300 dark:border-slate-800" title="ฟังเสียง">
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
              {showPinyin && <div className="text-xs font-bold text-amber-900 dark:text-amber-300">{item.pinyin}</div>}
              {showThai && <div className="text-[11px] text-stone-700 dark:text-slate-300 font-semibold">{item.th}</div>}
            </div>
          ))}
        </div>

        {/* 4 Vocab Micro-Quizzes */}
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-4 sm:p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-emerald-200 dark:border-emerald-800 pb-2">
            <Sparkles className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            <span className="text-sm font-black text-emerald-900 dark:text-emerald-300 uppercase">ควิซย่อยวัดความแม่นยำคำศัพท์ 4 ข้อ</span>
          </div>

          {[
            { id: 1, q: "1. คำว่า '茶 (chá)' แปลว่าอะไร?", opts: ["กาแฟ", "ชา", "น้ำเปล่า", "นมสด"], ans: 1 },
            { id: 2, q: "2. คำว่า '学生 (xuéshēng)' แปลว่าอะไร?", opts: ["คุณครู", "นักเรียน", "ผู้ปกครอง", "เพื่อน"], ans: 1 },
            { id: 3, q: "3. คำว่า '杯子 (bēizi)' แปลว่าอะไร?", opts: ["จาน", "แก้วน้ำ", "ชาม", "ช้อน"], ans: 1 },
            { id: 4, q: "4. คำว่า '电脑 (diànnǎo)' แปลว่าอะไร?", opts: ["โทรศัพท์", "คอมพิวเตอร์", "วิทยุ", "โทรทัศน์"], ans: 1 }
          ].map((quiz) => (
            <div key={quiz.id} className="space-y-2 bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-stone-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white">{quiz.q}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {quiz.opts.map((opt, idx) => {
                  const isCorrect = idx === quiz.ans;
                  const isSelected = vQuizAns[quiz.id] === idx;
                  return (
                    <button key={idx} type="button" onClick={() => { setVQuizAns(p => ({...p, [quiz.id]: idx})); isCorrect ? playSuccessSound() : playErrorSound(); }}
                      className={`py-1.5 px-3 rounded-lg font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-stone-50 dark:bg-slate-950 border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-emerald-600"}`}>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          PART 4: 6 DIALOGUE SCENARIOS — CLASSROOM STORY STYLE (REBUILT)
          ───────────────────────────────────────────────────────────────── */}
      <section className="rounded-3xl border-2 border-red-200 dark:border-red-900/50 bg-gradient-to-br from-amber-50 via-white to-red-50 dark:from-slate-900 dark:via-slate-900 dark:to-red-950/30 p-6 sm:p-8 space-y-6 shadow-md">
        {/* Section header */}
        <div className="flex items-center gap-3 border-b-2 border-dashed border-red-200 dark:border-red-900/50 pb-4">
          <div className="p-3 rounded-2xl bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800">
            <MessageSquare className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">
              4. ห้องสนทนาโต้ตอบ 6 สถานการณ์ 🎭
            </h3>
            <p className="text-xs text-stone-500 dark:text-slate-400">
              เลือกสถานการณ์ → เรียนรู้บทสนทนา → ตอบคำถามระหว่างสนทนา (Classroom Story Style)
            </p>
          </div>
        </div>

        {/* Characters Introduction */}
        <div className="flex items-center gap-4 bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
          <XiaoyuAvatar size="lg" border="border-cyan-400" bg="bg-cyan-950" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-black text-cyan-700 dark:text-cyan-300 uppercase tracking-wider">AI เสี่ยวอวี่ (小语)</div>
            <div className="text-[11px] text-stone-600 dark:text-slate-400">ครูสอนภาษาจีน AI เสียงหญิงสูง · เสียงพิเศษ Voice A</div>
          </div>
          <div className="text-stone-400 dark:text-slate-600 font-black text-xl">VS</div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 border-2 border-rose-300 flex items-center justify-center text-2xl shrink-0 shadow-lg">
            👩‍🎓
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-black text-rose-700 dark:text-rose-300 uppercase tracking-wider">ผู้เรียน</div>
            <div className="text-[11px] text-stone-600 dark:text-slate-400">เพื่อนผู้เรียน เสียงหญิงต่ำ · เสียงพิเศษ Voice B</div>
          </div>
        </div>

        {/* 6 Scenario Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {DIALOGUE_SCENARIOS.map((s) => {
            const emojis = ["👋","👥","🍵","🙏","😅","🤝"];
            const colors = [
              "from-red-500/20 to-red-600/10 border-red-300 dark:border-red-800 hover:border-red-500",
              "from-blue-500/20 to-blue-600/10 border-blue-300 dark:border-blue-800 hover:border-blue-500",
              "from-amber-500/20 to-amber-600/10 border-amber-300 dark:border-amber-800 hover:border-amber-500",
              "from-emerald-500/20 to-emerald-600/10 border-emerald-300 dark:border-emerald-800 hover:border-emerald-500",
              "from-purple-500/20 to-purple-600/10 border-purple-300 dark:border-purple-800 hover:border-purple-500",
              "from-rose-500/20 to-rose-600/10 border-rose-300 dark:border-rose-800 hover:border-rose-500"
            ];
            const btns = [
              "from-red-600 to-amber-600",
              "from-blue-600 to-cyan-600",
              "from-amber-600 to-yellow-600",
              "from-emerald-600 to-teal-600",
              "from-purple-600 to-violet-600",
              "from-rose-600 to-pink-600"
            ];
            return (
              <div
                key={s.id}
                onClick={() => { stopSpeech(); setSelectedScenario(s); }}
                className={`group cursor-pointer rounded-2xl bg-gradient-to-br ${colors[s.id - 1]} border p-4 space-y-3 flex flex-col justify-between hover:scale-[1.02] hover:shadow-lg transition-all`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{emojis[s.id - 1]}</span>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white/60 dark:bg-slate-900/60 text-stone-700 dark:text-slate-300 border border-stone-300 dark:border-slate-700">
                      {s.lines.length} ประโยค + ควิซ
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-stone-900 dark:text-white leading-snug">{s.title}</h4>
                  <p className="text-[11px] text-stone-600 dark:text-slate-400 line-clamp-2">{s.desc}</p>
                </div>
                <button type="button" className={`w-full py-2.5 rounded-xl bg-gradient-to-r ${btns[s.id - 1]} text-white font-black text-xs flex items-center justify-center gap-2 shadow-md group-hover:brightness-110 transition-all`}>
                  🎭 เปิดบทสนทนา →
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CLASSROOM STORY MODAL (REBUILT — NOT WECHAT ANYMORE)
          ───────────────────────────────────────────────────────────── */}
      {selectedScenario && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
          <div className="bg-[#FBF8F2] dark:bg-slate-900 border-2 border-red-200 dark:border-red-800/50 rounded-3xl w-full max-w-2xl max-h-[93vh] flex flex-col shadow-[0_8px_60px_rgba(180,60,40,0.25)] overflow-hidden">

            {/* Modal Header — Classroom Banner */}
            <div className="bg-gradient-to-r from-red-800 via-red-700 to-amber-800 p-4 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <XiaoyuAvatar size="md" border="border-amber-300" bg="bg-red-950" />
                <div>
                  <div className="text-xs font-black text-amber-200 uppercase tracking-wider">🎭 บทสนทนาสถานการณ์</div>
                  <h3 className="text-base font-black text-white leading-tight">{selectedScenario.title}</h3>
                  <p className="text-[10px] text-amber-300">{selectedScenario.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handlePlayFullChat(selectedScenario.lines)}
                  disabled={autoChatPlaying}
                  className="px-3 py-1.5 rounded-full bg-white/20 text-white font-black text-xs border border-white/30 hover:bg-white/30 flex items-center gap-1.5 disabled:opacity-50 transition-all"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {autoChatPlaying ? "กำลังเล่น..." : "▶ ออโต้ 2 เสียง"}
                </button>
                <button type="button" onClick={handleCloseScenario} className="p-2 rounded-full bg-white/10 text-white/80 hover:bg-white/25 transition-colors border border-white/20">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Legend bar */}
            <div className="bg-amber-50 dark:bg-slate-800 border-b border-amber-200 dark:border-slate-700 px-4 py-2 flex items-center gap-4 text-[11px] shrink-0">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-cyan-500 border border-cyan-300" />
                <span className="font-bold text-stone-700 dark:text-slate-300">AI เสี่ยวอวี่ (Voice A — สูง)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500 border border-rose-300" />
                <span className="font-bold text-stone-700 dark:text-slate-300">ผู้เรียน (Voice B — ต่ำ)</span>
              </div>
              <div className="ml-auto text-stone-500 dark:text-slate-500">{selectedScenario.lines.length} บรรทัด</div>
            </div>

            {/* Scrollable Dialogue Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-[#FBF8F2] dark:bg-slate-900">

              {selectedScenario.lines.map((line, idx) => {
                const isAI = line.speaker === "A";
                const isPlaying = playingIdx === idx;
                return (
                  <div key={idx} className="space-y-2">

                    {/* Dialogue Turn */}
                    <div className={`flex items-end gap-2.5 ${isAI ? "justify-start" : "justify-end flex-row-reverse"}`}>
                      {/* Avatar */}
                      {isAI ? (
                        <XiaoyuAvatar size="sm" border="border-cyan-400" bg="bg-cyan-950" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 border-2 border-rose-300 flex items-center justify-center text-base shrink-0 shadow-md">
                          👩‍🎓
                        </div>
                      )}

                      {/* Bubble */}
                      <div className={`max-w-[74%] group relative ${isAI
                        ? "bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-2xl rounded-bl-md shadow-sm"
                        : "bg-gradient-to-br from-rose-100 to-pink-50 dark:from-rose-900/40 dark:to-pink-900/30 border border-rose-200 dark:border-rose-800/50 rounded-2xl rounded-br-md shadow-sm"
                      } p-3 space-y-1.5 ${isPlaying ? "ring-2 ring-amber-400 ring-offset-1" : ""}`}>

                        {/* Speaker name + audio */}
                        <div className={`flex items-center justify-between gap-2 ${isAI ? "" : "flex-row-reverse"}`}>
                          <span className={`text-[10px] font-black uppercase tracking-wider ${isAI ? "text-cyan-600 dark:text-cyan-400" : "text-rose-600 dark:text-rose-400"}`}>
                            {line.name}
                          </span>
                          <button type="button" onClick={() => speakRole(line.zh, line.speaker)} className={`p-1 rounded-lg transition-colors ${isAI ? "bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-600 hover:text-white" : "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white"}`}>
                            <Volume2 className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Main Chinese text */}
                        <div className={`text-base font-black font-serif ${isAI ? "text-stone-900 dark:text-white" : "text-rose-900 dark:text-rose-100"}`}>
                          {line.zh}
                        </div>

                        {/* Pinyin & Thai */}
                        {showPinyin && <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300">{line.pinyin}</div>}
                        {showThai && <div className="text-[11px] text-stone-600 dark:text-slate-300">{line.th}</div>}
                        {showEnglish && <div className="text-[10px] text-stone-500 dark:text-slate-400 italic">{line.en}</div>}

                        {/* Playing indicator */}
                        {isPlaying && (
                          <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{animationDelay:"0ms"}} />
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{animationDelay:"150ms"}} />
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{animationDelay:"300ms"}} />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* In-dialogue Quiz — appears after line index 3 (4th turn) */}
                    {idx === 3 && (
                      <div className="mx-auto max-w-xl mt-1 bg-gradient-to-r from-amber-100 via-red-50 to-amber-100 dark:from-amber-950/40 dark:via-red-950/40 dark:to-amber-950/40 border-2 border-amber-400 dark:border-amber-700 rounded-2xl p-4 shadow-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="text-base">❓</span>
                            <span className="text-xs font-black text-amber-900 dark:text-amber-300 uppercase tracking-wider">ควิซระหว่างบทสนทนา</span>
                          </div>
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500 text-white shadow">In-Chat Quiz!</span>
                        </div>
                        <p className="text-sm font-bold text-stone-900 dark:text-white">{selectedScenario.quizQuestion}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {selectedScenario.quizOptions.map((opt, qIdx) => {
                            const isCorrect = qIdx === selectedScenario.quizAnswer;
                            const isSelected = chatQuizAns[selectedScenario.id] === qIdx;
                            return (
                              <button key={qIdx} type="button"
                                onClick={() => { setChatQuizAns(p => ({...p, [selectedScenario.id]: qIdx})); isCorrect ? playSuccessSound() : playErrorSound(); }}
                                className={`py-2 px-3 rounded-xl font-bold text-xs border text-left transition-all flex items-center gap-2 ${isSelected
                                  ? (isCorrect ? "bg-emerald-100 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-black" : "bg-red-100 dark:bg-red-950/60 border-red-500 text-red-900 dark:text-red-200 font-black")
                                  : "bg-white dark:bg-slate-800 border-stone-300 dark:border-slate-600 text-stone-700 dark:text-slate-200 hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                                }`}>
                                {isSelected && isCorrect && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />}
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {chatQuizAns[selectedScenario.id] !== undefined && (
                          <p className={`text-xs font-bold ${chatQuizAns[selectedScenario.id] === selectedScenario.quizAnswer ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}`}>
                            {chatQuizAns[selectedScenario.id] === selectedScenario.quizAnswer
                              ? "✅ ถูกต้อง! เก่งมาก สนทนาต่อเลยนะ →"
                              : `❌ ผิดแล้ว คำตอบที่ถูกคือ: "${selectedScenario.quizOptions[selectedScenario.quizAnswer]}"`}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* End card */}
              <div className="flex flex-col items-center gap-2 py-4 border-t-2 border-dashed border-red-200 dark:border-red-900/50 mt-4">
                <span className="text-2xl">🎉</span>
                <p className="text-sm font-black text-stone-700 dark:text-white">จบบทสนทนาแล้ว! ลองกดฟังอีกครั้งด้วยเสียงออโต้ได้เลย</p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-amber-50 dark:bg-slate-800 border-t border-amber-200 dark:border-slate-700 p-3 flex items-center justify-between gap-2 shrink-0">
              <button type="button" onClick={() => handlePlayFullChat(selectedScenario.lines)} disabled={autoChatPlaying}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-700 to-amber-700 text-white font-bold text-xs flex items-center gap-1.5 shadow hover:brightness-110 disabled:opacity-50 transition-all">
                <Volume2 className="h-3.5 w-3.5" /> {autoChatPlaying ? "กำลังเล่น..." : "▶ เล่นทั้งหมด (2 เสียง)"}
              </button>
              <button type="button" onClick={handleCloseScenario}
                className="px-5 py-2 rounded-xl bg-stone-200 dark:bg-slate-700 text-stone-800 dark:text-slate-200 font-bold text-xs hover:bg-stone-300 dark:hover:bg-slate-600 transition-colors shadow-sm">
                ปิดบทสนทนา
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
