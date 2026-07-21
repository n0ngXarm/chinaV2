import React, { useState, useEffect, useRef } from "react";

const CHAPTER_1_DIALOGUE = [
  {
    speaker: "ลี่ฮวา (Li Hua)",
    zh: "你好！",
    pinyin: "Nǐ hǎo!",
    th: "สวัสดี!",
    expression: "normal"
  },
  {
    speaker: "คุณ (Player)",
    zh: "你好！李华。今天天气很好。",
    pinyin: "Nǐ hǎo! Lǐ Huá. Jīntiān tiānqì hěn hǎo.",
    th: "สวัสดีลี่ฮวา วันนี้อากาศดีมากเลยนะ",
    expression: "normal"
  },
  {
    speaker: "ลี่ฮวา (Li Hua)",
    zh: "对啊。请问，今天星期几？",
    pinyin: "Duì a. Qǐngwèn, jīntiān xīngqījǐ?",
    th: "ใช่เลย ขอถามหน่อย วันนี้วันอะไรเหรอ?",
    expression: "ask",
    qte: {
      question: "ลี่ฮวาถามว่า '今天星期几？' แปลว่าอะไร?",
      options: ["วันนี้วันอะไร?", "พรุ่งนี้วันอะไร?", "เมื่อวานวันอะไร?"],
      correct: "วันนี้วันอะไร?",
      timeLimit: 10
    }
  },
  {
    speaker: "คุณ (Player)",
    zh: "今天星期一。",
    pinyin: "Jīntiān xīngqīyī.",
    th: "วันนี้วันจันทร์",
    expression: "normal"
  },
  {
    speaker: "ลี่ฮวา (Li Hua)",
    zh: "太好了！星期一我有空。明天呢？明天星期几？",
    pinyin: "Tài hǎo le! Xīngqīyī wǒ yǒu kòng. Míngtiān ne? Míngtiān xīngqījǐ?",
    th: "ดีเลย! วันจันทร์ฉันว่าง แล้ววันพรุ่งนี้ล่ะ พรุ่งนี้วันอะไร?",
    expression: "ask",
    qte: {
      question: "ประโยคพินอินของ 'พรุ่งนี้วันอะไร?' คือข้อใด?",
      options: ["Míngtiān xīngqījǐ?", "Zuótiān xīngqījǐ?", "Jīntiān xīngqījǐ?"],
      correct: "Míngtiān xīngqījǐ?",
      timeLimit: 10
    }
  },
  {
    speaker: "คุณ (Player)",
    zh: "明天星期二。",
    pinyin: "Míngtiān xīngqī'èr.",
    th: "พรุ่งนี้วันอังคาร",
    expression: "normal"
  },
  {
    speaker: "ลี่ฮวา (Li Hua)",
    zh: "好的，那เรา星期一见面吧！",
    pinyin: "Hǎo de, nà wǒmen xīngqīyī jiànmiàn ba!",
    th: "โอเค งั้นพวกเราเจอกันวันจันทร์นะ!",
    expression: "happy"
  }
];

export default function Unit4_4_1({ speakChinese, onComplete, onBack }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [textComplete, setTextComplete] = useState(false);
  const [hp, setHp] = useState(3);
  const [showHistory, setShowHistory] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [historyList, setHistoryList] = useState([]);
  
  // QTE states
  const [qteActive, setQteActive] = useState(false);
  const [qteTimer, setQteTimer] = useState(10);
  const [qteSelected, setQteSelected] = useState(null);
  const [qteAnswered, setQteAnswered] = useState(false);
  
  const timerRef = useRef(null);
  const typeIntervalRef = useRef(null);
  const currentLine = CHAPTER_1_DIALOGUE[currentIdx];

  // Typewriter effect
  useEffect(() => {
    if (!currentLine) return;
    
    setTextComplete(false);
    setTypedText("");
    
    let charIndex = 0;
    const fullText = currentLine.zh;
    
    // Play voice if speaker is Li Hua
    if (currentLine.speaker.includes("ลี่ฮวา")) {
      speakChinese(fullText);
    }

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
  }, [currentIdx, speakChinese]);

  // Handle QTE Trigger
  useEffect(() => {
    if (textComplete && currentLine?.qte) {
      setQteActive(true);
      setQteTimer(currentLine.qte.timeLimit);
      setQteSelected(null);
      setQteAnswered(false);
      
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
    } else {
      setQteActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [textComplete, currentIdx]);

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && textComplete && !currentLine?.qte && currentIdx < CHAPTER_1_DIALOGUE.length - 1) {
      const autoTimer = setTimeout(() => {
        handleNext();
      }, 2500);
      return () => clearTimeout(autoTimer);
    }
  }, [autoPlay, textComplete, currentIdx]);

  const handleNext = () => {
    if (qteActive && !qteAnswered) return; // Must answer QTE
    
    if (currentIdx < CHAPTER_1_DIALOGUE.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Completed Chapter 1!
      onComplete(hp * 2); // Pass points
    }
  };

  const handleBack = () => {
    if (currentIdx > 0 && !qteActive) {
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
    
    if (option !== currentLine.qte.correct) {
      setHp((prev) => Math.max(0, prev - 1));
    }
  };

  const restartChapter = () => {
    setCurrentIdx(0);
    setHp(3);
    setTypedText("");
    setTextComplete(false);
    setQteActive(false);
    setQteAnswered(false);
    setHistoryList([]);
  };

  const getSpritePath = () => {
    if (!currentLine || !currentLine.speaker.includes("ลี่ฮวา")) return null;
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
      <div className="absolute inset-0 bg-cover bg-center transition-all duration-700" style={{ backgroundImage: "url('/assets/bg_campus.png')" }}>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
      </div>

      {/* Top HUD */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5">
        <span className="text-xs font-bold text-gold uppercase tracking-wider">ตอนที่ 1 : วันเรียนกับลี่ฮวา</span>
        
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
          <button
            onClick={() => setAutoPlay(!autoPlay)}
            className={`cursor-pointer rounded px-2.5 py-1 text-[10px] font-bold uppercase transition-all ${autoPlay ? "bg-gold text-slate-950" : "bg-white/10 text-muted hover:text-fg"}`}
          >
            AUTO {autoPlay ? "ON" : "OFF"}
          </button>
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
            style={{ filter: qteActive && !qteAnswered ? "brightness(0.6)" : "none" }}
          />
        )}
      </div>

      {/* QTE Overlay Box */}
      {qteActive && (
        <div className="absolute inset-0 z-30 flex flex-col justify-center items-center p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-slate-900/90 border border-gold/30 rounded-2xl p-6 text-center shadow-2xl">
            <span className="inline-block bg-gold/15 text-gold text-[10px] font-bold uppercase px-2.5 py-1 rounded-md mb-3 border border-gold/20">
              <i className="fas fa-hourglass-half mr-1.5 animate-spin" /> Quick Time Event
            </span>
            <h4 className="text-sm font-semibold text-fg mb-4">{currentLine.qte.question}</h4>

            {/* QTE Timer Bar */}
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-6">
              <div
                className="h-full bg-gradient-to-r from-gold to-vermillion transition-all duration-1000 ease-linear"
                style={{ width: `${(qteTimer / currentLine.qte.timeLimit) * 100}%` }}
              />
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 gap-3">
              {currentLine.qte.options.map((option) => {
                let btnStyle = "bg-white/[0.04] border border-white/10 hover:border-gold/50 text-fg";
                if (qteAnswered) {
                  if (option === currentLine.qte.correct) {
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
                  {qteSelected === currentLine.qte.correct ? (
                    <span className="text-emerald-400 font-bold"><i className="fas fa-check mr-1.5" />ถูกต้อง! ลี่ฮวาชอบใจการตอบของคุณ</span>
                  ) : qteSelected === null ? (
                    <span className="text-vermillion font-bold"><i className="fas fa-clock mr-1.5" />หมดเวลา! ตอบคำถามช้าเกินไป</span>
                  ) : (
                    <span className="text-vermillion font-bold"><i className="fas fa-times mr-1.5" />ผิดพลาด! ลี่ฮวาดูสับสนกับคำตอบนี้</span>
                  )}
                </p>
                <button
                  onClick={() => {
                    setQteActive(false);
                    handleNext();
                  }}
                  className="bg-gold text-slate-950 py-2.5 px-6 rounded-lg text-xs font-bold hover:scale-105 transition-all cursor-pointer"
                >
                  ถัดไป <i className="fas fa-arrow-right ml-1" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Dialog Box Layer */}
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
            {/* Pinyin & Thai (appear when typewriter finished) */}
            {textComplete && !qteActive && (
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
            disabled={currentIdx === 0 || qteActive}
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
          {!qteActive && (
            <button
              onClick={handleNext}
              disabled={!textComplete}
              className="flex items-center gap-1 text-xs font-bold text-gold hover:text-fg disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              {currentIdx === CHAPTER_1_DIALOGUE.length - 1 ? "จบตอน" : "ถัดไป"} <i className="fas fa-angle-right" />
            </button>
          )}
        </div>
      </div>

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
            {historyList.length === 0 && (
              <p className="text-center text-xs text-muted py-20">ยังไม่มีบทสนทนาบันทึกไว้</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
