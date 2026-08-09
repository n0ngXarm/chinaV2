import React, { useState } from "react";
import { ArrowLeft, Volume2, CheckCircle2, Sparkles, RefreshCw } from "../../../../ui/icon/index.jsx";

const baseWarmupItems = [
  {
    word: "教",
    pinyin: "jiào",
    th: "สอน / ห้องเรียน",
    img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
  },
  {
    word: "花",
    pinyin: "huā",
    th: "ดอกไม้",
    img: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=800&q=80",
  },
  {
    word: "新年",
    pinyin: "xīnnián",
    th: "วันปีใหม่",
    img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
  },
  {
    word: "希望",
    pinyin: "xīwàng",
    th: "ความหวัง / อ่านหนังสือ",
    img: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
  },
  {
    word: "告诉",
    pinyin: "gàosu",
    th: "บอก / เรียนออนไลน์",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    word: "洗手间",
    pinyin: "xǐshǒujiān",
    th: "ห้องน้ำ / ประตูเปิด",
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
  },
];

const generateQuizQuestions = () => {
  const shuffledItems = [...baseWarmupItems].sort(() => Math.random() - 0.5);

  return shuffledItems.map((targetItem) => {
    const distractors = baseWarmupItems
      .filter((item) => item.word !== targetItem.word)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);

    const options = [targetItem, ...distractors].sort(() => Math.random() - 0.5);

    return {
      target: targetItem,
      options: options,
    };
  });
};

export function Warmup1Page({ onBack }) {
  const [questions, setQuestions] = useState(() => generateQuizQuestions());
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedWord, setSelectedWord] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = questions[currentQuizIndex];

  const speak = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const handleOptionSelect = (word) => {
    if (selectedWord) return;

    setSelectedWord(word);
    if (word === currentQuestion.target.word) {
      speak(currentQuestion.target.word);
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuizIndex + 1 < questions.length) {
      setCurrentQuizIndex((prev) => prev + 1);
      setSelectedWord(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setQuestions(generateQuizQuestions());
    setCurrentQuizIndex(0);
    setSelectedWord(null);
    setQuizScore(0);
    setCompleted(false);
  };

  const isCorrect = selectedWord === currentQuestion?.target.word;

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--fg)] p-4 sm:p-8 space-y-6 animate-fade-in">
      <div className="max-w-3xl mx-auto space-y-6 pb-12">

        {/* Top Control Bar */}
        <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-amber-500/20 px-3 py-1.5 text-xs font-black text-amber-600 dark:text-amber-300 border border-amber-500/30">
              HSK 2 • Warm-Up 1 (จับคู่ภาพกับคำศัพท์)
            </span>
          </div>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-stone-800 to-stone-900 dark:from-stone-700 dark:to-stone-800 px-4 py-2 text-xs font-black text-amber-300 hover:text-white shadow hover:scale-105 transition-all border border-amber-500/30 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-amber-400" />
              <span>เสร็จสิ้น / กลับสู่บทเรียน</span>
            </button>
          )}
        </div>

        {!completed ? (
          <div className="space-y-6">
            
            {/* Progress Bar */}
            <div className="rounded-2xl bg-[var(--card)] p-4 border border-[var(--border)] shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="text-amber-700 dark:text-amber-300">
                  ข้อที่ {currentQuizIndex + 1} / {questions.length}
                </span>
                <span className="text-emerald-700 dark:text-emerald-400">
                  คะแนนสะสม: {quizScore} คะแนน
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[var(--control-bg)] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300 rounded-full"
                  style={{ width: `${((currentQuizIndex + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="rounded-3xl border border-amber-500/30 bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-xl">
              
              {/* Image Container with high contrast border & label */}
              <div className="relative flex flex-col justify-center items-center rounded-2xl bg-[var(--control-bg)] p-3 sm:p-4 border border-amber-500/30 overflow-hidden shadow-inner">
                <div className="absolute top-3 left-3 z-10 rounded-lg bg-stone-900/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-black text-amber-300 border border-amber-500/30">
                  รูปภาพโจทย์ (Online Image)
                </div>
                <img
                  src={currentQuestion.target.img}
                  alt="Quiz Image"
                  className="h-56 sm:h-64 w-full object-cover rounded-xl shadow-md border border-amber-500/20"
                />
              </div>

              {/* 3 Choices Grid */}
              <div className="space-y-3">
                <div className="text-xs font-black text-stone-700 dark:text-amber-200 text-center">
                  เลือกคำศัพท์ภาษาจีนที่ตรงกับรูปภาพด้านบน:
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedWord === opt.word;
                    const isTargetWord = opt.word === currentQuestion.target.word;
                    let btnStyle = "border-[var(--border)] bg-[var(--control-bg)] hover:border-amber-500/80 hover:bg-amber-500/10 hover:scale-[1.02]";
                    
                    if (selectedWord) {
                      if (isTargetWord) {
                        btnStyle = "border-emerald-500 bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-black scale-[1.02] shadow-md ring-2 ring-emerald-500/40";
                      } else if (isSelected) {
                        btnStyle = "border-red-500 bg-red-500/20 text-red-800 dark:text-red-300 font-bold opacity-90";
                      } else {
                        btnStyle = "border-[var(--border)] bg-[var(--control-bg)] opacity-40";
                      }
                    }

                    const labels = ["A", "B", "C"];

                    return (
                      <button
                        key={opt.word}
                        type="button"
                        onClick={() => handleOptionSelect(opt.word)}
                        className={`flex items-center justify-between sm:flex-col sm:justify-center gap-2 rounded-2xl p-4 border transition-all text-center cursor-pointer ${btnStyle}`}
                      >
                        <span className="rounded-lg bg-amber-500 text-stone-950 px-2.5 py-0.5 text-xs font-black shadow-sm">
                          {labels[idx]}
                        </span>
                        
                        <div className="text-xl sm:text-2xl font-black text-[var(--fg)] tracking-wide">
                          {opt.word}
                        </div>
                        <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                          ({opt.pinyin})
                        </div>

                        {selectedWord && isTargetWord && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback & Next Button */}
              {selectedWord && (
                <div className="space-y-4 pt-4 border-t border-[var(--border)] animate-fade-in">
                  {isCorrect ? (
                    <div className="flex items-center justify-between rounded-2xl bg-emerald-500/20 p-4 border border-emerald-500/40 text-emerald-900 dark:text-emerald-200 font-black text-sm shadow-sm">
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                        ถูกต้อง! {currentQuestion.target.word} ({currentQuestion.target.pinyin}) = {currentQuestion.target.th}
                      </span>
                      <button
                        type="button"
                        onClick={() => speak(currentQuestion.target.word)}
                        className="flex items-center gap-1 text-xs font-black underline hover:text-emerald-600 dark:hover:text-emerald-300 cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" /> ฟังเสียง
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-red-500/20 p-4 border border-red-500/40 text-red-900 dark:text-red-200 font-black text-sm text-center shadow-sm">
                      ยังไม่ถูกต้อง! คำตอบที่ถูกต้องคือ {currentQuestion.target.word} ({currentQuestion.target.pinyin}) - {currentQuestion.target.th}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-600 px-6 py-4 text-sm font-black text-slate-950 shadow-lg hover:scale-[1.01] transition-transform cursor-pointer"
                  >
                    <Sparkles className="h-5 w-5" />
                    <span>{currentQuizIndex + 1 < questions.length ? "ทำข้อถัดไป" : "ดูสรุปผลคะแนน"}</span>
                  </button>
                </div>
              )}

            </div>

          </div>
        ) : (
          /* Completion Summary Screen */
          <div className="rounded-3xl border border-emerald-500/40 bg-[var(--card)] p-8 sm:p-12 text-center space-y-6 shadow-2xl animate-fade-in">
            <div className="inline-flex p-4 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Sparkles className="h-12 w-12" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-[var(--fg)]">
                แบบทดสอบ Warm-Up 1 สำเร็จแล้ว!
              </h2>
              <p className="text-base text-amber-700 dark:text-amber-300 font-black">
                คุณทำคะแนนได้ {quizScore} จากทั้งหมด {questions.length} คะแนน
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 to-emerald-600 px-6 py-3.5 text-xs font-black text-slate-950 shadow hover:scale-[1.02] transition-transform cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
                ทำแบบทดสอบใหม่อีกครั้ง
              </button>
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-[var(--control-bg)] px-6 py-3.5 text-xs font-black text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 cursor-pointer"
                >
                  กลับสู่บทเรียน Lesson 13
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Warmup1Page;
