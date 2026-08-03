import React, { useState } from "react";
import { useL01 } from "./L01Context.jsx";
import { BookOpen, ArrowLeft, Volume2, Sparkles, Flame, MessageSquare, CheckCircle2 } from "../../../../ui/icon/index.jsx";
import { ESSENTIAL_20_PHRASES, MAIN_20_VOCAB, DIALOGUE_SCENARIOS } from "../data/l01Data.js";

function Sliders({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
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

  // Daily Phrases Category
  const [phraseCategory, setPhraseCategory] = useState("all");
  const [dailyQuizAns, setDailyQuizAns] = useState(null);

  // Vocab 20 Quiz Answers
  const [vQuizAns, setVQuizAns] = useState({});

  // WeChat / Group 3 Style Chat Modal State
  const [selectedChatScenario, setSelectedChatScenario] = useState(null);
  const [chatQuizAns, setChatQuizAns] = useState({});
  const [autoChatPlaying, setAutoChatPlaying] = useState(false);

  const filteredPhrases = ESSENTIAL_20_PHRASES.filter(p => phraseCategory === "all" || p.category === phraseCategory);

  const handlePlayFullChat = (lines) => {
    setAutoChatPlaying(true);
    let index = 0;
    const playNext = () => {
      if (index >= lines.length) {
        setAutoChatPlaying(false);
        return;
      }
      const line = lines[index];
      // ใช้ speakRole แยก 2 เสียงผู้หญิง (A: เสี่ยวอวี่ Pitch 1.25, B: เพื่อนหญิง Pitch 0.92)
      speakRole(line.zh, line.speaker, null, () => {
        index++;
        setTimeout(playNext, 850);
      });
    };
    playNext();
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
        <p className="text-xs text-stone-600 dark:text-slate-400">เรียนรู้ประโยคติดปาก, พินอิน, วรรณยุกต์, คลังศัพท์ 20 คำ และ 6 บทสนทนาป็อปอัป</p>
      </div>

      {/* PART 1: 20 Everyday Phrases */}
      <section className="rounded-3xl border-2 border-stone-300 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-stone-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-50 text-red-800 border border-red-200"><BookOpen className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-stone-900 font-serif">1. 20 ประโยคสนทนาติดปากประจำวัน (Daily Phrases)</h3>
              <p className="text-xs text-stone-500">ฝึกฟังและออกเสียง 20 ประโยคจีนที่ใช้บ่อยในชีวิตประจำวัน</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 bg-stone-100 p-1 rounded-xl border border-stone-300 text-xs">
            {[{id:"all",l:"🌟 ทั้งหมด"},{id:"greeting",l:"👋 ทักทาย"},{id:"courtesy",l:"🙏 มารยาท"},{id:"intro",l:"🙋‍♂️ แนะนำตัว"},{id:"daily",l:"⚡️ ติดปาก"}].map(c => (
              <button key={c.id} type="button" onClick={() => setPhraseCategory(c.id)} className={`px-2.5 py-1 rounded-lg font-bold transition-all ${phraseCategory === c.id ? "bg-red-700 text-white shadow-sm" : "text-stone-600 hover:text-stone-900"}`}>{c.l}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredPhrases.map((p) => (
            <div key={p.id} className="rounded-2xl p-4 border border-stone-300 bg-[#FAF8F5] hover:border-red-600 transition-all flex flex-col justify-between space-y-2 shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded bg-stone-200 text-stone-700">#{p.id}</span>
                  <button type="button" onClick={() => speak(p.zh)} className="p-1.5 rounded-lg bg-red-100 text-red-800 hover:bg-red-700 hover:text-white transition-colors border border-red-200 flex items-center gap-1 text-[11px] font-bold"><Volume2 className="h-3.5 w-3.5" />ฟัง</button>
                </div>
                <div className="text-2xl font-black text-red-900 font-serif pt-1">{p.zh}</div>
                {showPinyin && <div className="text-xs font-bold text-amber-800">{p.pinyin}</div>}
                {showThai && <div className="text-xs text-stone-700">{p.th}</div>}
              </div>
              <div className="text-[10px] text-stone-500 pt-2 border-t border-stone-200 italic">💡 {p.note}</div>
            </div>
          ))}
        </div>

        {/* Quiz 20 Phrases */}
        <div className="bg-red-50/80 border border-red-200 p-4 sm:p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-red-700" />
            <span className="text-xs font-black text-red-900 uppercase">ควิซย่อย: ประโยคติดปากประจำวัน</span>
          </div>
          <p className="text-sm font-bold text-stone-900">คำว่า "不客气 (bú kèqi)" แปลว่าอะไรในภาษาไทย?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["ขอโทษครับ", "ขอบคุณครับ", "ยินดีครับ / ไม่ต้องเกรงใจ", "ลาก่อนครับ"].map((opt, idx) => {
              const isCorrect = idx === 2;
              const isSelected = dailyQuizAns === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => { setDailyQuizAns(idx); isCorrect ? playSuccessSound() : playErrorSound(); }}
                  className={`py-2 rounded-xl font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-white border-stone-300 text-stone-800 hover:border-red-600"}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 2: Tone Lab */}
      <section className="rounded-3xl border-2 border-stone-300 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
          <div className="p-3 rounded-2xl bg-amber-50 text-amber-800 border border-amber-200"><Flame className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-stone-900 font-serif">2. ห้องปฏิบัติการวรรณยุกต์ (Tone Lab)</h3>
            <p className="text-xs text-stone-500">ฟังระดับเสียงวรรณยุกต์ 4 เสียง + เช็คความเข้าใจ</p>
          </div>
        </div>

        <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-300 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-900"><Sliders className="h-4 w-4" /> ความเร็วเสียง: {audioSpeed}x</div>
          <input type="range" min="0.5" max="1.5" step="0.1" value={audioSpeed} onChange={e => setAudioSpeed(parseFloat(e.target.value))} className="w-full sm:w-64 accent-amber-700 cursor-pointer" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { tone:"一声 (เสียง 1)", mark:"ā", pitch:"55", desc:"สูงราบสม่ำเสมอ", sample:"mā (妈 แม่)", text:"妈" },
            { tone:"二声 (เสียง 2)", mark:"á", pitch:"35", desc:"ขึ้นสูงจากกลาง", sample:"má (麻 ป่าน)", text:"麻" },
            { tone:"三声 (เสียง 3)", mark:"ǎ", pitch:"214", desc:"กดต่ำทุ้มลึก", sample:"mǎ (马 ม้า)", text:"马" },
            { tone:"四声 (เสียง 4)", mark:"à", pitch:"51", desc:"ตกจากสูงลงต่ำ", sample:"mà (骂 ด่า)", text:"骂" }
          ].map((t,i) => (
            <div key={i} className="rounded-2xl bg-[#FAF8F5] p-4 border border-amber-200 space-y-3 hover:border-amber-500 transition-all shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900">{t.tone}</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">Pitch {t.pitch}</span>
              </div>
              <div className="text-4xl font-black text-red-800 font-serif my-2">{t.mark}</div>
              <p className="text-xs text-stone-600">{t.desc}</p>
              <div className="text-xs font-semibold text-amber-900">ตัวอย่าง: {t.sample}</div>
              <button type="button" onClick={() => speak(t.text, audioSpeed)} className="w-full py-2 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-700 hover:text-white transition-colors">
                <Volume2 className="h-4 w-4" /> ฟังเสียง
              </button>
            </div>
          ))}
        </div>

        {/* Micro-Quiz 1 */}
        <div className="bg-amber-50/80 border border-amber-200 p-4 sm:p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-700" />
            <span className="text-xs font-black text-amber-900 uppercase">Micro-Quiz 1: Quick Tone Check</span>
          </div>
          <p className="text-sm font-bold text-stone-900">คำว่า "mǎ (马)" ในภาษาจีนคือวรรณยุกต์เสียงใด?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["เสียง 1 (ā)", "เสียง 2 (á)", "เสียง 3 (ǎ)", "เสียง 4 (à)"].map((opt, idx) => {
              const isCorrect = idx === 2;
              const isSelected = quiz1Ans === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => { setQuiz1Ans(idx); isCorrect ? playSuccessSound() : playErrorSound(); }}
                  className={`py-2 rounded-xl font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-white border-stone-300 text-stone-800 hover:border-amber-600"}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 3: Vocabulary Deck (20 คำ สไตล์กรอบตารางคัดลายมือ 田字格 Tianzige) */}
      <section className="rounded-3xl border-2 border-stone-300 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
          <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200"><BookOpen className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-stone-900 font-serif">3. คลังคำศัพท์ 20 คำ (Tian Zi Ge Writing Flashcards)</h3>
            <p className="text-xs text-stone-500">คำศัพท์ 20 คำในกรอบตารางคัดลายมือจีน (田字格) + ควิซย่อย</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {MAIN_20_VOCAB.map(item => (
            <div key={item.id} className="rounded-2xl border border-stone-300 dark:border-slate-800 bg-[#FAF8F5] dark:bg-slate-900 hover:border-emerald-600 transition-all p-3 flex flex-col items-center gap-2 shadow-sm">
              {/* Tianzige Grid Box */}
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
        <div className="bg-emerald-50/80 border border-emerald-200 p-4 sm:p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-emerald-200 pb-2">
            <Sparkles className="h-5 w-5 text-emerald-700" />
            <span className="text-sm font-black text-emerald-900 uppercase">ควิซย่อยวัดความแม่นยำคำศัพท์ 4 ข้อ</span>
          </div>

          {[
            { id: 1, q: "1. คำว่า '茶 (chá)' แปลว่าอะไร?", opts: ["กาแฟ", "ชา", "น้ำเปล่า", "นมสด"], ans: 1 },
            { id: 2, q: "2. คำว่า '学生 (xuéshēng)' แปลว่าอะไร?", opts: ["คุณครู", "นักเรียน", "ผู้ปกครอง", "เพื่อน"], ans: 1 },
            { id: 3, q: "3. คำว่า '杯子 (bēizi)' แปลว่าอะไร?", opts: ["จาน", "แก้วน้ำ", "ชาม", "ช้อน"], ans: 1 },
            { id: 4, q: "4. คำว่า '电脑 (diànnǎo)' แปลว่าอะไร?", opts: ["โทรศัพท์", "คอมพิวเตอร์", "วิทยุ", "โทรทัศน์"], ans: 1 }
          ].map((quiz) => (
            <div key={quiz.id} className="space-y-2 bg-white p-3.5 rounded-xl border border-stone-200 shadow-sm">
              <p className="text-xs sm:text-sm font-bold text-stone-900">{quiz.q}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {quiz.opts.map((opt, idx) => {
                  const isCorrect = idx === quiz.ans;
                  const isSelected = vQuizAns[quiz.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => { setVQuizAns(p => ({...p, [quiz.id]: idx})); isCorrect ? playSuccessSound() : playErrorSound(); }}
                      className={`py-1.5 px-3 rounded-lg font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-600 text-white font-black shadow" : "bg-red-700 text-white font-black shadow") : "bg-stone-50 border-stone-300 text-stone-800 hover:border-emerald-600"}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PART 4: 6 Dialogue Scenarios ( WeChat / Modern Chat UI Style ) */}
      <section className="rounded-3xl border border-emerald-500/40 bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><MessageSquare className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">4. ห้องสนทนาโต้ตอบ 6 สถานการณ์ (WeChat Style Modern Chat)</h3>
            <p className="text-xs text-slate-400">เลือกสถานการณ์เพื่อเปิดหน้าต่างป็อปอัปแชทดีไซน์สไตล์ WeChat พร้อม 2 เสียงผู้หญิงแยกกันชัดเจน</p>
          </div>
        </div>

        {/* 6 Scenario Cards to open Modern Chat Modal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {DIALOGUE_SCENARIOS.map((s) => (
            <div
              key={s.id}
              onClick={() => { stopSpeech(); setSelectedChatScenario(s); }}
              className="group rounded-2xl bg-slate-950 p-5 border border-slate-800 hover:border-emerald-500/50 hover:scale-[1.02] cursor-pointer transition-all space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-400">{s.title}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">8 Turns</span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-2">{s.desc}</p>
                <div className="text-[10px] text-emerald-300 pt-1 font-bold flex items-center gap-1">
                  <span>🟢 ฟีลแชท WeChat + 2 เสียงผู้หญิง + ควิซคั่น</span>
                </div>
              </div>
              <button type="button" className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-black text-xs flex items-center justify-center gap-2 shadow-md group-hover:brightness-110 transition-all">
                💬 เปิดห้องแชท WeChat →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* POPUP MODAL FOR CHAT DIALOGUE (WeChat Green Modern UI Style) */}
      {selectedChatScenario && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-fade-in">
          <div className="bg-[#111e18] border-2 border-emerald-500/50 rounded-3xl w-full max-w-xl max-h-[92vh] flex flex-col shadow-[0_0_50px_rgba(16,185,129,0.3)] overflow-hidden">
            {/* WeChat Header */}
            <div className="p-4 bg-[#0d1612] border-b border-emerald-900/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-emerald-400 shrink-0 shadow-md bg-emerald-950 flex items-center justify-center">
                  <img
                    src={new URL("../../doc/HSK1/lesson-01/assets/xiaoyu.png", import.meta.url).href}
                    alt="AI เสี่ยวอวี่"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                  />
                  <div className="hidden inset-0 bg-cyan-500 rounded-full items-center justify-center text-white font-black text-xs">
                    🤖
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2">
                    {selectedChatScenario.title}
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h3>
                  <p className="text-[11px] text-emerald-300 font-semibold">{selectedChatScenario.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePlayFullChat(selectedChatScenario.lines)}
                  disabled={autoChatPlaying}
                  className="px-3 py-1.5 rounded-full bg-emerald-600 text-white font-black text-xs shadow-md hover:bg-emerald-500 flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Volume2 className="h-3.5 w-3.5" /> {autoChatPlaying ? "กำลังอ่าน..." : "▶️ ออโต้ (2 เสียง)"}
                </button>
                <button
                  type="button"
                  onClick={() => { stopSpeech(); setSelectedChatScenario(null); }}
                  className="p-1.5 rounded-full bg-slate-800/80 text-slate-300 hover:text-white font-black text-xs border border-slate-700"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* WeChat Chat Body (Green WeChat Style Bubbles) */}
            <div className="p-4 overflow-y-auto flex-1 space-y-4 bg-[#0a110e]">
              <div className="text-center text-[11px] font-bold text-emerald-400/80 bg-emerald-950/40 py-1 px-3 rounded-full w-fit mx-auto border border-emerald-900/40">
                💬 WeChat Live Dialogue Session · 2 Female Voices
              </div>

              {selectedChatScenario.lines.map((line, idx) => {
                const isAI = line.speaker === "A";
                return (
                  <div key={idx} className="space-y-3">
                    <div className={`flex items-start gap-2.5 ${isAI ? "justify-start" : "justify-end flex-row-reverse"}`}>
                      {/* Avatar Image */}
                      {isAI ? (
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-emerald-400 shrink-0 shadow-md bg-emerald-950 flex items-center justify-center">
                          <img
                            src={new URL("../../doc/HSK1/lesson-01/assets/xiaoyu.png", import.meta.url).href}
                            alt="AI เสี่ยวอวี่"
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                          />
                          <div className="hidden inset-0 bg-cyan-500 rounded-full items-center justify-center text-white font-black text-xs">
                            🤖
                          </div>
                        </div>
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-emerald-700 border border-emerald-400 shrink-0 flex items-center justify-center text-sm text-white font-black shadow-md">
                          👧
                        </div>
                      )}

                      <div className={`max-w-[78%] rounded-2xl p-3 space-y-1 ${isAI ? "bg-[#182a22] text-white border border-emerald-800/60 rounded-tl-none" : "bg-[#05472a] text-white border border-emerald-600/50 rounded-tr-none text-right"}`}>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[10px] font-bold text-emerald-300/80">{line.name}</span>
                          <button type="button" onClick={() => speakRole(line.zh, line.speaker)} className="p-1 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-600 hover:text-white transition-colors">
                            <Volume2 className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="text-sm font-black text-white">{line.zh}</div>
                        {showPinyin && <div className="text-[11px] font-bold text-amber-300">{line.pinyin}</div>}
                        {showThai && <div className="text-[10px] text-slate-200">{line.th}</div>}
                      </div>
                    </div>

                    {/* Mid-Chat QTE Quiz Triggered at Turn 4 */}
                    {idx === 3 && (
                      <div className="my-3 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-emerald-500/60 p-4 rounded-2xl space-y-3 shadow-xl">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <Sparkles className="h-4 w-4 text-emerald-400" />
                            <span className="text-xs font-black text-emerald-300 uppercase tracking-wider">⚡️ ควิซทดสอบระหว่างบทสนทนา</span>
                          </div>
                          <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-500 text-black">In-Chat Quiz</span>
                        </div>
                        <p className="text-xs font-bold text-white">{selectedChatScenario.quizQuestion}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {selectedChatScenario.quizOptions.map((opt, qIdx) => {
                            const isCorrect = qIdx === selectedChatScenario.quizAnswer;
                            const isSelected = chatQuizAns[selectedChatScenario.id] === qIdx;
                            return (
                              <button
                                key={qIdx}
                                type="button"
                                onClick={() => { setChatQuizAns(p => ({...p, [selectedChatScenario.id]: qIdx})); isCorrect ? playSuccessSound() : playErrorSound(); }}
                                className={`py-2 px-3 rounded-xl font-bold text-xs border text-left transition-all ${isSelected ? (isCorrect ? "bg-emerald-500/40 border-emerald-400 text-emerald-100 font-black" : "bg-red-500/40 border-red-400 text-red-100 font-black") : "bg-slate-950 border-emerald-900/60 text-slate-300 hover:border-emerald-500/50"}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* WeChat Footer */}
            <div className="p-3 bg-[#0d1612] border-t border-emerald-900/60 flex justify-end">
              <button
                type="button"
                onClick={() => { stopSpeech(); setSelectedChatScenario(null); }}
                className="px-5 py-2 rounded-full bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 shadow-md"
              >
                ปิดห้องแชท
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
