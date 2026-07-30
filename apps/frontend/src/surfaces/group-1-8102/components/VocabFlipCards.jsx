import React, { useState } from "react";

function speakChinese(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export function VocabFlipCards({ vocabulary = [] }) {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCardFlip = (char) => {
    setFlippedCards((prev) => ({ ...prev, [char]: !prev[char] }));
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {vocabulary.map((item) => {
        const isFlipped = flippedCards[item.char];
        return (
          <div
            key={item.char}
            onClick={() => toggleCardFlip(item.char)}
            className="group relative h-[190px] cursor-pointer perspective-1000"
          >
            <div
              className={`relative h-full w-full rounded-xl border border-[#e7dfd0] bg-[#fffdf9] p-5 shadow-xs transition-all duration-500 transform-style-3d ${
                isFlipped
                  ? "rotate-y-180 border-[#d85b47] bg-[#fffdf9]"
                  : "hover:border-[#d85b47]/60 hover:shadow-sm"
              }`}
            >
              {/* FRONT FACE */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-5 backface-hidden">
                <span className="absolute top-3 right-3 rounded bg-[#f2ecdd] px-2 py-0.5 text-[10px] font-semibold text-[#d85b47]">
                  {item.level || "HSK1"}
                </span>
                <span className="font-serif text-4xl font-bold text-[#2b241c] mb-1">
                  {item.char}
                </span>
                <span className="text-sm font-medium text-[#d85b47] mb-3">
                  {item.pinyin}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(item.char);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d85b47]/40 bg-[#d85b47]/10 px-3 py-1 text-xs font-medium text-[#d85b47] transition-all hover:bg-[#d85b47] hover:text-[#fdfbf6]"
                >
                  <i className="fas fa-volume-high"></i> ฟังเสียง
                </button>
                <span className="absolute bottom-2 text-[10px] text-[#7c7264]/60">
                  แตะเพื่อพลิกดูความหมาย
                </span>
              </div>

              {/* BACK FACE */}
              <div className="absolute inset-0 flex flex-col justify-between p-5 rotate-y-180 backface-hidden bg-[#fffdf9] rounded-xl">
                <div className="flex items-center justify-between border-b border-[#e7dfd0] pb-2">
                  <span className="font-serif text-lg font-bold text-[#d85b47]">
                    {item.char}
                  </span>
                  <span className="text-xs text-[#7c7264]">{item.pinyin}</span>
                </div>
                <div className="my-auto text-center">
                  <span className="text-xs uppercase tracking-wider text-[#7c7264] block mb-1">
                    ความหมาย
                  </span>
                  <span className="text-base font-semibold text-[#2b241c]">
                    {item.meaning}
                  </span>
                  {item.note && (
                    <p className="mt-2 text-[11px] text-[#7c7264] italic">
                      "{item.note}"
                    </p>
                  )}
                </div>
                <span className="text-center text-[10px] text-[#7c7264]/60">
                  แตะเพื่อกลับหน้าหลัก
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
