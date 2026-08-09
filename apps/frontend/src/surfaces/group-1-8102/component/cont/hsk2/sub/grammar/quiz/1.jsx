import React, { useState } from "react";
import { Sparkles, Volume2, CheckCircle2, RotateCcw, ArrowLeft } from "../../../../../ui/icon/index.jsx";

export const grammarQuizQuestions = [
  {
    id: 1,
    title: "ข้อที่ 1: จัดเรียงประโยคกรรมสองตัว (Double-Object Sentence)",
    pattern: "Subject + Verb + 给 + Target Person + Object",
    targetTh: "แอนนี่มอบสมุดเล่มใหม่ให้ฉันเล่มหนึ่ง",
    img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    availableWords: ["安妮", "给", "送", "我", "一个", "新本子"],
    correct: ["安妮", "送", "给", "我", "一个", "新本子"],
    fullZh: "安妮送给我一个新本子。",
    fullPinyin: "Ānnì sòng gěi wǒ yí gè xīn běnzi.",
  },
  {
    id: 2,
    title: "ข้อที่ 2: จัดเรียงประโยคเปรียบเทียบ (Comparative Sentence)",
    pattern: "A + 比 + B + Adjective + 数量短语",
    targetTh: "คำศัพท์วันนี้เยอะกว่าเมื่อวาน 10 คำ",
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    availableWords: ["比", "今天的词", "昨天", "多了", "十个"],
    correct: ["今天的词", "比", "昨天", "多了", "十个"],
    fullZh: "今天的词比昨天多了十个。",
    fullPinyin: "Jīntiān de cí bǐ zuótiān duō le shí gè.",
  },
  {
    id: 3,
    title: "ข้อที่ 3: จัดเรียงประโยคเปรียบเทียบ (Comparative Sentence)",
    pattern: "A + 比 + B + Adjective + 一点儿",
    targetTh: "สมุดเล่มนี้แพงกว่าเล่มที่เราซื้อนิดหน่อย",
    img: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
    availableWords: ["这个本子", "比", "我们买的那本", "贵", "一点儿"],
    correct: ["这个本子", "比", "我们买的那本", "贵", "一点儿"],
    fullZh: "这个本子比我们买的那本贵一点儿。",
    fullPinyin: "Zhège běnzi bǐ wǒmen mǎi de nà běn guì yìdiǎnr.",
  },
];

export function GrammarQuizPage({ questions = grammarQuizQuestions, speak, onBack }) {
  const [userAnswers, setUserAnswers] = useState({});
  const [quizResults, setQuizResults] = useState({});

  const handleSpeak = (text) => {
    if (speak) {
      speak(text);
      return;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const handleSelectWord = (qId, word, index) => {
    const current = userAnswers[qId] || [];
    setUserAnswers({
      ...userAnswers,
      [qId]: [...current, { word, originalIdx: index }],
    });
  };

  const handleRemoveWord = (qId, removeIndex) => {
    const current = userAnswers[qId] || [];
    setUserAnswers({
      ...userAnswers,
      [qId]: current.filter((_, idx) => idx !== removeIndex),
    });
  };

  const handleCheckQuestion = (qId) => {
    const question = questions.find((q) => q.id === qId);
    const userArr = (userAnswers[qId] || []).map((item) => item.word);
    const isCorrect = userArr.join("") === question.correct.join("");

    setQuizResults({
      ...quizResults,
      [qId]: isCorrect ? "correct" : "incorrect",
    });

    if (isCorrect) {
      handleSpeak(question.fullZh);
    }
  };

  const handleResetQuestion = (qId) => {
    setUserAnswers({
      ...userAnswers,
      [qId]: [],
    });
    setQuizResults({
      ...quizResults,
      [qId]: null,
    });
  };

  const completedCount = Object.values(quizResults).filter((r) => r === "correct").length;

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--fg)] p-4 sm:p-8 space-y-6 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-6 pb-12">
        
        {/* Top Control Bar with Back Button */}
        <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-amber-500/20 px-3 py-1.5 text-xs font-black text-amber-700 dark:text-amber-300 border border-amber-500/30">
              HSK 2 • Grammar Quiz (แบบทดสอบไวยากรณ์)
            </span>
          </div>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl bg-stone-900 dark:bg-stone-800 px-4 py-2 text-xs font-black text-amber-300 hover:text-white shadow hover:scale-105 transition-all border border-amber-500/30 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-amber-400" />
              <span>เสร็จสิ้น / กลับสู่บทเรียน</span>
            </button>
          )}
        </div>

        {/* Quiz Banner Header */}
        <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-r from-[var(--card)] via-[var(--card)] to-amber-950/20 p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-[var(--fg)] flex items-center gap-2">
                <Sparkles className="h-7 w-7 text-amber-500" />
                แบบทดสอบไวยากรณ์ประจำบท (Grammar Quiz)
              </h1>
              <p className="text-xs text-[var(--muted)] mt-1 font-semibold">
                ฝึกจัดเรียงคำศัพท์ให้ถูกต้องตามโครงสร้างไวยากรณ์ภาษาจีน HSK 2 Lesson 13
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-2xl bg-amber-500/20 px-4 py-2 border border-amber-500/30 text-center shadow-sm">
              <div>
                <div className="text-xl font-black text-amber-800 dark:text-amber-300">
                  {completedCount} / {questions.length}
                </div>
                <div className="text-[10px] font-black text-stone-700 dark:text-amber-200">ตอบถูกต้อง</div>
              </div>
            </div>
          </div>

          {/* Quiz Items List */}
          <div className="space-y-6 pt-4">
            {questions.map((q) => {
              const currentArr = userAnswers[q.id] || [];
              const usedIndices = currentArr.map((item) => item.originalIdx);
              const resultStatus = quizResults[q.id];

              return (
                <div
                  key={q.id}
                  className="rounded-3xl border border-amber-500/30 bg-[var(--control-bg)] p-6 space-y-4 shadow-md"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-xl">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-black text-amber-800 dark:text-amber-300">{q.title}</h3>
                        {resultStatus === "correct" && (
                          <span className="text-xs font-black text-emerald-800 dark:text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> ถูกต้องสมบูรณ์!
                          </span>
                        )}
                        {resultStatus === "incorrect" && (
                          <span className="text-xs font-black text-red-800 dark:text-red-300 bg-red-500/20 px-3 py-1 rounded-full border border-red-500/30">
                            ยังไม่ถูกต้อง ลองสังเกตโครงสร้างอีกครั้ง
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-black text-amber-900 dark:text-amber-200 bg-amber-500/15 p-2 rounded-xl border border-amber-500/20">
                        <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span>โครงสร้างไวยากรณ์: {q.pattern}</span>
                      </div>
                      <div className="text-xs text-[var(--fg)] font-bold pt-1">
                        ความหมายภาษาไทย: "{q.targetTh}"
                      </div>
                    </div>

                    {q.img && (
                      <div className="shrink-0">
                        <img
                          src={q.img}
                          alt="Quiz Context"
                          className="h-28 w-40 object-cover rounded-xl border border-amber-500/30 shadow"
                        />
                      </div>
                    )}
                  </div>

                  {/* Answer Tray */}
                  <div className="min-h-[64px] rounded-2xl border-2 border-dashed border-amber-500/40 bg-[var(--card)] p-3.5 flex flex-wrap gap-2.5 items-center shadow-inner">
                    {currentArr.length === 0 ? (
                      <span className="text-xs text-[var(--muted)] font-semibold italic">
                        คลิกเลือกคำศัพท์ด้านล่างเพื่อเรียงประโยคใส่ที่นี่...
                      </span>
                    ) : (
                      currentArr.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleRemoveWord(q.id, idx)}
                          className="rounded-xl bg-amber-500/30 px-3.5 py-2 text-xs font-black text-amber-950 dark:text-amber-100 border border-amber-500/50 hover:bg-red-500/20 hover:text-red-700 dark:hover:text-red-300 active:scale-95 transition-all shadow flex items-center gap-1.5 cursor-pointer"
                          title="คลิกเพื่อยกเลิกคำนี้"
                        >
                          <span>{item.word}</span>
                          <span className="text-[10px] opacity-70">✕</span>
                        </button>
                      ))
                    )}
                  </div>

                  {/* Word Pool Buttons */}
                  <div className="flex flex-wrap gap-2.5">
                    {q.availableWords.map((word, wIdx) => {
                      const isUsed = usedIndices.includes(wIdx);
                      return (
                        <button
                          key={wIdx}
                          type="button"
                          disabled={isUsed}
                          onClick={() => handleSelectWord(q.id, word, wIdx)}
                          className={`rounded-xl px-3.5 py-2 text-xs font-black transition-all border shadow-sm cursor-pointer ${
                            isUsed
                              ? "bg-[var(--control-bg)] text-[var(--muted)] border-transparent opacity-40 cursor-not-allowed"
                              : "bg-[var(--card)] text-[var(--fg)] border-[var(--border)] hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-300 hover:scale-105 active:scale-95"
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>

                  {/* Result Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCheckQuestion(q.id)}
                        disabled={currentArr.length === 0}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-amber-400 disabled:opacity-50 transition-all shadow cursor-pointer"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>ตรวจคำตอบ</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleResetQuestion(q.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--card)] px-3.5 py-2 text-xs font-bold text-[var(--muted)] hover:text-[var(--fg)] transition-all border border-[var(--border)] cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>รีเซ็ต</span>
                      </button>
                    </div>

                    {resultStatus === "correct" && (
                      <div className="flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300 font-black bg-emerald-500/20 px-3 py-1.5 rounded-xl border border-emerald-500/30">
                        <span>เฉลยพินอิน: {q.fullPinyin}</span>
                        <button
                          type="button"
                          onClick={() => handleSpeak(q.fullZh)}
                          className="p-1 rounded bg-emerald-500/30 text-emerald-900 dark:text-emerald-200 hover:bg-emerald-500/40 cursor-pointer"
                          title="ฟังเสียง"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}

export default GrammarQuizPage;
