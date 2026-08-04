import { useEffect, useMemo, useRef, useState } from "react";

import { playChineseTTS, playSynthSound } from "../../../shared/features/games/gameSound.js";

export function Hsk2Lesson6Game({ words = [], onExit }) {
  const [currentStage, setCurrentStage] = useState(1); // ด่าน 1 ถึง 5
  const [stageCompleted, setStageCompleted] = useState(false); // แสดงหน้าต่างผ่านด่านย่อย
  const [gameCompleted, setGameCompleted] = useState(false); // จบเกมทั้งหมด
  const [score, setScore] = useState(0);

  // คำศัพท์หลัก 6 คำ
  const baseWords = useMemo(() => {
    return [
      { hanzi: "生日", pinyin: "shēngrì", thai: "วันเกิด", emoji: "📅", example: "祝你生日快乐！" },
      { hanzi: "快乐", pinyin: "kuàilè", thai: "มีความสุข", emoji: "😊", example: "祝大家天天快乐。" },
      { hanzi: "送", pinyin: "sòng", thai: "ให้ / มอบ / ส่ง", emoji: "🤝", example: "我送她一个生日蛋糕。" },
      { hanzi: "礼物", pinyin: "lǐwù", thai: "ของขวัญ", emoji: "🎁", example: "这是我送给你的新生日礼物。" },
      { hanzi: "蛋糕", pinyin: "dàngāo", thai: "เค้ก", emoji: "🎂", example: "生日蛋糕真好吃。" },
      { hanzi: "祝", pinyin: "zhù", thai: "ขอให้ / อวยพร", emoji: "🌟", example: "祝你身体健康。" }
    ];
  }, []);

  // ข้อมูลสำหรับด่านต่าง ๆ
  const stageData = useMemo(() => {
    return {
      1: {
        title: "ด่าน 1: โยงเส้นศัพท์ & คำแปล (พื้นฐาน) 📅",
        hint: "โยงเส้นจับคู่ตัวอักษรจีน (ฝั่งซ้าย) กับความหมายภาษาไทย (ฝั่งขวา)",
        left: baseWords.map(w => ({ id: w.hanzi, text: w.hanzi, subtext: w.pinyin, original: w })),
        right: baseWords.map(w => ({ id: w.hanzi, text: w.thai, original: w }))
      },
      2: {
        title: "ด่าน 2: โยงเส้นรูปภาพประกอบบทเรียน 🖼️",
        hint: "โยงเส้นจับคู่ภาพเหตุการณ์ (ฝั่งซ้าย) กับตัวอักษรจีนและคำพินอิน (ฝั่งขวา)",
        left: baseWords.map(w => ({ id: w.hanzi, text: w.emoji, isImage: true, original: w })),
        right: baseWords.map(w => ({ id: w.hanzi, text: w.hanzi, subtext: w.pinyin, original: w }))
      },
      3: {
        title: "ด่าน 3: โยงเส้นฟังเสียงสัญญาน (Listening) 🔊",
        hint: "คลิกปุ่มไอคอนลำโพงฝั่งซ้ายเพื่อฟังเสียง จากนั้นโยงเส้นกับความหมายฝั่งขวาให้ถูกต้อง",
        left: baseWords.map(w => ({ id: w.hanzi, text: "🔊", isAudio: true, voiceText: w.hanzi, original: w })),
        right: baseWords.map(w => ({ id: w.hanzi, text: w.thai, subtext: w.pinyin, original: w }))
      },
      4: {
        title: "ด่าน 4: โยงเส้นทักษะสร้างประโยควันเกิด 💬",
        hint: "จับคู่ประโยคภาษาจีนแสนสนุกฝั่งซ้าย กับคำแปลภาษาไทยให้สมบูรณ์",
        left: [
          { id: "s1", text: "祝你生日快乐！", subtext: "zhù nǐ shēngrì kuàilè!" },
          { id: "s2", text: "生日蛋糕真好吃。", subtext: "shēngrì dàngāo zhēn hǎochī." },
          { id: "s3", text: "我送她一个生日蛋糕。", subtext: "wǒ sòng tā yí ge shēngrì dàngāo." },
          { id: "s4", text: "这是我送给你的新生日礼物。", subtext: "zhè shì wǒ sòng gěi nǐ de xīn shēngrì lǐwù." }
        ],
        right: [
          { id: "s1", text: "ขอให้คุณมีความสุขในวันเกิด!" },
          { id: "s2", text: "เค้กวันเกิดอร่อยจริงๆ" },
          { id: "s3", text: "ฉันมอบเค้กวันเกิดให้เธอหนึ่งก้อน" },
          { id: "s4", text: "นี่คือของขวัญวันเกิดชิ้นใหม่ที่ฉันให้เธอ" }
        ]
      },
      5: {
        title: "ด่าน 5: จับคู่ปาร์ตี้วันเกิดบอสสุดท้าย! 🎂🔥",
        hint: "ฉลองวันเกิดเสี่ยวเสวี่ย! จับคู่ภาพองค์ประกอบงานฉลองฝั่งซ้าย กับคำจีนและพินอินฝั่งขวา",
        left: [
          { id: "b1", text: "🥳", isImage: true },
          { id: "b2", text: "🕯️", isImage: true },
          { id: "b3", text: "🍷", isImage: true },
          { id: "b4", text: "🎵", isImage: true },
          { id: "b5", text: "🍰", isImage: true }
        ],
        right: [
          { id: "b1", text: "聚会", subtext: "jùhuì (ปาร์ตี้)" },
          { id: "b2", text: "蜡烛", subtext: "làzhú (เทียน)" },
          { id: "b3", text: "饮料", subtext: "yǐnliào (เครื่องดื่ม)" },
          { id: "b4", text: "歌", subtext: "gē (เพลง)" },
          { id: "b5", text: "蛋糕", subtext: "dàngāo (เค้ก)" }
        ]
      }
    };
  }, [baseWords]);

  const currentStageInfo = useMemo(() => stageData[currentStage], [currentStage, stageData]);

  // สเตตการโยงเส้นของการจับคู่ด่านปัจจุบัน
  const [leftItems, setLeftItems] = useState([]);
  const [rightItems, setRightItems] = useState([]);
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [failedPair, setFailedPair] = useState(null);

  // สำหรับวาดเส้นโยง SVG
  const containerRef = useRef(null);
  const leftRefs = useRef({});
  const rightRefs = useRef({});
  const [coords, setCoords] = useState([]);

  // โหลดด่านใหม่เมื่อเปลี่ยน stage
  useEffect(() => {
    if (!currentStageInfo) return;

    // สับตำแหน่ง
    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

    setLeftItems(shuffle(currentStageInfo.left));
    setRightItems(shuffle(currentStageInfo.right));
    setMatchedPairs([]);
    setSelectedLeft(null);
    setSelectedRight(null);
    setFailedPair(null);
    setStageCompleted(false);
  }, [currentStage, currentStageInfo]);

  // คำนวณพิกัดเพื่อเชื่อมโยงเส้น SVG
  const updateCoords = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const newCoords = [];

    // เส้นของคู่ที่จับสำเร็จแล้ว
    matchedPairs.forEach((pair) => {
      const leftEl = leftRefs.current[pair.leftId];
      const rightEl = rightRefs.current[pair.rightId];
      if (leftEl && rightEl) {
        const leftRect = leftEl.getBoundingClientRect();
        const rightRect = rightEl.getBoundingClientRect();
        newCoords.push({
          x1: leftRect.right - containerRect.left,
          y1: leftRect.top - containerRect.top + leftRect.height / 2,
          x2: rightRect.left - containerRect.left,
          y2: rightRect.top - containerRect.top + rightRect.height / 2,
          status: "success"
        });
      }
    });

    // เส้นของคู่ที่กดผิด
    if (failedPair) {
      const leftEl = leftRefs.current[failedPair.leftId];
      const rightEl = rightRefs.current[failedPair.rightId];
      if (leftEl && rightEl) {
        const leftRect = leftEl.getBoundingClientRect();
        const rightRect = rightEl.getBoundingClientRect();
        newCoords.push({
          x1: leftRect.right - containerRect.left,
          y1: leftRect.top - containerRect.top + leftRect.height / 2,
          x2: rightRect.left - containerRect.left,
          y2: rightRect.top - containerRect.top + rightRect.height / 2,
          status: "fail"
        });
      }
    }

    // เส้นตอนกำลังเลือก
    if (selectedLeft && selectedRight) {
      const leftEl = leftRefs.current[selectedLeft.id];
      const rightEl = rightRefs.current[selectedRight.id];
      if (leftEl && rightEl) {
        const leftRect = leftEl.getBoundingClientRect();
        const rightRect = rightEl.getBoundingClientRect();
        newCoords.push({
          x1: leftRect.right - containerRect.left,
          y1: leftRect.top - containerRect.top + leftRect.height / 2,
          x2: rightRect.left - containerRect.left,
          y2: rightRect.top - containerRect.top + rightRect.height / 2,
          status: "connecting"
        });
      }
    }

    setCoords(newCoords);
  };

  useEffect(() => {
    updateCoords();
    window.addEventListener("resize", updateCoords);
    return () => window.removeEventListener("resize", updateCoords);
  }, [matchedPairs, failedPair, selectedLeft, selectedRight, leftItems, rightItems]);

  // การคลิกการ์ดฝั่งซ้าย
  const handleLeftClick = (item) => {
    if (stageCompleted || gameCompleted || matchedPairs.some(p => p.leftId === item.id)) return;
    playSynthSound("flip");
    
    // ถ้าคลิกไอคอนลำโพงเสียงในด่าน 3 ให้ส่งเสียงพูดด้วย
    if (item.isAudio && item.voiceText) {
      playChineseTTS(item.voiceText);
    }
    
    setSelectedLeft(item);
    setFailedPair(null);
  };

  // การคลิกการ์ดฝั่งขวา
  const handleRightClick = (item) => {
    if (stageCompleted || gameCompleted || matchedPairs.some(p => p.rightId === item.id)) return;
    playSynthSound("flip");
    setSelectedRight(item);
    setFailedPair(null);
  };

  // เช็คคำตอบเมื่อเลือกครบคู่
  useEffect(() => {
    if (selectedLeft && selectedRight) {
      const isCorrect = selectedLeft.id === selectedRight.id;

      if (isCorrect) {
        // จับถูก
        playSynthSound("correct");
        
        // ส่งเสียงอ่านถ้าเป็นด่านคำศัพท์
        if (selectedLeft.original && selectedLeft.original.hanzi) {
          playChineseTTS(selectedLeft.original.hanzi);
        } else if (selectedLeft.id.startsWith("s")) {
          // ด่านประโยค
          playChineseTTS(selectedLeft.text);
        }

        const newPairs = [...matchedPairs, { leftId: selectedLeft.id, rightId: selectedRight.id }];
        setMatchedPairs(newPairs);
        setScore((s) => s + 10);

        setSelectedLeft(null);
        setSelectedRight(null);

        // เช็คว่าผ่านด่านย่อยนี้หรือยัง
        if (newPairs.length === currentStageInfo.left.length) {
          setTimeout(() => {
            playSynthSound("win");
            if (currentStage === 5) {
              setGameCompleted(true);
            } else {
              setStageCompleted(true);
            }
          }, 600);
        }
      } else {
        // จับผิด
        playSynthSound("wrong");
        setFailedPair({ leftId: selectedLeft.id, rightId: selectedRight.id });
        setSelectedLeft(null);
        setSelectedRight(null);

        setTimeout(() => {
          setFailedPair(null);
        }, 800);
      }
    }
  }, [selectedLeft, selectedRight, matchedPairs, currentStage, currentStageInfo]);

  // ฟังก์ชันลุยต่อด่านถัดไป
  const handleNextStage = () => {
    if (currentStage < 5) {
      setCurrentStage((prev) => prev + 1);
      setStageCompleted(false);
    }
  };

  return (
    <article className="l6-adventure-wrapper max-w-4xl mx-auto my-6 px-4">
      {/* ส่วนหัวแสดงผลความคืบหน้า 5 ด่าน */}
      <div className="l6-stage-map flex justify-between items-center bg-white shadow-md p-4 rounded-2xl mb-6 border border-gray-100">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">แผนผังด่าน:</span>
        <div className="flex items-center gap-1.5 sm:gap-3 flex-1 justify-center">
          {[1, 2, 3, 4, 5].map((sNum) => {
            let stepClass = "bg-gray-100 text-gray-400 border-gray-200";
            if (currentStage === sNum) {
              stepClass = "bg-yellow-500 text-white border-yellow-600 scale-110 shadow-md animate-pulse";
            } else if (currentStage > sNum) {
              stepClass = "bg-green-500 text-white border-green-600";
            }
            return (
              <div key={sNum} className="flex items-center">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm ${stepClass}`}>
                  {sNum}
                </div>
                {sNum < 5 && <div className={`h-1 w-4 sm:w-10 ${currentStage > sNum ? "bg-green-400" : "bg-gray-200"}`} />}
              </div>
            );
          })}
        </div>
        <div className="text-xs font-bold text-gray-500">ด่านปัจจุบัน: {currentStage}/5</div>
      </div>

      {!gameCompleted ? (
        !stageCompleted ? (
          /* หน้าจอเล่นเกมปกติ */
          <div className="l6-adventure-card l6-matching-game-card">
            <header className="l6-card-header flex justify-between items-center pb-4 border-b border-gray-200">
              <div>
                <span className="l6-tag is-matching text-xs font-bold text-yellow-600 tracking-wider">HSK 2 · LESSON 6</span>
                <h2 className="text-xl font-bold text-gray-800">{currentStageInfo?.title}</h2>
              </div>
              <div className="l6-stage-score px-3 py-1 bg-yellow-50 border border-yellow-300 text-yellow-600 font-bold rounded-lg">
                คะแนนรวม: {score}
              </div>
            </header>

            <p className="l6-question-hint text-center text-gray-500 my-2">
              {currentStageInfo?.hint}
            </p>

            {/* ตารางจับคู่ โยงเส้น */}
            <div ref={containerRef} className="l6-matching-grid-container relative grid grid-cols-12 gap-4 py-6">
              {/* SVG วาดเส้น */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" aria-hidden="true">
                {coords.map((line, idx) => {
                  let strokeColor = "rgba(199, 150, 70, 0.6)";
                  let strokeDash = "5,5";
                  if (line.status === "success") {
                    strokeColor = "#10b981";
                    strokeDash = "none";
                  } else if (line.status === "fail") {
                    strokeColor = "#ef4444";
                    strokeDash = "none";
                  }

                  return (
                    <g key={idx}>
                      <line
                        x1={line.x1}
                        y1={line.y1}
                        x2={line.x2}
                        y2={line.y2}
                        stroke={strokeColor}
                        strokeWidth={line.status === "connecting" ? "4" : "8"}
                        strokeLinecap="round"
                        opacity={line.status === "connecting" ? "0.3" : "0.2"}
                      />
                      <line
                        x1={line.x1}
                        y1={line.y1}
                        x2={line.x2}
                        y2={line.y2}
                        stroke={strokeColor}
                        strokeWidth={line.status === "connecting" ? "2.5" : "4"}
                        strokeDasharray={strokeDash}
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* ฝั่งซ้าย */}
              <div className="col-span-5 flex flex-col gap-4 z-20">
                <h3 className="text-center font-bold text-gray-400 text-sm mb-1 uppercase tracking-wider">โจทย์ฝั่งซ้าย</h3>
                {leftItems.map((item) => {
                  const isSelected = selectedLeft?.id === item.id;
                  const isMatched = matchedPairs.some((p) => p.leftId === item.id);
                  const isFailed = failedPair?.leftId === item.id;

                  let stateClass = "";
                  if (isMatched) stateClass = "is-correct";
                  else if (isFailed) stateClass = "is-wrong";
                  else if (isSelected) stateClass = "is-selected";

                  return (
                    <button
                      type="button"
                      key={item.id}
                      ref={(el) => (leftRefs.current[item.id] = el)}
                      className={`l6-matching-btn left-side ${stateClass} ${item.isImage ? "text-4xl py-6" : ""}`}
                      onClick={() => handleLeftClick(item)}
                      disabled={isMatched}
                    >
                      <div className="flex flex-col items-center">
                        <span className={`${item.isImage ? "text-5xl" : "text-xl"} font-bold text-gray-800 tracking-wide`}>
                          {item.text}
                        </span>
                        {item.subtext && (
                          <span className="text-xs text-gray-400 font-normal mt-0.5">{item.subtext}</span>
                        )}
                      </div>
                      <div className="l6-anchor-dot right-anchor" />
                    </button>
                  );
                })}
              </div>

              <div className="col-span-2 pointer-events-none" />

              {/* ฝั่งขวา */}
              <div className="col-span-5 flex flex-col gap-4 z-20">
                <h3 className="text-center font-bold text-gray-400 text-sm mb-1 uppercase tracking-wider">คำเลือกฝั่งขวา</h3>
                {rightItems.map((item) => {
                  const isSelected = selectedRight?.id === item.id;
                  const isMatched = matchedPairs.some((p) => p.rightId === item.id);
                  const isFailed = failedPair?.rightId === item.id;

                  let stateClass = "";
                  if (isMatched) stateClass = "is-correct";
                  else if (isFailed) stateClass = "is-wrong";
                  else if (isSelected) stateClass = "is-selected";

                  return (
                    <button
                      type="button"
                      key={item.id}
                      ref={(el) => (rightRefs.current[item.id] = el)}
                      className={`l6-matching-btn right-side ${stateClass}`}
                      onClick={() => handleRightClick(item)}
                      disabled={isMatched}
                    >
                      <div className="l6-anchor-dot left-anchor" />
                      <div className="flex flex-col items-center text-center">
                        <span className="text-base font-bold text-gray-700">{item.text}</span>
                        {item.subtext && (
                          <span className="text-xs text-yellow-600 font-semibold mt-0.5 tracking-wide">
                            {item.subtext}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <footer className="l6-card-footer border-t border-gray-200 pt-4 mt-4 flex flex-col gap-3">
              <div className="flex justify-between items-center w-full gap-4">
                {currentStage > 1 ? (
                  <button 
                    type="button" 
                    className="g2-btn g2-btn-ghost py-1.5 px-3 text-xs flex-1"
                    onClick={() => {
                      playSynthSound("flip");
                      setCurrentStage((s) => s - 1);
                    }}
                  >
                    ⏮️ ด่านก่อนหน้า
                  </button>
                ) : (
                  <div className="flex-1" />
                )}
                
                {currentStage < 5 ? (
                  <button 
                    type="button" 
                    className="g2-btn g2-btn-primary py-1.5 px-3 text-xs flex-1"
                    onClick={() => {
                      playSynthSound("flip");
                      setCurrentStage((s) => s + 1);
                    }}
                  >
                    ด่านถัดไป ⏭️
                  </button>
                ) : (
                  <div className="flex-1" />
                )}
              </div>
              
              <div className="flex justify-between items-center w-full text-xs text-gray-400 mt-1">
                <button type="button" className="text-gray-400 hover:text-gray-600 underline" onClick={onExit}>
                  ยอมแพ้และกลับหน้าหลัก
                </button>
                <div>
                  ด่าน {currentStage}/5 · จับคู่สำเร็จ: {matchedPairs.length} / {currentStageInfo?.left?.length} คู่
                </div>
              </div>
            </footer>
          </div>
        ) : (
          /* หน้าจอผ่านด่านย่อย (Stage Transition Modal Card) */
          <div className="l6-adventure-card text-center p-8 border-2 border-yellow-400 bg-white rounded-3xl shadow-xl max-w-md mx-auto my-12 animate-fade-in">
            <span className="text-5xl">⭐🏆⭐</span>
            <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-2">ยินดีด้วยคุณผ่านด่าน {currentStage}!</h2>
            <p className="text-gray-500 text-sm mb-6">
              คุณผ่านภารกิจด่านจับคู่โยงเส้นและสะสมคะแนนเพิ่มขึ้นได้ยอดเยี่ยมมาก! มาเตรียมพร้อมผจญภัยต่อในด่านถัดไปกันเลยครับ
            </p>
            <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-200 mb-6 flex justify-around items-center">
              <div>
                <span className="block text-xs text-gray-400 font-bold uppercase">คะแนนด่านนี้</span>
                <strong className="text-2xl text-yellow-600 font-extrabold">+60</strong>
              </div>
              <div className="h-8 w-px bg-yellow-200" />
              <div>
                <span className="block text-xs text-gray-400 font-bold uppercase">คะแนนสะสม</span>
                <strong className="text-2xl text-yellow-600 font-extrabold">{score}</strong>
              </div>
            </div>
            
            <div className="flex gap-4 w-full">
              {currentStage > 1 && (
                <button 
                  type="button" 
                  className="g2-btn g2-btn-ghost flex-1 py-3 text-sm" 
                  onClick={() => {
                    playSynthSound("flip");
                    setCurrentStage((s) => s - 1);
                  }}
                >
                  ⏮️ ด่านก่อนหน้า
                </button>
              )}
              <button 
                type="button" 
                className="g2-btn g2-btn-primary flex-1 py-3 text-lg font-bold shadow-md hover:shadow-lg transition" 
                onClick={handleNextStage}
              >
                เข้าสู่ด่าน {currentStage + 1} →
              </button>
            </div>
          </div>
        )
      ) : (
        /* หน้าจอฉลองชัยชนะสูงสุด Victory */
        <div className="l6-adventure-card is-victory text-center p-8 relative overflow-hidden">
          <div className="l6-confetti-wrap">
            <span className="l6-confetti">🎉</span>
            <span className="l6-confetti">🎊</span>
            <span className="l6-confetti">🧁</span>
            <span className="l6-confetti">🎈</span>
            <span className="l6-confetti">🎁</span>
          </div>
          <div className="l6-big-cake-art animate-bounce text-7xl my-4 relative">
            🎂
            <div className="l6-candle-flame">🔥</div>
          </div>
          <span className="l6-adventure-kicker text-xs font-bold text-yellow-600 tracking-widest uppercase">ALL 5 STAGES COMPLETED</span>
          <h1 className="l6-victory-headline text-3xl font-extrabold text-gray-800 my-2">ฉลองความสำเร็จงานวันเกิดเสี่ยวเสวี่ย!</h1>
          <h2 className="l6-victory-chinese text-2xl font-bold text-yellow-600 my-1">祝小雪生日快乐，天天幸福！</h2>
          <p className="l6-victory-desc text-gray-500 max-w-lg mx-auto my-4 leading-relaxed">
            สุดยอดและสมบูรณ์แบบที่สุด! คุณเล่นผ่านด่านโยงเส้นจับคู่คำศัพท์วันเกิดทั้ง 5 ด่าน ครบถ้วนตามมาตรฐาน HSK2 ยืนยันพินอิน ตัวจีน ภาพประกอบ และประโยคได้แม่นยำอย่างยิ่ง!
          </p>
          <div className="l6-final-score-box flex flex-col items-center justify-center border-2 border-yellow-400 bg-white shadow-lg p-6 rounded-2xl max-w-xs mx-auto mb-6">
            <span className="text-xs font-bold text-gray-400 tracking-wider">คะแนนรวมสูงสุด</span>
            <strong className="text-4xl font-extrabold text-yellow-500 mt-1">{score} / 270</strong>
          </div>
          <div className="l6-btn-group flex justify-center gap-4">
            <button 
              type="button" 
              className="g2-btn g2-btn-primary" 
              onClick={() => {
                playSynthSound("correct");
                setCurrentStage(1);
                setScore(0);
                setMatchedPairs([]);
                setSelectedLeft(null);
                setSelectedRight(null);
                setFailedPair(null);
                setGameCompleted(false);
                setStageCompleted(false);
              }}
            >
              เริ่มต้นผจญภัยอีกครั้ง 🔄
            </button>
            <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>
              ← กลับไปยังพอร์ทัลหลัก
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

export default Hsk2Lesson6Game;
