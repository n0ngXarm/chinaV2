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
  RefreshCw,
  Globe,
  Shield,
  Users
} from "../../../ui/icon/index.jsx";

// Assets path for Lesson 1 using Vite's dynamic asset URL resolution
const getAssetPath = (filename) => {
  try {
    return new URL(`../../../../doc/HSK1/lesson-01/assets/vocabulary/${filename}`, import.meta.url).href;
  } catch (e) {
    return `/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/${filename}`;
  }
};

// AI Xiaoyu Fallback Image URL (Cyberpunk Tech AI Girl)
const AI_XIAOYU_FALLBACK = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80";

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

  // Image Fallback Handling
  const [imgErrors, setImgErrors] = useState({});
  const handleImageError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  // AI Xiaoyu Avatar Image Error State
  const [aiImgError, setAiImgError] = useState(false);
  const aiAvatarSrc = aiImgError ? AI_XIAOYU_FALLBACK : getAssetPath("ai_xiaoyu.png");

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
  const [ex3Choice, setEx3Choice] = useState(null); // Vocab Data Sorting
  const [ex4Answer, setEx4Answer] = useState(null); // Dialogue situation check

  // Calculate Total Score
  const totalScore =
    (ex1Answer === true ? 1 : 0) +
    (ex2Answer === true ? 1 : 0) +
    (ex3Choice === true ? 1 : 0) +
    (ex4Answer === true ? 1 : 0);

  const resetAllExercises = () => {
    setEx1Answer(null);
    setEx2Answer(null);
    setEx3Choice(null);
    setEx4Answer(null);
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-4xl mx-auto pb-16 px-2 sm:px-4">
      {/* Navigation Header */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-[var(--card)] px-4 py-2.5 text-xs font-bold text-[var(--gold)] hover:bg-red-500/10 hover:border-red-500/50 transition-all shadow-md backdrop-blur-md"
        >
          <ArrowLeft className="h-4 w-4" />
          กลับสู่รายการบทเรียน HSK 1
        </button>
      )}

      {/* ==========================================
          WELCOME SCREEN: AI Cyber-Classroom Hero Banner
          ========================================== */}
      <header className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/80 via-slate-900/90 to-red-950/60 p-6 sm:p-10 backdrop-blur-xl shadow-[0_0_30px_rgba(239,68,68,0.15)] space-y-6">
        {/* Glow ambient circle */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-red-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-red-500/20 px-3.5 py-1 text-xs font-black text-red-400 border border-red-500/40 shadow-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> AI System: Online
            </span>
            <span className="rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-300 border border-amber-500/30 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" /> Cyber-Classroom HSK 1
            </span>
          </div>
          <div className="flex items-center gap-2 bg-red-950/60 px-4 py-1.5 rounded-2xl border border-red-500/30 text-xs font-bold text-amber-300 backdrop-blur-md">
            <Flame className="h-4 w-4 text-red-400" />
            AI Diagnostic Score: <span className="text-base font-black text-amber-400">{totalScore}/4</span>
          </div>
        </div>

        {/* AI Xiaoyu Hero Integration */}
        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10 pt-2">
          {/* Avatar Container with glowing border */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-red-500 to-amber-500 opacity-60 blur group-hover:opacity-100 transition duration-500" />
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-slate-950 border-2 border-red-500/40 shrink-0 shadow-2xl">
              <img
                src={aiAvatarSrc}
                alt="AI เสี่ยวอวี่ (AI Xiaoyu)"
                onError={() => setAiImgError(true)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-red-600 text-[10px] font-black text-white shadow-md border border-red-400">
              AI 小语
            </span>
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="inline-block px-3 py-1 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-bold text-red-400 mb-1">
              ✨ Welcome to Cyber-Classroom Lesson 01
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
              AI 小语，你好！
            </h1>
            <p className="text-sm sm:text-base font-bold text-amber-300">
              AI Xiǎoyǔ, nǐ hǎo! (สวัสดี! ฉันคือ AI เสี่ยวอวี่ ยินดีต้อนรับสู่ห้องเรียนปัญญาประดิษฐ์)
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
              ในบทเรียนนี้ AI เสี่ยวอวี่ จะพาทุกคนเรียนรู้โครงสร้างพยางค์ (Syllables), วรรณยุกต์ 4 เสียง, คลังคำศัพท์ 20 คำ และบทสนทนาโต้ตอบพร้อมระบบ AI Evaluation ทันที!
            </p>
          </div>
        </div>
      </header>

      {/* ==========================================
          ส่วนที่ 1: เกริ่นนำและพยางค์ (Syllables Intro)
          ========================================== */}
      <section className="rounded-3xl border border-red-500/20 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              ส่วนที่ 1: โครงสร้างพยางค์ภาษาจีน (Syllable Architecture)
            </h2>
            <p className="text-xs text-slate-400">
              อักษรจีน 1 ตัว ออกเสียงเป็น 1 พยางค์ ประกอบด้วย 3 องค์ประกอบหลัก
            </p>
          </div>
        </div>

        {/* AI Xiaoyu Message Box */}
        <div className="flex items-start gap-4 p-4 rounded-2xl bg-red-950/40 border border-red-500/30">
          <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400/50">
            <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-red-400 flex items-center gap-1.5">
              🤖 AI เสี่ยวอวี่ บรรยายสรุป:
            </span>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              "สวัสดีค่ะผู้เรียน! ในภาษาจีน ตัวอักษรจีน 1 ตัว เช่น <strong>爸 (bà - พ่อ)</strong> จะเกิดจากการผสมกันของ <strong>พยัญชนะ (b)</strong> + <strong>สระ (a)</strong> + <strong>วรรณยุกต์เสียง 4 (ˋ)</strong> รวมกันเป็นพยางค์ค่ะ!"
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-slate-950/60 p-4 border border-red-500/20 space-y-1">
            <span className="text-xs font-bold text-red-400">1. 声母 (Initials)</span>
            <h3 className="text-lg font-black text-white">พยัญชนะต้น</h3>
            <p className="text-xs text-slate-400">เช่น b, p, m, f, d, t, n, l, g, k, h</p>
          </div>
          <div className="rounded-2xl bg-slate-950/60 p-4 border border-amber-500/20 space-y-1">
            <span className="text-xs font-bold text-amber-400">2. 韵母 (Finals)</span>
            <h3 className="text-lg font-black text-white">สระ</h3>
            <p className="text-xs text-slate-400">เช่น a, o, e, i, u, er, ai, ei, ao</p>
          </div>
          <div className="rounded-2xl bg-slate-950/60 p-4 border border-emerald-500/20 space-y-1">
            <span className="text-xs font-bold text-emerald-400">3. 声调 (Tones)</span>
            <h3 className="text-lg font-black text-white">วรรณยุกต์</h3>
            <p className="text-xs text-slate-400">เสียง 1 (ˉ), 2 (ˊ), 3 (ˇ), 4 (ˋ)</p>
          </div>
        </div>

        {/* Syllable Example Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-red-950/40 text-amber-300 font-bold border-b border-slate-800">
              <tr>
                <th className="p-3">พยัญชนะ</th>
                <th className="p-3">สระ</th>
                <th className="p-3">วรรณยุกต์</th>
                <th className="p-3">พินอิน</th>
                <th className="p-3">ตัวอักษร</th>
                <th className="p-3">ความหมาย</th>
                <th className="p-3">ฟังเสียง AI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {[
                { initial: "b", final: "a", tone: "1 (ˉ)", pinyin: "bā", zh: "八", th: "แปด (Eight)" },
                { initial: "b", final: "a", tone: "2 (ˊ)", pinyin: "bá", zh: "拔", th: "ถอน (Pull up)" },
                { initial: "b", final: "a", tone: "3 (ˇ)", pinyin: "bǎ", zh: "把", th: "จับ / ถือ (Hold)" },
                { initial: "b", final: "a", tone: "4 (ˋ)", pinyin: "bà", zh: "爸", th: "พ่อ (Dad)" }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-3 font-semibold text-red-400">{row.initial}</td>
                  <td className="p-3 font-semibold text-amber-400">{row.final}</td>
                  <td className="p-3 text-slate-400">{row.tone}</td>
                  <td className="p-3 font-bold text-amber-300">{row.pinyin}</td>
                  <td className="p-3 text-base font-black text-red-400">{row.zh}</td>
                  <td className="p-3 text-slate-300">{row.th}</td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => speak(row.pinyin)}
                      className="p-1.5 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/40 transition-colors border border-red-500/30"
                      title="ฟังเสียง AI"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ✨ AI Check 1: Concept Verification */}
        <div className="rounded-2xl border border-red-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-red-950/40 p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-red-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" /> AI Check 1: Sync Core Concept
            </span>
            {ex1Answer !== null && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex1Answer ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-red-500/20 text-red-400 border border-red-500/40"}`}>
                {ex1Answer ? "✓ Verified (+1 Score)" : "✗ Data Mismatch - Retry!"}
              </span>
            )}
          </div>
          <p className="text-sm font-bold text-white">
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
                    ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    : ex1Answer === false && !opt.correct
                    ? "bg-slate-950/80 border-slate-800 text-slate-500"
                    : "bg-slate-950/80 border-slate-800 text-slate-200 hover:border-red-500/40"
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
      <section className="rounded-3xl border border-amber-500/20 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">
              ส่วนที่ 2: ห้องปฏิบัติการวรรณยุกต์ (Tone Audio Analysis)
            </h2>
            <p className="text-xs text-slate-400">
              ฝึกจำแนกและฟังระดับเสียงวรรณยุกต์ 4 เสียงกับระบบจำลอง AI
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
            <div key={idx} className="rounded-2xl bg-slate-950/60 p-4 border border-amber-500/20 space-y-3 flex flex-col justify-between hover:border-amber-500/40 transition-all">
              <div>
                <span className="text-xs font-bold text-amber-400">{t.tone}</span>
                <div className="text-3xl font-black text-red-500 my-1 drop-shadow-sm">{t.mark}</div>
                <p className="text-xs text-slate-400">{t.desc}</p>
                <div className="text-xs font-semibold text-amber-300 mt-2">ตัวอย่าง: {t.sample}</div>
              </div>
              <button
                type="button"
                onClick={() => speak(t.mark)}
                className="w-full py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-500/30 transition-colors"
              >
                <Volume2 className="h-4 w-4" /> ทดลองฟังเสียง AI
              </button>
            </div>
          ))}
        </div>

        {/* ✨ AI Check 2: Tone Ear-Training */}
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/40 p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" /> AI Check 2: Tone Audio Analysis
            </span>
            {ex2Answer !== null && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex2Answer ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-red-500/20 text-red-400 border border-red-500/40"}`}>
                {ex2Answer ? "✓ Correct Signal (+1 Score)" : "✗ Audio Mismatch - Re-analyze!"}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => speak(ex2TargetTone)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-red-500 text-black font-black text-xs flex items-center gap-2 shadow-lg hover:brightness-110 transition-all"
            >
              <Volume2 className="h-4 w-4" /> กดเพื่อฟังเสียงจาก AI เสี่ยวอวี่ 🔊
            </button>
            <span className="text-xs text-slate-300">ฟังเสียงจำลองคำว่า <strong>"kě"</strong> แล้วกดเลือกวรรณยุกต์ที่ถูกต้อง</span>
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
                    ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    : ex2Answer === false && !opt.isCorrect
                    ? "bg-slate-950/80 border-slate-800 text-slate-500"
                    : "bg-slate-950/80 border-slate-800 text-slate-200 hover:border-amber-500/40"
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
      <section className="rounded-3xl border border-emerald-500/20 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">
                ส่วนที่ 3: คลังคำศัพท์ประกอบภาพ (Vocabulary Matrix)
              </h2>
              <p className="text-xs text-slate-400">
                20 คำศัพท์พื้นฐานบทที่ 1 (คลิกที่การ์ดเพื่อพลิกดูคำแปลภาษาอังกฤษ/ไทย)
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
                className="cursor-pointer group relative rounded-2xl bg-slate-950/80 border border-slate-800 p-3 hover:border-red-500/50 transition-all duration-300 shadow-md flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-800 mb-2">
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
                    className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-slate-950/80 text-amber-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30"
                    title="ฟังเสียง AI"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Card Content */}
                <div className="text-center space-y-0.5">
                  <div className="text-xl font-black text-red-400">{item.word}</div>
                  <div className="text-xs font-bold text-amber-300">{item.pinyin}</div>
                  <div className="text-[11px] text-slate-300 truncate">
                    {isFlipped ? item.en : item.th}
                  </div>
                </div>

                <span className="mt-2 text-[10px] text-center text-slate-500 opacity-60 group-hover:opacity-100">
                  {isFlipped ? "🔄 ภาษาอังกฤษ" : "🔄 คลิกเพื่อพลิกภาษา"}
                </span>
              </div>
            );
          })}
        </div>

        {/* ✨ AI Check 3: Vocabulary Data Sorting */}
        <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950/40 p-5 space-y-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-emerald-400" /> AI Check 3: Vocab Data Sorting Matrix (เกมจับคู่คำศัพท์ AI)
            </span>
            {ex3Choice !== null && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex3Choice ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-red-500/20 text-red-400 border border-red-500/40"}`}>
                {ex3Choice ? "✓ Matched (+1 Score)" : "✗ Sorting Error - Retry!"}
              </span>
            )}
          </div>

          {/* Target Card 1: ชา (cha.png) */}
          <div className="space-y-3">
            <div className="flex items-center gap-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-950 border border-emerald-500/30 shrink-0">
                <img
                  src={imgErrors["cha"] ? VOCABULARY_DATA[0].fallback : getAssetPath("cha.png")}
                  alt="ชา"
                  onError={() => handleImageError("cha")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  โจทย์ที่ 1: รูปภาพชา (Tea) ตรงกับข้อมูลคำศัพท์ใด?
                </p>
                <p className="text-xs text-slate-400">ภาพ: 🍵 (ชา)</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { word: "茶 (chá)", correct: true },
                { word: "猫 (māo)", correct: false },
                { word: "狗 (gǒu)", correct: false },
                { word: "杯子 (bēizi)", correct: false }
              ].map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setEx3Choice(opt.correct)}
                  className={`py-2.5 rounded-xl border text-center font-bold text-xs transition-all ${
                    ex3Choice !== null && opt.correct
                      ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                      : ex3Choice === false && !opt.correct
                      ? "bg-slate-950/80 border-slate-800 text-slate-500"
                      : "bg-slate-950/80 border-slate-800 text-slate-200 hover:border-emerald-500/40"
                  }`}
                >
                  {opt.word}
                </button>
              ))}
            </div>
          </div>

          {/* Mini Gallery Showcase of Generated Images */}
          <div className="pt-2 border-t border-slate-800">
            <span className="text-[11px] font-bold text-amber-300 mb-2 block">
              🖼️ ภาพตัวอย่างในโหมดประเมินผล AI (Generated Assets Preview):
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {[
                { label: "茶 (ชา)", file: "cha.png", key: "cha" },
                { label: "狗 (สุนัข)", file: "gou.png", key: "gou" },
                { label: "猫 (แมว)", file: "mao.png", key: "mao" },
                { label: "杯子 (แก้ว)", file: "beizi.png", key: "beizi" },
                { label: "学生 (นักเรียน)", file: "xuesheng.png", key: "xuesheng" }
              ].map((img, idx) => (
                <div key={idx} className="bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-center space-y-1">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-slate-900">
                    <img
                      src={imgErrors[img.key] ? VOCABULARY_DATA.find(v => v.id === img.key)?.fallback : getAssetPath(img.file)}
                      alt={img.label}
                      onError={() => handleImageError(img.key)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-300 block truncate">{img.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          ส่วนที่ 4: บทสนทนาและการทักทาย (AI Chatbot Window)
          ========================================== */}
      <section className="rounded-3xl border border-red-500/20 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20">
              <MessageSquare className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">
                ส่วนที่ 4: บทสนทนาและโต้ตอบ (AI Chatbot Window)
              </h2>
              <p className="text-xs text-slate-400">
                ฝึกบทสนทนาทักทายและตอบรับขอบคุณกับ AI เสี่ยวอวี่
              </p>
            </div>
          </div>

          {/* Toggle Pinyin & Translation Buttons */}
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setShowPinyin(!showPinyin)}
              className={`px-3 py-1.5 rounded-xl font-bold border transition-all ${
                showPinyin
                  ? "bg-red-500/20 border-red-500/40 text-red-300"
                  : "bg-slate-950/80 border-slate-800 text-slate-500"
              }`}
            >
              {showPinyin ? "✓ แสดง Pinyin" : "ซ่อน Pinyin"}
            </button>
            <button
              type="button"
              onClick={() => setShowTranslation(!showTranslation)}
              className={`px-3 py-1.5 rounded-xl font-bold border transition-all ${
                showTranslation
                  ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                  : "bg-slate-950/80 border-slate-800 text-slate-500"
              }`}
            >
              {showTranslation ? "✓ แสดงคำแปลไทย" : "ซ่อนคำแปลไทย"}
            </button>
          </div>
        </div>

        {/* Chat Bubbles Container */}
        <div className="space-y-4 bg-slate-950/80 p-4 sm:p-6 rounded-2xl border border-slate-800">
          {[
            { sender: "ผู้เรียน", isAI: false, zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดีครับ/ค่ะ!" },
            { sender: "AI 小语", isAI: true, zh: "你好！我是AI小语，很高兴认识你。", pinyin: "Nǐ hǎo! Wǒ shì AI Xiǎoyǔ, hěn gāoxìng rènshi nǐ.", th: "สวัสดีค่ะ! ฉันคือ AI เสี่ยวอวี่ ยินดีที่ได้รู้จักนะคะ" },
            { sender: "ผู้เรียน", isAI: false, zh: "谢谢！", pinyin: "Xièxie!", th: "ขอบคุณครับ/ค่ะ!" },
            { sender: "AI 小语", isAI: true, zh: "不客气！", pinyin: "Bú kèqi!", th: "ไม่ต้องเกรงใจค่ะ / ยินดีค่ะ" }
          ].map((d, idx) => (
            <div key={idx} className={`flex items-start gap-3 ${d.isAI ? "flex-row" : "flex-row-reverse"}`}>
              {/* Avatar Icon */}
              <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-700 shadow-md">
                {d.isAI ? (
                  <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-black text-xs">
                    คุณ
                  </div>
                )}
              </div>

              {/* Message Bubble */}
              <div className={`max-w-[80%] rounded-2xl p-4 border space-y-1.5 shadow-md ${d.isAI ? "bg-slate-900 border-red-500/30 rounded-tl-none text-left" : "bg-amber-950/40 border-amber-500/30 rounded-tr-none text-right"}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-base font-black text-white">{d.zh}</span>
                  <button
                    type="button"
                    onClick={() => speak(d.zh)}
                    className="p-1 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/40"
                    title="ฟังเสียง AI"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {showPinyin && (
                  <div className="text-xs font-semibold text-amber-300">{d.pinyin}</div>
                )}
                {showTranslation && (
                  <div className="text-xs text-slate-300">{d.th}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ✨ AI Check 4: AI Conversation Verification */}
        <div className="rounded-2xl border border-red-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-red-950/40 p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-red-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" /> AI Check 4: AI Conversation Verification
            </span>
            {ex4Answer !== null && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex4Answer ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-red-500/20 text-red-400 border border-red-500/40"}`}>
                {ex4Answer ? "✓ Valid Response (+1 Score)" : "✗ Incorrect Response - Retry!"}
              </span>
            )}
          </div>

          <p className="text-sm font-bold text-white">
            สถานการณ์: เมื่อ AI เสี่ยวอวี่ พูดกับคุณว่า <strong>"谢谢！" (Xièxie! / ขอบคุณ)</strong> คุณควรเลือกตอบประโยคใด?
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
                    ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    : ex4Answer === false && !opt.correct
                    ? "bg-slate-950/80 border-slate-800 text-slate-500"
                    : "bg-slate-950/80 border-slate-800 text-slate-200 hover:border-red-500/40"
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          PROGRESS SUMMARY: AI Evaluation Report
          ========================================== */}
      <section className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950/60 p-6 sm:p-10 text-center space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-xl">
        <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-amber-500/20 to-red-500/20 text-amber-300 border border-amber-500/40 shadow-inner mb-1">
          <Award className="h-10 w-10" />
        </div>

        <div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            📊 AI Evaluation Diagnostic Report
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            รายงานวิเคราะห์และประเมินผลการเรียนรู้รายบุคคลจาก AI เสี่ยวอวี่
          </p>
        </div>

        {/* Dynamic AI Diagnostic Message Box */}
        <div className="max-w-xl mx-auto p-5 rounded-2xl bg-slate-950/80 border border-red-500/30 text-left space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400">
              <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-xs font-bold text-red-400">AI เสี่ยวอวี่ (AI System Diagnostic)</div>
              <div className="text-xs text-amber-300 font-semibold">
                {totalScore === 4
                  ? "Status: 100% Perfect Alignment 🚀"
                  : totalScore >= 2
                  ? "Status: Good Data Sync ⚡️"
                  : "Status: System Calibrating 🔄"}
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
            {totalScore === 4
              ? `"สุดยอดมากค่ะ! คุณผ่านการประเมินระดับสูงสุด 4/4 จากระบบ AI เสี่ยวอวี่! คุณเข้าใจทั้งโครงสร้างพยางค์ วรรณยุกต์ และการตอบรับบทสนทนาได้อย่างสมบูรณ์แบบค่ะ!"`
              : totalScore >= 2
              ? `"เก่งมากค่ะ! คุณได้คะแนน ${totalScore}/4 อยู่ในระดับดีเยี่ยม AI เสี่ยวอวี่พร้อมลุยบทเรียนถัดไปกับคุณแล้วค่ะ!"`
              : `"ไม่ต้องกังวลนะคะ! ลองกด Re-Sync เพื่อทบทวนการออกเสียงและวรรณยุกต์กับ AI เสี่ยวอวี่อีกครั้งได้เลยค่ะ!"`}
          </p>
        </div>

        <div className="inline-flex items-center justify-center gap-3 bg-slate-950/90 px-6 py-3 rounded-2xl border border-slate-800 text-sm font-bold text-white shadow-md">
          <span>คะแนนประเมินรวม (Total Diagnostic Score):</span>
          <span className="text-2xl font-black text-amber-400">{totalScore} / 4</span>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={resetAllExercises}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-black shadow-xl hover:brightness-110 transition-all border border-red-400/40"
          >
            <RefreshCw className="h-4 w-4" /> รีเซ็ตและเริ่มทำการประเมินใหม่ (Re-Sync System)
          </button>
        </div>
      </section>
    </div>
  );
}

export default SubjectL01;
