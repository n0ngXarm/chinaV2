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
    setCurrentView, speak, activeSpeechText, stopSpeech,
    showPinyin, setShowPinyin, showThai, setShowThai, showEnglish, setShowEnglish,
    quiz1Ans, setQuiz1Ans, quiz2Ans, setQuiz2Ans, quiz3Ans, setQuiz3Ans,
    playSuccessSound, playErrorSound
  } = useL01();

  const [audioSpeed, setAudioSpeed] = useState(0.85);

  // Daily Phrases Category
  const [phraseCategory, setPhraseCategory] = useState("all");
  const [dailyQuizAns, setDailyQuizAns] = useState(null);

  // Vocab 20 Quiz Answers (4 questions)
  const [vQuizAns, setVQuizAns] = useState({});

  // Chat Modal State (Group 3 Style Popup Modal)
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
      speak(line.zh, null, () => {
        index++;
        setTimeout(playNext, 850);
      });
    };
    playNext();
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto pb-24 px-2 sm:px-4 text-slate-100 relative">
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
        <p className="text-xs text-slate-400">เรียนรู้ประโยคติดปาก, พินอิน, วรรณยุกต์, คลังศัพท์ 20 คำ และ 6 บทสนทนาป็อปอัป</p>
      </div>

      {/* PART 1: 20 Everyday Phrases (ประโยคสนทนาติดปากประจำวัน) */}
      <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20"><BookOpen className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">1. 20 ประโยคสนทนาติดปากประจำวัน (Daily Phrases)</h3>
              <p className="text-xs text-slate-400">ฝึกฟังและออกเสียง 20 ประโยคจีนที่ใช้บ่อยในชีวิตประจำวัน</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {[{id:"all",l:"🌟 ทั้งหมด"},{id:"greeting",l:"👋 ทักทาย"},{id:"courtesy",l:"🙏 มารยาท"},{id:"intro",l:"🙋‍♂️ แนะนำตัว"},{id:"daily",l:"⚡️ ติดปาก"}].map(c => (
              <button key={c.id} type="button" onClick={() => setPhraseCategory(c.id)} className={`px-2.5 py-1 rounded-lg font-bold transition-all ${phraseCategory === c.id ? "bg-red-600 text-white shadow-md" : "text-slate-400 hover:text-white"}`}>{c.l}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredPhrases.map((p) => (
            <div key={p.id} className="rounded-2xl p-4 border border-slate-800 bg-slate-950/80 hover:border-red-500/40 transition-all flex flex-col justify-between space-y-2">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800">#{p.id}</span>
                  <button type="button" onClick={() => speak(p.zh)} className="p-1.5 rounded-lg bg-red-600/20 text-red-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30 flex items-center gap-1 text-[11px] font-bold"><Volume2 className="h-3.5 w-3.5" />ฟัง</button>
                </div>
                <div className="text-2xl font-black text-red-400 pt-1">{p.zh}</div>
                {showPinyin && <div className="text-xs font-bold text-amber-300">{p.pinyin}</div>}
                {showThai && <div className="text-xs text-slate-200">{p.th}</div>}
              </div>
              <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-800/80 italic">💡 {p.note}</div>
            </div>
          ))}
        </div>

        {/* Quiz 20 Phrases */}
        <div className="bg-red-950/30 border border-red-500/40 p-4 sm:p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-red-400" />
            <span className="text-xs font-black text-red-300 uppercase">ควิซย่อย: ประโยคติดปากประจำวัน</span>
          </div>
          <p className="text-sm font-bold text-white">คำว่า "不客气 (bú kèqi)" แปลว่าอะไรในภาษาไทย?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["ขอโทษครับ", "ขอบคุณครับ", "ยินดีครับ / ไม่ต้องเกรงใจ", "ลาก่อนครับ"].map((opt, idx) => {
              const isCorrect = idx === 2;
              const isSelected = dailyQuizAns === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => { setDailyQuizAns(idx); isCorrect ? playSuccessSound() : playErrorSound(); }}
                  className={`py-2 rounded-xl font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-500/30 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/30 border-red-500 text-red-300 font-black") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-red-500/40"}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 2: Tone Lab */}
      <section className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20"><Flame className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">2. ห้องปฏิบัติการวรรณยุกต์ (Tone Lab)</h3>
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

      {/* PART 3: Vocabulary Deck (20 คำ + ควิซย่อย 4 ข้อ) */}
      <section className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><BookOpen className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">3. คลังคำศัพท์ 20 คำ (Vocabulary Deck)</h3>
            <p className="text-xs text-slate-400">คำศัพท์ HSK1 บทที่ 1 ครบ 20 คำ + แบบทดสอบย่อย 4 ข้อ</p>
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

        {/* 4 Vocab Micro-Quizzes */}
        <div className="bg-emerald-950/30 border border-emerald-500/40 p-4 sm:p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-emerald-500/20 pb-2">
            <Sparkles className="h-5 w-5 text-emerald-400" />
            <span className="text-sm font-black text-emerald-300 uppercase">ควิซย่อยวัดความแม่นยำคำศัพท์ 4 ข้อ</span>
          </div>

          {[
            { id: 1, q: "1. คำว่า '茶 (chá)' แปลว่าอะไร?", opts: ["กาแฟ", "ชา", "น้ำเปล่า", "นมสด"], ans: 1 },
            { id: 2, q: "2. คำว่า '学生 (xuéshēng)' แปลว่าอะไร?", opts: ["คุณครู", "นักเรียน", "ผู้ปกครอง", "เพื่อน"], ans: 1 },
            { id: 3, q: "3. คำว่า '杯子 (bēizi)' แปลว่าอะไร?", opts: ["จาน", "แก้วน้ำ", "ชาม", "ช้อน"], ans: 1 },
            { id: 4, q: "4. คำว่า '电脑 (diànnǎo)' แปลว่าอะไร?", opts: ["โทรศัพท์", "คอมพิวเตอร์", "วิทยุ", "โทรทัศน์"], ans: 1 }
          ].map((quiz) => (
            <div key={quiz.id} className="space-y-2 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
              <p className="text-xs sm:text-sm font-bold text-white">{quiz.q}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {quiz.opts.map((opt, idx) => {
                  const isCorrect = idx === quiz.ans;
                  const isSelected = vQuizAns[quiz.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => { setVQuizAns(p => ({...p, [quiz.id]: idx})); isCorrect ? playSuccessSound() : playErrorSound(); }}
                      className={`py-1.5 px-3 rounded-lg font-bold text-xs border transition-all ${isSelected ? (isCorrect ? "bg-emerald-500/30 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/30 border-red-500 text-red-300 font-black") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-emerald-500/40"}`}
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

      {/* PART 4: 6 Dialogue Scenarios ( popup modal สไตล์กลุ่ม 3 + Quiz ระหว่างสนทนา ) */}
      <section className="rounded-3xl border border-red-500/40 bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20"><MessageSquare className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">4. ห้องสนทนาโต้ตอบ 6 สถานการณ์ (Dialogue Scenarios Pop-up)</h3>
            <p className="text-xs text-slate-400">เลือกสถานการณ์เพื่อเปิดหน้าต่างป็อปอัปสนทนาฉบับเต็ม พร้อมคำถามวัดความเข้าใจระหว่างเรียน</p>
          </div>
        </div>

        {/* 6 Scenario Cards to open Popup Modal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {DIALOGUE_SCENARIOS.map((s) => (
            <div
              key={s.id}
              onClick={() => { stopSpeech(); setSelectedChatScenario(s); }}
              className="group rounded-2xl bg-slate-950 p-5 border border-slate-800 hover:border-red-500/50 hover:scale-[1.02] cursor-pointer transition-all space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="text-xs font-black text-amber-400">{s.title}</div>
                <p className="text-xs text-slate-400 line-clamp-2">{s.desc}</p>
                <div className="text-[10px] text-red-300 pt-1 font-bold">💬 ความยาว 8 Turns + 1 Quiz ข้อสอบ</div>
              </div>
              <button type="button" className="w-full py-2 rounded-xl bg-red-600/20 text-red-300 group-hover:bg-red-600 group-hover:text-white font-bold text-xs flex items-center justify-center gap-2 border border-red-500/30 transition-all">
                🎭 เปิดห้องแชทป็อปอัป →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* POPUP MODAL FOR CHAT DIALOGUE (Group 3 Style) */}
      {selectedChatScenario && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
          <div className="bg-slate-900 border-2 border-red-500/50 rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-black text-white">{selectedChatScenario.title}</h3>
                <p className="text-xs text-slate-400">{selectedChatScenario.desc}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePlayFullChat(selectedChatScenario.lines)}
                  disabled={autoChatPlaying}
                  className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs shadow hover:bg-red-500 flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Volume2 className="h-4 w-4" /> {autoChatPlaying ? "กำลังอ่าน..." : "▶️ อ่านออโต้"}
                </button>
                <button
                  type="button"
                  onClick={() => { stopSpeech(); setSelectedChatScenario(null); }}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-black text-sm"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal Body: Left/Right Chat Bubbles with Avatars & Mid-Chat Quiz */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 bg-slate-950/80">
              {selectedChatScenario.lines.map((line, idx) => {
                const isAI = line.speaker === "A";
                return (
                  <div key={idx} className="space-y-3">
                    <div className={`flex items-start gap-3 ${isAI ? "justify-start" : "justify-end flex-row-reverse"}`}>
                      {/* Avatar Image */}
                      {isAI ? (
                        <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-cyan-400 shrink-0 shadow-md">
                          <img src="/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/ai_xiaoyu.png" alt="AI เสี่ยวอวี่" className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-red-600 border-2 border-amber-400 shrink-0 flex items-center justify-center text-lg shadow-md">
                          👤
                        </div>
                      )}

                      <div className={`max-w-[80%] rounded-2xl p-3.5 border space-y-1 ${isAI ? "bg-slate-900 border-slate-800 rounded-tl-none" : "bg-red-950/40 border-red-500/30 rounded-tr-none text-right"}`}>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-bold text-slate-400">{line.name}</span>
                          <button type="button" onClick={() => speak(line.zh)} className="p-1 rounded-lg bg-cyan-600/20 text-cyan-300 hover:bg-cyan-600 hover:text-white transition-colors">
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="text-sm font-black text-white">{line.zh}</div>
                        {showPinyin && <div className="text-[11px] font-bold text-amber-300">{line.pinyin}</div>}
                        {showThai && <div className="text-[10px] text-slate-300">{line.th}</div>}
                      </div>
                    </div>

                    {/* Mid-Chat Quiz Triggered at Turn 4 */}
                    {idx === 3 && (
                      <div className="my-4 bg-gradient-to-r from-red-950/80 via-slate-900 to-amber-950/80 border-2 border-amber-400 p-4 sm:p-5 rounded-2xl space-y-3 shadow-xl">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-amber-400" />
                            <span className="text-xs font-black text-amber-300 uppercase tracking-wider">⚡️ ควิซทดสอบความเข้าใจระหว่างสนทนา</span>
                          </div>
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-500 text-black">ท้าทายกลางคัน</span>
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-white">{selectedChatScenario.quizQuestion}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {selectedChatScenario.quizOptions.map((opt, qIdx) => {
                            const isCorrect = qIdx === selectedChatScenario.quizAnswer;
                            const isSelected = chatQuizAns[selectedChatScenario.id] === qIdx;
                            return (
                              <button
                                key={qIdx}
                                type="button"
                                onClick={() => { setChatQuizAns(p => ({...p, [selectedChatScenario.id]: qIdx})); isCorrect ? playSuccessSound() : playErrorSound(); }}
                                className={`py-2 px-3 rounded-xl font-bold text-xs border text-left transition-all ${isSelected ? (isCorrect ? "bg-emerald-500/30 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/30 border-red-500 text-red-300 font-black") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-amber-400/50"}`}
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

              {/* Interactive Quiz Inside Chat Modal */}
              <div className="mt-6 bg-red-950/50 border border-red-500/50 p-4 rounded-2xl space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-red-400" />
                  <span className="text-xs font-black text-red-300 uppercase">ควิซทดสอบความเข้าใจระหว่างบทสนทนา</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-white">{selectedChatScenario.quizQuestion}</p>
                <div className="grid grid-cols-2 gap-2">
                  {selectedChatScenario.quizOptions.map((opt, idx) => {
                    const isCorrect = idx === selectedChatScenario.quizAnswer;
                    const isSelected = chatQuizAns[selectedChatScenario.id] === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => { setChatQuizAns(p => ({...p, [selectedChatScenario.id]: idx})); isCorrect ? playSuccessSound() : playErrorSound(); }}
                        className={`py-2 px-3 rounded-xl font-bold text-xs border text-left transition-all ${isSelected ? (isCorrect ? "bg-emerald-500/30 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/30 border-red-500 text-red-300 font-black") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-red-500/40"}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => { stopSpeech(); setSelectedChatScenario(null); }}
                className="px-5 py-2 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-500 shadow-md"
              >
                เสร็จสิ้น / ปิดหน้าต่างแชท
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
