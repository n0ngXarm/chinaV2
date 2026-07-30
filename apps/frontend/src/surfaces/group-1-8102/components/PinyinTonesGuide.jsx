import React from "react";

function speakChinese(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export function PinyinTonesGuide() {
  const tones = [
    { tone: "1", symbol: "ā (第一声)", name: "เสียงที่ 1: เสียงสูงยาว (High level)", desc: "ออกเสียงสูงระดับ 5 เสียงเรียบสม่ำเสมอ เช่น mā (妈 แม่)" },
    { tone: "2", symbol: "á (第二声)", name: "เสียงที่ 2: เสียงขึ้นสูง (Rising tone)", desc: "ออกเสียงไต่ระดับจาก 3 ขึ้นไป 5 คล้ายเสียงจัตวาในภาษาไทย เช่น má (麻 ชา)" },
    { tone: "3", symbol: "ǎ (第三声)", name: "เสียงที่ 3: เสียงกดต่ำแล้วขึ้น (Falling-rising)", desc: "ออกเสียงกดต่ำระดับ 2 ลง 1 แล้วขึ้น 4 คล้ายเสียงเอกผสมจัตวา เช่น mǎ (马 ม้า)" },
    { tone: "4", symbol: "à (第四声)", name: "เสียงที่ 4: เสียงตกกระแทก (High-falling)", desc: "ออกเสียงกระแทกลงจากระดับ 5 ลง 1 คล้ายเสียงโทในภาษาไทย เช่น mà (骂 ด่า)" },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="rounded-xl border border-[#d85b47]/30 bg-[#fffdf9] p-6 shadow-xs">
        <h3 className="font-serif text-xl font-medium text-[#2b241c] mb-2">
          ระบบเสียงวรรณยุกต์ภาษาจีน 4 เสียง (四声 - Sì shēng)
        </h3>
        <p className="text-sm text-[#7c7264] leading-relaxed mb-6">
          วรรณยุกต์ในภาษาจีนช่วยเปลี่ยนความหมายของคำอย่างสิ้นเชิง การฝึกออกเสียงทั้ง 4 เสียงให้แม่นยำจึงเป็นพื้นฐานสำคัญที่สุดในภาษาจีน
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {tones.map((pt, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[#e7dfd0] bg-[#faf7f1] p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif text-2xl font-bold text-[#d85b47]">
                    {pt.symbol}
                  </span>
                  <span className="text-xs font-bold text-[#2b241c] uppercase tracking-wider">
                    Tone {pt.tone}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-[#2b241c] mb-1">{pt.name}</h4>
                <p className="text-xs text-[#7c7264] leading-relaxed">{pt.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => speakChinese(pt.symbol.split(" ")[0])}
                className="mt-4 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#d85b47]/40 bg-[#fffdf9] py-1.5 text-xs font-medium text-[#d85b47] hover:bg-[#d85b47] hover:text-[#fdfbf6] transition-all"
              >
                <i className="fas fa-volume-high"></i> ลองฟังเสียงตัวอย่าง
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
