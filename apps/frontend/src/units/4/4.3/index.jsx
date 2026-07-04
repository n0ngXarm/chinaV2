import React, { useState, useEffect, useRef } from "react";

const CHAPTER_3_INTRO = [
  {
    speaker: "ลี่ฮวา (Li Hua)",
    zh: "你好！你很准时，现在正是三点。",
    pinyin: "Nǐ hǎo! Nǐ hěn zhǔnshí, xiànzài zhèngshì sān diǎn.",
    th: "สวัสดี! เธอมาตรงเวลามาก ตอนนี้บ่ายสามโมงตรงพอดีเลย",
    expression: "happy"
  },
  {
    speaker: "ลี่ฮวา (Li Hua)",
    zh: "在我们开始之前，我想考考你五个关于时间和日期的问题。",
    pinyin: "Zài wǒmen kāishǐ zhīqián, wǒ xiǎng kǎokao nǐ wǔ gè guānyú shíjiān hé rìqī de wèntí.",
    th: "ก่อนที่เราจะเริ่มเรียนกัน ฉันขอท้าทายเธอด้วยคำถามสั้นๆ 5 ข้อเกี่ยวกับวันและเวลานะ!",
    expression: "ask"
  },
  {
    speaker: "ลี่ฮวา (Li Hua)",
    zh: "准备好了吗？每个问题只有十秒钟！",
    pinyin: "Zhǔnbèi hǎo le ma? Měi gè wèntí zhǐyǒu shí miǎozhōng!",
    th: "เตรียมตัวพร้อมหรือยัง? แต่ละข้อมีเวลาจำกัดแค่ 10 วินาทีนะ!",
    expression: "ask"
  }
];

const QUESTIONS = [
  {
    question: "คำศัพท์ภาษาจีนของคำว่า 'วันนี้' คือข้อใด?",
    options: ["今天 (jīntiān)", "明天 (míngtiān)", "昨天 (zuótiān)"],
    correct: "今天 (jīntiān)",
    zh: "今天",
    expression: "ask"
  },
  {
    question: "พินอินของคำว่า 'วันในสัปดาห์ / สัปดาห์' คือข้อใด?",
    options: ["xīngqī", "shíjiān", "jǐ diǎn"],
    correct: "xīngqī",
    zh: "星期",
    expression: "ask"
  },
  {
    question: "ประโยคพินอินของคำถามว่า 'ตอนนี้กี่โมงแล้ว?' คือข้อใด?",
    options: ["Xiànzài jǐ diǎn?", "Wǒmen jǐ diǎn jiànmiàn?", "Jīntiān xīngqījǐ?"],
    correct: "Xiànzài jǐ diǎn?",
    zh: "现在几点？",
    expression: "ask"
  },
  {
    question: "ตัวจีนของประโยค 'พวกเราเจอกันสามโมง' คือข้อใด?",
    options: ["我们三点见面。 (Wǒmen sān diǎn jiànmiàn.)", "我们星期三见面。 (Wǒmen xīngqīsān jiànmiàn.)", "明天三点见。 (Míngtiān sān diǎn jiàn.)"],
    correct: "我们三点见面。 (Wǒmen sān diǎn jiànmiàn.)",
    zh: "我们三点见面。",
    expression: "ask"
  },
  {
    question: "พินอินของตัวกริยา '见面' (พบกัน/เจอกัน) เขียนอย่างไร?",
    options: ["jiàn miàn", "zài jiàn", "xiè xie"],
    correct: "jiàn miàn",
    zh: "见面",
    expression: "ask"
  }
];

const CHAPTER_3_OUTRO = [
  {
    speaker: "ลี่ฮวา (Li Hua)",
    zh: "太棒了！你答得很好，现在我们开始学习吧！",
    pinyin: "Tài bàng le! Nǐ dá de hěn hǎo, xiànzài wǒmen kāishǐ xuéxí ba!",
    th: "ยอดเยี่ยมมาก! เธอตอบคำถามได้ถูกต้อง ตอนนี้พวกเราเริ่มเรียนภาษาจีนด้วยกันเถอะ!",
    expression: "happy"
  }
];

export default function Unit4_4_3({ speakChinese, onComplete, onBack }) {
  const [phase, setPhase] = useState("intro"); // intro, quiz, outro
  const [currentIdx, setCurrentIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [textComplete, setTextComplete] = useState(false);
  const [hp, setHp] = useState(3);
  const [showHistory, setShowHistory] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [historyList, setHistoryList] = useState([]);
  
  // QTE states
  const [qteTimer, setQteTimer] = useState(10);
  const [qteSelected, setQteSelected] = useState(null);
  const [qteAnswered, setQteAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  
  const timerRef = useRef(null);
  const typeIntervalRef = useRef(null);

  // Determine current dialog line based on phase
  const getCurrentLine = () => {
    if (phase === "intro") return CHAPTER_3_INTRO[currentIdx];
    if (phase === "outro") return CHAPTER_3_OUTRO[currentIdx];
    return null;
  };

  const currentLine = getCurrentLine();

  // Typewriter effect
  useEffect(() => {
    if (phase === "quiz") return;
    if (!currentLine) return;
    
    setTextComplete(false);
    setTypedText("");
    
    let charIndex = 0;
    const fullText = currentLine.zh;
    
    // Play voice if speaker is Li Hua
    speakChinese(fullText);

    if (typeIntervalRef.current) clearInterval(typeIntervalRef.current);
    
    typeIntervalRef.current = setInterval(() => {
      setTypedText((prev) => prev + fullText.charAt(charIndex));
      charIndex++;
      if (charIndex >= fullText.length) {
        clearInterval(typeIntervalRef.current);
        setTextComplete(true);
        // Add to history
        setHistoryList((prev) => [
          ...prev,
          { speaker: currentLine.speaker, zh: currentLine.zh, pinyin: currentLine.pinyin, th: currentLine.th }
        ]);
      }
    }, 60);

    return () => {
      if (typeIntervalRef.current) clearInterval(typeIntervalRef.current);
    };
  }, [currentIdx, phase, speakChinese]);

  // QTE timer effect for quiz phase
  useEffect(() => {
    if (phase === "quiz" && !qteAnswered) {
      setQteTimer(10);
      setQteSelected(null);
      
      // Speak the target Chinese word/phrase for the question
      speakChinese(QUESTIONS[currentIdx].zh);

      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setQteTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleQteTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIdx, phase, qteAnswered]);

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && textComplete && phase !== "quiz") {
      const lines = phase === "intro" ? CHAPTER_3_INTRO : CHAPTER_3_OUTRO;
      if (currentIdx < lines.length - 1) {
        const autoTimer = setTimeout(() => {
          handleNext();
        }, 2500);
        return () => clearTimeout(autoTimer);
      }
    }
  }, [autoPlay, textComplete, currentIdx, phase]);

  const handleNext = () => {
    if (phase === "intro") {
      if (currentIdx < CHAPTER_3_INTRO.length - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        setPhase("quiz");
        setCurrentIdx(0);
        setQteAnswered(false);
      }
    } else if (phase === "outro") {
      if (currentIdx < CHAPTER_3_OUTRO.length - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        // Complete the whole Chapter 3 and Lesson 4!
        onComplete(quizScore * 2);
      }
    }
  };

  const handleBack = () => {
    if (currentIdx > 0 && phase !== "quiz") {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  const handleQteTimeout = () => {
    setQteAnswered(true);
    setHp((prev) => Math.max(0, prev - 1));
  };

  const handleQteAnswer = (option) => {
    if (qteAnswered) return;
    clearInterval(timerRef.current);
    setQteSelected(option);
    setQteAnswered(true);
    
    if (option === QUESTIONS[currentIdx].correct) {
      setQuizScore((prev) => prev + 1);
    } else {
      setHp((prev) => Math.max(0, prev - 1));
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setQteAnswered(false);
    } else {
      // Completed all questions! Move to outro
      setPhase("outro");
      setCurrentIdx(0);
      setTextComplete(false);
      setTypedText("");
    }
  };

  const restartChapter = () => {
    setPhase("intro");
    setCurrentIdx(0);
    setHp(3);
    setQuizScore(0);
    setTypedText("");
    setTextComplete(false);
    setQteAnswered(false);
    setHistoryList([]);
  };

  const getSpritePath = () => {
    if (phase === "quiz") {
      return qteAnswered
        ? qteSelected === QUESTIONS[currentIdx].correct
          ? "/assets/char_li_hua_happy.png"
          : "/assets/char_li_hua_ask.png"
        : "/assets/char_li_hua_ask.png";
    }
    if (!currentLine) return null;
    if (currentLine.expression === "happy") return "/assets/char_li_hua_happy.png";
    if (currentLine.expression === "ask") return "/assets/char_li_hua_ask.png";
    return "/assets/char_li_hua_normal.png";
  };

  if (hp <= 0) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center text-center p-8 bg-slate-950/80 rounded-3xl border border-vermillion/30 animate-fade-in">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-vermillion/15 text-vermillion">
          <i className="fas fa-heart-broken text-4xl animate-bounce" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-fg mb-3">พลังชีวิตหมดลงแล้ว! (Game Over)</h2>
        <p className="text-muted text-sm max-w-sm mb-8">คุณตอบไม่ทันเวลาหรือแปลประโยคไม่ถูกต้อง ลองทบทวนคำศัพท์วันและเวลาอีกรอบไหม?</p>
        <div className="flex gap-4">
          <button onClick={restartChapter} className="cursor-pointer rounded-xl bg-vermillion px-6 py-3 text-sm font-semibold text-parchment transition-all hover:scale-105 active:scale-95 shadow-lg shadow-vermillion/25">
            <i className="fas fa-redo mr-2" /> เล่นใหม่อีกครั้ง
          </button>
          <button onClick={onBack} className="cursor-pointer rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-muted hover:text-fg hover:bg-white/20 transition-all">
            กลับหน้าเลือกตอน
          </button>
        </div>
      </div>
    );
  }

  const sprite = getSpritePath();

  return (
    <div className="relative mx-auto max-w-4xl rounded-3xl border border-white/10 bg-slate-950 overflow-hidden shadow-2xl" style={{ height: "550px" }}>
      {/* Background Layer */}
      <div className="absolute inset-0 bg-cover bg-center transition-all duration-700" style={{ backgroundImage: "url('/assets/bg_cafe.png')" }}>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
      </div>

      {/* Top HUD */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5">
        <span className="text-xs font-bold text-gold uppercase tracking-wider">ตอนที่ 3 : ด่านบททดสอบนัดหมายลี่ฮวา</span>
        
        {/* Heart HP */}
        <div className="flex gap-1.5">
          {Array.from({ length: 3 }).map((_, idx) => (
            <i
              key={idx}
              className={`fas fa-heart text-sm transition-transform duration-500 ${idx < hp ? "text-vermillion scale-110" : "text-white/20 scale-90"}`}
              aria-hidden="true"
            />
          ))}
        </div>

        {/* HUD Actions */}
        <div className="flex items-center gap-2">
          {phase !== "quiz" && (
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className={`cursor-pointer rounded px-2.5 py-1 text-[10px] font-bold uppercase transition-all ${autoPlay ? "bg-gold text-slate-950" : "bg-white/10 text-muted hover:text-fg"}`}
            >
              AUTO {autoPlay ? "ON" : "OFF"}
            </button>
          )}
          <button
            onClick={() => setShowHistory(true)}
            className="cursor-pointer rounded bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase text-muted hover:text-fg hover:bg-white/20 transition-all"
          >
            LOG
          </button>
        </div>
      </div>

      {/* 2D Sprite Character Layer */}
      <div className="absolute inset-x-0 bottom-44 top-12 z-10 flex justify-center items-end overflow-hidden pointer-events-none">
        {sprite && (
          <img
            src={sprite}
            alt="ลี่ฮวา"
            className="h-full object-contain object-bottom animate-fade-in transition-all duration-300 transform scale-110"
            style={{ filter: phase === "quiz" && !qteAnswered ? "brightness(0.6)" : "none" }}
          />
        )}
      </div>

      {/* Quiz / QTE Challenge Interface */}
      {phase === "quiz" && (
        <div className="absolute inset-0 z-30 flex flex-col justify-center items-center p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-slate-900/90 border border-gold/30 rounded-2xl p-6 text-center shadow-2xl">
            <span className="inline-block bg-gold/15 text-gold text-[10px] font-bold uppercase px-2.5 py-1 rounded-md mb-3 border border-gold/20">
              <i className="fas fa-bullhorn mr-1.5 animate-bounce" /> คำถามข้อที่ {currentIdx + 1} / 5
            </span>
            <h4 className="text-sm font-semibold text-fg mb-4">{QUESTIONS[currentIdx].question}</h4>

            {/* QTE Timer Bar */}
            {!qteAnswered && (
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-gradient-to-r from-gold to-vermillion transition-all duration-1000 ease-linear"
                  style={{ width: `${(qteTimer / 10) * 100}%` }}
                />
              </div>
            )}

            {/* Options */}
            <div className="grid grid-cols-1 gap-3">
              {QUESTIONS[currentIdx].options.map((option) => {
                let btnStyle = "bg-white/[0.04] border border-white/10 hover:border-gold/50 text-fg";
                if (qteAnswered) {
                  if (option === QUESTIONS[currentIdx].correct) {
                    btnStyle = "bg-emerald-500/25 border border-emerald-400 text-emerald-300";
                  } else if (option === qteSelected) {
                    btnStyle = "bg-vermillion/25 border border-vermillion text-vermillion-light";
                  } else {
                    btnStyle = "opacity-40 bg-white/5 text-muted pointer-events-none";
                  }
                }

                return (
                  <button
                    key={option}
                    disabled={qteAnswered}
                    onClick={() => handleQteAnswer(option)}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-semibold text-center transition-all cursor-pointer ${btnStyle}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Answer Feedback / Next Button */}
            {qteAnswered && (
              <div className="mt-6 animate-fade-up">
                <p className="text-xs mb-4">
                  {qteSelected === QUESTIONS[currentIdx].correct ? (
                    <span className="text-emerald-400 font-bold"><i className="fas fa-check mr-1.5" />ถูกต้อง! (+1 คะแนน)</span>
                  ) : qteSelected === null ? (
                    <span className="text-vermillion font-bold"><i className="fas fa-clock mr-1.5" />หมดเวลา! เสียเลือด 1 ❤️</span>
                  ) : (
                    <span className="text-vermillion font-bold"><i className="fas fa-times mr-1.5" />ผิดพลาด! เสียเลือด 1 ❤️</span>
                  )}
                </p>
                <button
                  onClick={handleNextQuestion}
                  className="bg-gold text-slate-950 py-2.5 px-6 rounded-lg text-xs font-bold hover:scale-105 transition-all cursor-pointer"
                >
                  {currentIdx === QUESTIONS.length - 1 ? "ดูบทสรุป" : "ข้อถัดไป"} <i className="fas fa-arrow-right ml-1" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Dialog Box Layer (Only shows during Intro and Outro) */}
      {phase !== "quiz" && (
        <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-950/70 border-t border-white/10 p-6 flex flex-col justify-between h-44">
          <div>
            {/* Speaker Tab */}
            <div className="mb-2">
              <span className="text-xs font-bold text-gold bg-gold/10 border border-gold/15 px-3 py-1 rounded-md">
                {currentLine.speaker}
              </span>
            </div>

            {/* Dialogue Text Grid */}
            <div className="flex flex-col gap-1 select-none">
              {/* Hanzi */}
              <div className="font-serif text-2xl font-black text-fg tracking-wide min-h-[36px]">
                {typedText}
                {!textComplete && <span className="animate-pulse text-gold ml-1">|</span>}
              </div>
              {/* Pinyin & Thai */}
              {textComplete && (
                <div className="animate-fade-in">
                  <div className="text-xs text-vermillion font-semibold tracking-wide mb-0.5">{currentLine.pinyin}</div>
                  <div className="text-xs text-muted leading-relaxed">{currentLine.th}</div>
                </div>
              )}
            </div>
          </div>

          {/* Dialog Action Buttons */}
          <div className="flex justify-between items-center mt-2">
            {/* Back button */}
            <button
              onClick={handleBack}
              disabled={currentIdx === 0}
              className="flex items-center gap-1 text-xs text-muted hover:text-fg disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <i className="fas fa-angle-left" /> {autoPlay ? "" : "ย้อนกลับ"}
            </button>

            {/* Speak repeat button */}
            {textComplete && (
              <button
                onClick={() => speakChinese(currentLine.zh)}
                className="text-xs text-muted hover:text-vermillion transition-colors flex items-center gap-1 cursor-pointer"
              >
                <i className="fas fa-volume-up" /> ฟังซ้ำ
              </button>
            )}

            {/* Next button */}
            <button
              onClick={handleNext}
              disabled={!textComplete}
              className="flex items-center gap-1 text-xs font-bold text-gold hover:text-fg disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              {phase === "outro" && currentIdx === CHAPTER_3_OUTRO.length - 1 ? "ส่งงานติว" : "ถัดไป"} <i className="fas fa-angle-right" />
            </button>
          </div>
        </div>
      )}

      {/* History Log Modal */}
      {showHistory && (
        <div className="absolute inset-0 z-40 bg-slate-950/95 backdrop-blur-md p-6 flex flex-col animate-fade-in border border-white/10 rounded-3xl">
          <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-4">
            <span className="font-serif text-lg font-bold text-gold"><i className="fas fa-history mr-2" />ประวัติบทสนทนา (Log)</span>
            <button
              onClick={() => setShowHistory(false)}
              className="text-muted hover:text-fg text-lg cursor-pointer"
            >
              <i className="fas fa-times" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {historyList.map((log, idx) => (
              <div key={idx} className="border-b border-white/5 pb-3">
                <span className="text-[10px] font-bold text-gold block mb-1">{log.speaker}</span>
                <span className="font-serif text-base block text-fg mb-0.5">{log.zh}</span>
                <span className="text-[10px] text-vermillion block font-medium mb-1">{log.pinyin}</span>
                <span className="text-xs text-muted block leading-relaxed">{log.th}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
