import React, { useState } from "react";
import {
  BookOpen,
  ArrowLeft,
  MessageSquare,
  Volume2,
  CheckCircle2,
  Sparkles,
  Flame,
  Award,
  RefreshCw
} from "../../../ui/icon/index.jsx";

// Assets path for Lesson 1 using Vite's dynamic asset URL resolution
const getAssetPath = (filename) => {
  try {
    return new URL(`../../../../doc/HSK1/lesson-01/assets/vocabulary/${filename}`, import.meta.url).href;
  } catch (e) {
    return `/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/${filename}`;
  }
};

// 20 Vocabulary List with Unsplash Fallbacks
const VOCABULARY_DATA = [
  { id: "cha", word: "茶", pinyin: "chá", th: "ชา", en: "Tea", file: "cha.png", fallback: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop&q=80" },
  { id: "gou", word: "狗", pinyin: "gǒu", th: "สุนัข", en: "Dog", file: "gou.png", fallback: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&auto=format&fit=crop&q=80" },
  { id: "mao", word: "猫", pinyin: "māo", th: "แมว", en: "Cat", file: "mao.png", fallback: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80" },
  { id: "cai", word: "菜", pinyin: "cài", th: "ผัก / อาหาร", en: "Dish / Vegetable", file: "cai.png", fallback: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&auto=format&fit=crop&q=80" },
  { id: "beizi", word: "杯子", pinyin: "bēizi", th: "แก้วน้ำ", en: "Cup / Glass", file: "beizi.png", fallback: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&auto=format&fit=crop&q=80" },
  { id: "xuesheng", word: "学生", pinyin: "xuéshēng", th: "นักเรียน", en: "Student", file: "xuesheng.png", fallback: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&auto=format&fit=crop&q=80" },
  { id: "laoshi", word: "老师", pinyin: "lǎoshī", th: "ครู", en: "Teacher", file: "laoshi.png", fallback: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&auto=format&fit=crop&q=80" },
  { id: "jidan", word: "鸡蛋", pinyin: "jīdàn", th: "ไข่ไก่", en: "Egg", file: "jidan.png", fallback: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&auto=format&fit=crop&q=80" },
  { id: "kou", word: "口", pinyin: "kǒu", th: "ปาก", en: "Mouth", file: "kou.png", fallback: "https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?w=400&auto=format&fit=crop&q=80" },
  { id: "fan", word: "饭", pinyin: "fàn", th: "ข้าว / อาหาร", en: "Rice / Meal", file: "fan.png", fallback: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400&auto=format&fit=crop&q=80" },
  { id: "he", word: "喝", pinyin: "hē", th: "ดื่ม", en: "Drink", file: "he.png", fallback: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=format&fit=crop&q=80" },
  { id: "er", word: "二", pinyin: "èr", th: "สอง (2)", en: "Two", file: "er.png", fallback: "https://images.unsplash.com/photo-1595878715977-2e8f8df18ea8?w=400&auto=format&fit=crop&q=80" },
  { id: "ni_hao", word: "你好", pinyin: "nǐ hǎo", th: "สวัสดี", en: "Hello", file: "ni_hao.png", fallback: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&auto=format&fit=crop&q=80" },
  { id: "pengyou", word: "朋友", pinyin: "péngyou", th: "เพื่อน", en: "Friend", file: "pengyou.png", fallback: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&auto=format&fit=crop&q=80" },
  { id: "mianbao", word: "面包", pinyin: "miànbāo", th: "ขนมปัง", en: "Bread", file: "mianbao.png", fallback: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=80" },
  { id: "meimei", word: "妹妹", pinyin: "mèimei", th: "น้องสาว", en: "Younger Sister", file: "meimei.png", fallback: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80" },
  { id: "fangjian", word: "房间", pinyin: "fángjiān", th: "ห้อง", en: "Room", file: "fangjian.png", fallback: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&auto=format&fit=crop&q=80" },
  { id: "baitian", word: "白天", pinyin: "báitiān", th: "กลางวัน", en: "Daytime", file: "baitian.png", fallback: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&auto=format&fit=crop&q=80" },
  { id: "fandian", word: "饭店", pinyin: "fàndiàn", th: "ร้านอาหาร / โรงแรม", en: "Restaurant", file: "fandian.png", fallback: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&auto=format&fit=crop&q=80" },
  { id: "diannao", word: "电脑", pinyin: "diànnǎo", th: "คอมพิวเตอร์", en: "Computer", file: "diannao.png", fallback: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&auto=format&fit=crop&q=80" }
];

export function SubjectL01({ onBack }) {
  // Speech Synthesis Helper
  const speak = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  // State for Image Fallbacks
  const [imgErrors, setImgErrors] = useState({});
  const handleImageError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  // State for Flip Cards
  const [flippedCards, setFlippedCards] = useState({});
  const toggleFlip = (id) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // State for Dialogues Toggle
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  // States for Interactive Exercises Scores
  const [ex1Answer, setEx1Answer] = useState(null); // Syllable concept check
  const [ex2TargetTone] = useState("kě"); // Tone ear training
  const [ex2Answer, setEx2Answer] = useState(null);
  const [ex3Answer, setEx3Answer] = useState(null); // Vocab matcher
  const [ex4Answer, setEx4Answer] = useState(null); // Dialogue situation check

  // Calculate Total Score
  const totalScore =
    (ex1Answer === true ? 1 : 0) +
    (ex2Answer === true ? 1 : 0) +
    (ex3Answer === true ? 1 : 0) +
    (ex4Answer === true ? 1 : 0);

  const resetAllExercises = () => {
    setEx1Answer(null);
    setEx2Answer(null);
    setEx3Answer(null);
    setEx4Answer(null);
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-4xl mx-auto pb-16 px-2 sm:px-4">
      {/* Navigation Header */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-bold text-[var(--gold)] hover:bg-[var(--control-hover)] transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          กลับสู่รายการบทเรียน HSK 1
        </button>
      )}

      {/* Hero Banner */}
      <header className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/60 via-[var(--card)] to-[var(--card)] p-6 sm:p-10 backdrop-blur-xl shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-red-500/20 px-3.5 py-1 text-xs font-black text-red-400 border border-red-500/30">
              HSK 1 · Lesson 01
            </span>
            <span className="rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-400 border border-amber-500/20 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" /> Learn & Play Interactive Mode
            </span>
          </div>
          <div className="flex items-center gap-2 bg-red-950/40 px-4 py-1.5 rounded-2xl border border-red-500/20 text-xs font-bold text-amber-300">
            <Flame className="h-4 w-4 text-red-400" />
            คะแนนสะสม: <span className="text-base font-black text-amber-400">{totalScore}/4</span>
          </div>
        </div>

        <div>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--fg)] tracking-tight">
            AI 小语，你好！
          </h1>
          <p className="text-sm sm:text-base font-bold text-[var(--gold)] mt-1">
            AI Xiǎoyǔ, nǐ hǎo! (สวัสดี AI เสี่ยวอวี่!)
          </p>
        </div>

        <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
          เรียนรู้ระบบสัทอักษรจีน (Pinyin) การออกเสียงวรรณยุกต์ 4 เสียง คำศัพท์ประกอบภาพ 20 คำ และบทสนทนาทักทายพื้นฐาน พร้อมลุยแบบฝึกหัดทบทวนในแต่ละส่วน!
        </p>
      </header>

      {/* ==========================================
          ส่วนที่ 1: เกริ่นนำและพยางค์ (Syllables Intro)
          ========================================== */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-md">
        <div className="flex items-center gap-3 border-b border-[var(--border)] pb-4">
          <div className="p-3 rounded-2xl bg-red-500/10 text-red-500">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-[var(--fg)]">
              ส่วนที่ 1: โครงสร้างพยางค์จีน (Chinese Syllables)
            </h2>
            <p className="text-xs text-[var(--muted)]">
              อักษรจีน 1 ตัว ออกเสียงเป็น 1 พยางค์ ประกอบด้วย 3 ส่วนหลัก
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[var(--control-bg)] p-4 border border-[var(--border)] space-y-1">
            <span className="text-xs font-bold text-red-400">1. 声母 (Initials)</span>
            <h3 className="text-lg font-black text-[var(--fg)]">พยัญชนะต้น</h3>
            <p className="text-xs text-[var(--muted)]">เช่น b, p, m, f, d, t, n, l, g, k, h</p>
          </div>
          <div className="rounded-2xl bg-[var(--control-bg)] p-4 border border-[var(--border)] space-y-1">
            <span className="text-xs font-bold text-amber-400">2. 韵母 (Finals)</span>
            <h3 className="text-lg font-black text-[var(--fg)]">สระ</h3>
            <p className="text-xs text-[var(--muted)]">เช่น a, o, e, i, u, er, ai, ei, ao</p>
          </div>
          <div className="rounded-2xl bg-[var(--control-bg)] p-4 border border-[var(--border)] space-y-1">
            <span className="text-xs font-bold text-emerald-400">3. 声调 (Tones)</span>
            <h3 className="text-lg font-black text-[var(--fg)]">วรรณยุกต์</h3>
            <p className="text-xs text-[var(--muted)]">เสียง 1 (ˉ), 2 (ˊ), 3 (ˇ), 4 (ˋ)</p>
          </div>
        </div>

        {/* Syllable Example Table */}
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-red-950/20 text-[var(--gold)] font-bold">
              <tr>
                <th className="p-3 border-b border-[var(--border)]">พยัญชนะ</th>
                <th className="p-3 border-b border-[var(--border)]">สระ</th>
                <th className="p-3 border-b border-[var(--border)]">วรรณยุกต์</th>
                <th className="p-3 border-b border-[var(--border)]">พินอิน</th>
                <th className="p-3 border-b border-[var(--border)]">ตัวอักษร</th>
                <th className="p-3 border-b border-[var(--border)]">ความหมาย</th>
                <th className="p-3 border-b border-[var(--border)]">ฟังเสียง</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--fg)]">
              {[
                { initial: "b", final: "a", tone: "1 (ˉ)", pinyin: "bā", zh: "八", th: "แปด (Eight)" },
                { initial: "b", final: "a", tone: "2 (ˊ)", pinyin: "bá", zh: "拔", th: "ถอน (Pull up)" },
                { initial: "b", final: "a", tone: "3 (ˇ)", pinyin: "bǎ", zh: "把", th: "จับ / ถือ (Hold)" },
                { initial: "b", final: "a", tone: "4 (ˋ)", pinyin: "bà", zh: "爸", th: "พ่อ (Dad)" }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-[var(--control-hover)] transition-colors">
                  <td className="p-3 font-semibold text-red-400">{row.initial}</td>
                  <td className="p-3 font-semibold text-amber-400">{row.final}</td>
                  <td className="p-3 text-[var(--muted)]">{row.tone}</td>
                  <td className="p-3 font-bold text-[var(--gold)]">{row.pinyin}</td>
                  <td className="p-3 text-base font-black text-red-400">{row.zh}</td>
                  <td className="p-3 text-[var(--muted)]">{row.th}</td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => speak(row.pinyin)}
                      className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                      title="ฟังเสียง"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ✨ แบบฝึกหัดสอดแทรกที่ 1 */}
        <div className="rounded-2xl border border-red-500/30 bg-gradient-to-r from-red-950/30 via-[var(--control-bg)] to-[var(--card)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-red-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" /> แบบฝึกหัดที่ 1: Check Your Concept
            </span>
            {ex1Answer !== null && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex1Answer ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
                {ex1Answer ? "✓ ถูกต้อง +1 คะแนน" : "✗ ยังไม่ถูกต้อง ลองใหม่!"}
              </span>
            )}
          </div>
          <p className="text-sm font-bold text-[var(--fg)]">
            คำถาม: พยางค์ในภาษาจีน (Pinyin) โดยทั่วไปประกอบด้วยองค์ประกอบใดบ้าง?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { text: "ก) พยัญชนะต้น + สระ + วรรณยุกต์", correct: true },
              { text: "ข) พยัญชนะต้น + คำแปล + รูปภาพ", correct: false },
              { text: "ค) ตัวอักษรจีน + วรรณยุกต์ 5 เสียง", correct: false },
              { text: "ง) สระเดี่ยว + คำราชาศัพท์", correct: false }
            ].map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setEx1Answer(opt.correct)}
                className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                  ex1Answer !== null && opt.correct
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                    : ex1Answer === false && !opt.correct
                    ? "bg-[var(--control-bg)] border-[var(--border)] text-[var(--muted)]"
                    : "bg-[var(--control-bg)] border-[var(--border)] text-[var(--fg)] hover:border-red-500/40"
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          ส่วนที่ 2: วรรณยุกต์ 4 เสียง (Tones Laboratory)
          ========================================== */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-md">
        <div className="flex items-center gap-3 border-b border-[var(--border)] pb-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-[var(--fg)]">
              ส่วนที่ 2: ห้องปฏิบัติการวรรณยุกต์ (Tones Laboratory)
            </h2>
            <p className="text-xs text-[var(--muted)]">
              ฝึกฟังระดับเสียงวรรณยุกต์ 4 เสียงในภาษาจีน
            </p>
          </div>
        </div>

        {/* 4 Tones Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { tone: "一声 (เสียง 1)", mark: "ā", desc: "เสียงสูงราบสม่ำเสมอ (55)", sample: "mā (妈 - แม่)" },
            { tone: "二声 (เสียง 2)", mark: "á", desc: "เสียงขึ้นสูงจากกลาง (35)", sample: "má (麻 - ป่าน)" },
            { tone: "三声 (เสียง 3)", mark: "ǎ", desc: "เสียงกดต่ำแล้วยกขึ้น (214)", sample: "mǎ (马 - ม้า)" },
            { tone: "四声 (เสียง 4)", mark: "à", desc: "เสียงตกลงมาจากสูง (51)", sample: "mà (骂 - ด่า)" }
          ].map((t, idx) => (
            <div key={idx} className="rounded-2xl bg-[var(--control-bg)] p-4 border border-[var(--border)] space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400">{t.tone}</span>
                <div className="text-3xl font-black text-red-500 my-1">{t.mark}</div>
                <p className="text-xs text-[var(--muted)]">{t.desc}</p>
                <div className="text-xs font-semibold text-[var(--gold)] mt-2">ตัวอย่าง: {t.sample}</div>
              </div>
              <button
                type="button"
                onClick={() => speak(t.mark)}
                className="w-full py-2 rounded-xl bg-amber-500/10 text-amber-400 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-500/20 transition-colors"
              >
                <Volume2 className="h-4 w-4" /> ทดลองฟังเสียง
              </button>
            </div>
          ))}
        </div>

        {/* ✨ แบบฝึกหัดสอดแทรกที่ 2 */}
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-950/30 via-[var(--control-bg)] to-[var(--card)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" /> แบบฝึกหัดที่ 2: Tone Ear-Training (ทายเสียงวรรณยุกต์)
            </span>
            {ex2Answer !== null && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex2Answer ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
                {ex2Answer ? "✓ ถูกต้อง +1 คะแนน" : "✗ ตอบผิด ลองกดฟังอีกครั้ง!"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => speak(ex2TargetTone)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 text-black font-black text-xs flex items-center gap-2 shadow-lg hover:bg-amber-400 transition-colors"
            >
              <Volume2 className="h-4 w-4" /> กดเพื่อฟังเสียงปริศนา 🔊
            </button>
            <span className="text-xs text-[var(--muted)]">ฟังเสียงคำว่า <strong>"kě"</strong> แล้วตอบว่าใช้วรรณยุกต์เสียงใด</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "kē (เสียง 1)", isCorrect: false },
              { label: "ké (เสียง 2)", isCorrect: false },
              { label: "kě (เสียง 3)", isCorrect: true },
              { label: "kè (เสียง 4)", isCorrect: false }
            ].map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setEx2Answer(opt.isCorrect)}
                className={`py-3 rounded-xl border text-center font-bold text-xs transition-all ${
                  ex2Answer !== null && opt.isCorrect
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                    : ex2Answer === false && !opt.isCorrect
                    ? "bg-[var(--control-bg)] border-[var(--border)] text-[var(--muted)]"
                    : "bg-[var(--control-bg)] border-[var(--border)] text-[var(--fg)] hover:border-amber-500/40"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          ส่วนที่ 3: คลังคำศัพท์ประกอบภาพ (Vocabulary Gallery)
          ========================================== */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-md">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[var(--fg)]">
                ส่วนที่ 3: คลังคำศัพท์ประกอบภาพ (Vocabulary Gallery)
              </h2>
              <p className="text-xs text-[var(--muted)]">
                20 คำศัพท์พื้นฐานบทที่ 1 (คลิกที่การ์ดเพื่อพลิกดูคำแปล)
              </p>
            </div>
          </div>
        </div>

        {/* 20 Vocab Grid Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {VOCABULARY_DATA.map((item) => {
            const isFlipped = flippedCards[item.id];
            const hasError = imgErrors[item.id];
            const imgSrc = hasError ? item.fallback : getAssetPath(item.file);

            return (
              <div
                key={item.id}
                onClick={() => toggleFlip(item.id)}
                className="cursor-pointer group relative rounded-2xl bg-[var(--control-bg)] border border-[var(--border)] p-3 hover:border-red-500/50 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-black/20 mb-2">
                  <img
                    src={imgSrc}
                    alt={item.word}
                    onError={() => handleImageError(item.id)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speak(item.word);
                    }}
                    className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-black/60 text-amber-300 hover:bg-red-600 hover:text-white transition-colors"
                    title="ฟังเสียง"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Card Content (Flippable view) */}
                <div className="text-center space-y-0.5">
                  <div className="text-xl font-black text-red-500">{item.word}</div>
                  <div className="text-xs font-bold text-[var(--gold)]">{item.pinyin}</div>
                  <div className="text-[11px] text-[var(--muted)] truncate">
                    {isFlipped ? item.en : item.th}
                  </div>
                </div>

                <span className="mt-2 text-[10px] text-center text-[var(--muted)] opacity-60 group-hover:opacity-100">
                  {isFlipped ? "🔄 ภาษาอังกฤษ" : "🔄 คลิกเพื่อพลิกภาษา"}
                </span>
              </div>
            );
          })}
        </div>

        {/* ✨ แบบฝึกหัดสอดแทรกที่ 3 */}
        <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/30 via-[var(--control-bg)] to-[var(--card)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-emerald-400" /> แบบฝึกหัดที่ 3: Vocab Matcher (จับคู่คำศัพท์)
            </span>
            {ex3Answer !== null && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex3Answer ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
                {ex3Answer ? "✓ ถูกต้อง +1 คะแนน" : "✗ ยังไม่ถูกต้อง ลองทายใหม่!"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-black/30 shrink-0 border border-emerald-500/30">
              <img
                src={imgErrors["cha"] ? VOCABULARY_DATA[0].fallback : getAssetPath("cha.png")}
                alt="ชา"
                onError={() => handleImageError("cha")}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--fg)]">
                รูปภาพข้างต้นตรงกับคำศัพท์ภาษาจีนคำใด?
              </p>
              <p className="text-xs text-[var(--muted)]">คำแปล: ชา (Tea)</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { word: "茶 (chá)", correct: true },
              { word: "猫 (māo)", correct: false },
              { word: "狗 (gǒu)", correct: false },
              { word: "菜 (cài)", correct: false }
            ].map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setEx3Answer(opt.correct)}
                className={`py-2.5 rounded-xl border text-center font-bold text-xs transition-all ${
                  ex3Answer !== null && opt.correct
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                    : ex3Answer === false && !opt.correct
                    ? "bg-[var(--control-bg)] border-[var(--border)] text-[var(--muted)]"
                    : "bg-[var(--control-bg)] border-[var(--border)] text-[var(--fg)] hover:border-emerald-500/40"
                }`}
              >
                {opt.word}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          ส่วนที่ 4: บทสนทนาและการทักทาย (Chat Dialogues)
          ========================================== */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-md">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-500/10 text-red-500">
              <MessageSquare className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[var(--fg)]">
                ส่วนที่ 4: บทสนทนาและการทักทาย (Chat Dialogues)
              </h2>
              <p className="text-xs text-[var(--muted)]">
                สนทนาทักทายและตอบรับขอบคุณกับ AI 小语
              </p>
            </div>
          </div>

          {/* Toggle Pinyin & Translation Buttons */}
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setShowPinyin(!showPinyin)}
              className={`px-3 py-1.5 rounded-xl font-bold border transition-colors ${
                showPinyin
                  ? "bg-red-500/20 border-red-500/40 text-red-400"
                  : "bg-[var(--control-bg)] border-[var(--border)] text-[var(--muted)]"
              }`}
            >
              {showPinyin ? "✓ แสดง Pinyin" : "ซ่อน Pinyin"}
            </button>
            <button
              type="button"
              onClick={() => setShowTranslation(!showTranslation)}
              className={`px-3 py-1.5 rounded-xl font-bold border transition-colors ${
                showTranslation
                  ? "bg-amber-500/20 border-amber-500/40 text-amber-400"
                  : "bg-[var(--control-bg)] border-[var(--border)] text-[var(--muted)]"
              }`}
            >
              {showTranslation ? "✓ แสดงคำแปลไทย" : "ซ่อนคำแปลไทย"}
            </button>
          </div>
        </div>

        {/* Chat Bubbles */}
        <div className="space-y-4 bg-[var(--control-bg)] p-4 sm:p-6 rounded-2xl border border-[var(--border)]">
          {[
            { sender: "ผู้เรียน", isAI: false, zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดีครับ/ค่ะ!" },
            { sender: "AI 小语", isAI: true, zh: "你好！我是AI小语，很高兴认识你。", pinyin: "Nǐ hǎo! Wǒ shì AI Xiǎoyǔ, hěn gāoxìng rènshi nǐ.", th: "สวัสดีค่ะ! ฉันคือ AI เสี่ยวอวี่ ยินดีที่ได้รู้จักนะคะ" },
            { sender: "ผู้เรียน", isAI: false, zh: "谢谢！", pinyin: "Xièxie!", th: "ขอบคุณครับ/ค่ะ!" },
            { sender: "AI 小语", isAI: true, zh: "不客气！", pinyin: "Bú kèqi!", th: "ไม่ต้องเกรงใจค่ะ / ยินดีค่ะ" }
          ].map((d, idx) => (
            <div key={idx} className={`flex items-start gap-3 ${d.isAI ? "flex-row" : "flex-row-reverse"}`}>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${d.isAI ? "bg-red-600 text-white" : "bg-amber-500 text-black"}`}>
                {d.isAI ? "AI" : "คุณ"}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-4 border space-y-1 ${d.isAI ? "bg-[var(--card)] border-red-500/30 rounded-tl-none text-left" : "bg-amber-500/10 border-amber-500/30 rounded-tr-none text-right"}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-base font-black text-[var(--fg)]">{d.zh}</span>
                  <button
                    type="button"
                    onClick={() => speak(d.zh)}
                    className="p-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                    title="ฟังเสียง"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {showPinyin && (
                  <div className="text-xs font-semibold text-[var(--gold)]">{d.pinyin}</div>
                )}
                {showTranslation && (
                  <div className="text-xs text-[var(--muted)]">{d.th}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ✨ แบบฝึกหัดสอดแทรกที่ 4 */}
        <div className="rounded-2xl border border-red-500/30 bg-gradient-to-r from-red-950/30 via-[var(--control-bg)] to-[var(--card)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-red-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" /> แบบฝึกหัดที่ 4: Dialogue Context (ทบทวนสถานการณ์)
            </span>
            {ex4Answer !== null && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex4Answer ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
                {ex4Answer ? "✓ ถูกต้อง +1 คะแนน" : "✗ ยังไม่ถูกต้อง ลองใหม่!"}
              </span>
            )}
          </div>

          <p className="text-sm font-bold text-[var(--fg)]">
            สถานการณ์: เมื่อเพื่อนร่วมชั้นพูดกับคุณว่า <strong>"谢谢！" (Xièxie! / ขอบคุณ)</strong> คุณควรตอบกลับอย่างไร?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { text: "不客气！ (Bú kèqi! - ไม่ต้องเกรงใจ)", correct: true },
              { text: "你好！ (Nǐ hǎo! - สวัสดี)", correct: false },
              { text: "再见！ (Zàijiàn! - ลาก่อน)", correct: false }
            ].map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setEx4Answer(opt.correct)}
                className={`p-3 rounded-xl border text-left font-bold text-xs transition-all ${
                  ex4Answer !== null && opt.correct
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                    : ex4Answer === false && !opt.correct
                    ? "bg-[var(--control-bg)] border-[var(--border)] text-[var(--muted)]"
                    : "bg-[var(--control-bg)] border-[var(--border)] text-[var(--fg)] hover:border-red-500/40"
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          ส่วนท้ายสุด: สรุปความสำเร็จ (Progress Summary)
          ========================================== */}
      <section className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-amber-950/40 via-[var(--card)] to-red-950/40 p-6 sm:p-10 text-center space-y-5 shadow-2xl relative overflow-hidden">
        <div className="inline-flex p-4 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-2">
          <Award className="h-10 w-10" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-[var(--fg)]">
          🎉 สรุปความสำเร็จ HSK 1 - Lesson 01
        </h2>

        <p className="text-xs sm:text-sm text-[var(--muted)] max-w-lg mx-auto leading-relaxed">
          ยินดีด้วย! คุณได้เรียนรู้บทเรียนเรื่องพยางค์ วรรณยุกต์ คำศัพท์ 20 คำ และบทสนทนาทักทายเรียบร้อยแล้ว
        </p>

        <div className="inline-flex items-center justify-center gap-3 bg-[var(--control-bg)] px-6 py-3 rounded-2xl border border-[var(--border)] text-sm font-bold text-[var(--fg)]">
          <span>คะแนนแบบฝึกหัดสอดแทรกทั้งหมด:</span>
          <span className="text-2xl font-black text-amber-400">{totalScore} / 4</span>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={resetAllExercises}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold shadow-lg hover:bg-red-500 transition-colors"
          >
            <RefreshCw className="h-4 w-4" /> เริ่มทำแบบฝึกหัดใหม่ทั้งหมด
          </button>
        </div>
      </section>
    </div>
  );
}

export default SubjectL01;
