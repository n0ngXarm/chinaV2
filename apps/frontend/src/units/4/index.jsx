import React, { useState } from "react";
import Unit4_4_1 from "./4.1/index.jsx";
import Unit4_4_2 from "./4.2/index.jsx";
import Unit4_4_3 from "./4.3/index.jsx";

export const unitPageId = 4;

export default function Unit4Page({
  unit,
  copy,
  text,
  language,
  subUnits = [],
  activeSubUnitId = null,
  onSubUnitSelect,
  onBack,
  onProgressUpdate,
  onToast,
  speakChinese,
}) {
  const [chapterScores, setChapterScores] = useState({
    "4.1": null,
    "4.2": null,
    "4.3": null,
  });

  const handleChapterComplete = (chapterId, score) => {
    // Save score
    setChapterScores((prev) => ({
      ...prev,
      [chapterId]: score,
    }));

    // If it's chapter 3 (the last one), mark the entire Unit 4 as completed!
    if (chapterId === "4.3") {
      onProgressUpdate(unit.id, true);
      onToast(language === "th" ? "จบบทเรียนบทที่ 4 สำเร็จภารกิจนัดติวกับลี่ฮวา!" : "Unit 4 Completed! Date set with Li Hua.");
    } else {
      onToast(language === "th" ? `ผ่าน Chapter ${chapterId}! ได้คะแนน ${score} แต้ม` : `Chapter ${chapterId} Cleared! Score: ${score}`);
    }

    // Go back to chapter selection
    onSubUnitSelect(null);
  };

  // Render active chapter
  if (activeSubUnitId === "4.1") {
    return (
      <div className="min-h-screen px-6 pb-20 pt-28">
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => onSubUnitSelect(null)}
            className="group mb-6 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion"
          >
            <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" /> กลับหน้าเลือกตอน
          </button>
          <Unit4_4_1 speakChinese={speakChinese} onComplete={(score) => handleChapterComplete("4.1", score)} onBack={() => onSubUnitSelect(null)} />
        </div>
      </div>
    );
  }

  if (activeSubUnitId === "4.2") {
    return (
      <div className="min-h-screen px-6 pb-20 pt-28">
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => onSubUnitSelect(null)}
            className="group mb-6 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion"
          >
            <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" /> กลับหน้าเลือกตอน
          </button>
          <Unit4_4_2 speakChinese={speakChinese} onComplete={(score) => handleChapterComplete("4.2", score)} onBack={() => onSubUnitSelect(null)} />
        </div>
      </div>
    );
  }

  if (activeSubUnitId === "4.3") {
    return (
      <div className="min-h-screen px-6 pb-20 pt-28">
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => onSubUnitSelect(null)}
            className="group mb-6 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion"
          >
            <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" /> กลับหน้าเลือกตอน
          </button>
          <Unit4_4_3 speakChinese={speakChinese} onComplete={(score) => handleChapterComplete("4.3", score)} onBack={() => onSubUnitSelect(null)} />
        </div>
      </div>
    );
  }

  // Otherwise, render landing/chapter selection page
  return (
    <div className="min-h-screen px-6 pb-20 pt-28 animate-fade-in">
      <div className="mx-auto max-w-5xl">
        {/* Back button */}
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>

        {/* Title */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl font-serif text-2xl font-black" style={{ background: `${unit.color}20`, color: unit.color }}>
              {unit.id}
            </span>
            <span>
              <h1 className="font-serif text-3xl font-black">{copy.title}</h1>
              <p className="text-sm tracking-wider" style={{ color: unit.color }}>
                {copy.subtitle.toUpperCase()}
              </p>
            </span>
          </div>
          <p className="text-sm text-muted">{language === "th" ? "เกมจำลองชีวิตประจำวันและการเรียนรู้เรื่องวันเวลา นัดติวหนังสือกิจกรรมกับ ลี่ฮวา (Li Hua)" : "Storytelling Simulation Game for Time & Dates with Li Hua."}</p>
        </div>

        {/* Chapters selection */}
        <div className="mb-12">
          <h2 className="mb-6 font-serif text-xl font-bold text-fg border-b border-white/10 pb-2">
            <i className="fas fa-book-open mr-2 text-gold" /> เลือกบทเรียน / ตอนที่ต้องการเล่น (Select Chapter)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Chapter 1 */}
            <div className="flex flex-col justify-between p-6 bg-slate-900/50 border border-white/10 rounded-2xl hover:border-gold/30 transition-all shadow-xl">
              <div>
                <span className="text-[10px] font-bold text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/15">CHAPTER 1 (ยูนิต 4.1)</span>
                <h3 className="font-serif text-lg font-bold text-fg mt-3 mb-2">วันเรียนกับลี่ฮวา</h3>
                <p className="text-xs text-muted leading-relaxed mb-4">ฝึกบทสนทนาการทักทายและการระบุวันและสัปดาห์ในรั้วมหาวิทยาลัย พร้อมท้าทายคำถามแบบจับเวลา QTE</p>
                <div className="text-[11px] text-vermillion font-semibold mb-2"><i className="fas fa-tags mr-1" />คำศัพท์: 今天, 明天, 星期</div>
              </div>
              <button
                onClick={() => onSubUnitSelect("4.1")}
                className="w-full mt-4 bg-vermillion text-parchment text-xs font-bold py-2.5 rounded-xl cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {chapterScores["4.1"] !== null ? `เล่นอีกครั้ง (คะแนน: ${chapterScores["4.1"]}/6)` : "เริ่มเล่นตอนที่ 1"}
              </button>
            </div>

            {/* Chapter 2 */}
            <div className="flex flex-col justify-between p-6 bg-slate-900/50 border border-white/10 rounded-2xl hover:border-gold/30 transition-all shadow-xl">
              <div>
                <span className="text-[10px] font-bold text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/15">CHAPTER 2 (ยูนิต 4.2)</span>
                <h3 className="font-serif text-lg font-bold text-fg mt-3 mb-2">ช่วงเวลาผ่อนคลายที่คาเฟ่</h3>
                <p className="text-xs text-muted leading-relaxed mb-4">นัดหมายเวลาเจอกับลี่ฮวาที่ร้านกาแฟอบอุ่น เรียนรู้การบอกชั่วโมงและการตกลงเวลาสำหรับทำโปรเจกต์</p>
                <div className="text-[11px] text-vermillion font-semibold mb-2"><i className="fas fa-tags mr-1" />คำศัพท์: 几点, 见面, 现在</div>
              </div>
              <button
                onClick={() => onSubUnitSelect("4.2")}
                className="w-full mt-4 bg-vermillion text-parchment text-xs font-bold py-2.5 rounded-xl cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {chapterScores["4.2"] !== null ? `เล่นอีกครั้ง (คะแนน: ${chapterScores["4.2"]}/6)` : "เริ่มเล่นตอนที่ 2"}
              </button>
            </div>

            {/* Chapter 3 */}
            <div className="flex flex-col justify-between p-6 bg-slate-900/50 border border-white/10 rounded-2xl hover:border-gold/30 transition-all shadow-xl">
              <div>
                <span className="text-[10px] font-bold text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/15">CHAPTER 3 (ยูนิต 4.3)</span>
                <h3 className="font-serif text-lg font-bold text-fg mt-3 mb-2">บทสรุปนัดหมาย (Boss Challenge)</h3>
                <p className="text-xs text-muted leading-relaxed mb-4">ทดสอบวัดความจำแบบจับเวลาถอยหลัง 5 ข้อรวด เพื่อยืนยันวันเวลาทำโปรเจกต์และลุ้นผลลัพธ์ของภารกิจ</p>
                <div className="text-[11px] text-vermillion font-semibold mb-2"><i className="fas fa-trophy mr-1" />แบบทดสอบท้าทายวันและเวลา</div>
              </div>
              <button
                onClick={() => onSubUnitSelect("4.3")}
                className="w-full mt-4 bg-gold text-slate-950 text-xs font-bold py-2.5 rounded-xl cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {chapterScores["4.3"] !== null ? `เล่นอีกครั้ง (คะแนน: ${chapterScores["4.3"]}/10)` : "เริ่มการท้าทาย"}
              </button>
            </div>
          </div>
        </div>

        {/* Info panel */}
        <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-5 text-xs text-muted/80 leading-relaxed">
          <p className="font-bold text-fg mb-1.5"><i className="fas fa-info-circle mr-1.5 text-gold" /> ข้อแนะนำการเล่น:</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>คลิกที่กล่องข้อความเพื่อดำเนินการต่อ หรือใช้โหมด <strong>AUTO</strong> เพื่อข้ามอัตโนมัติ</li>
            <li>ปุ่ม <strong>LOG</strong> มุมบนขวาช่วยให้สามารถเปิดอ่านประวัติข้อความและคำแปลย้อนหลังได้ทุกเมื่อ</li>
            <li>คำถามแบบจับเวลา (QTE) จะหยุดตัวเลือกอัตโนมัติ และมีเวลากำหนด 10 วินาทีต่อข้อ ตอบให้เร็วและถูกต้องเพื่อรักษาหัวใจพลังชีวิต</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
