import React, { useState } from "react";
import {
  BookOpen,
  ArrowLeft,
  Volume2,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Play,
  Square,
  RefreshCw,
  Award,
  X,
  RotateCcw,
} from "../../../ui/icon/index.jsx";

// 🔊 Audio Synthesizers via Web Audio API
const playCorrectSound = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch (e) {}
};

const playWrongSound = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(130, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch (e) {}
};

const speak = (text) => {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }
};

// 📚 Lesson 14 Vocab (10 words)
export const lesson14Vocab = [
  { id: 1, word: "电影", pinyin: "diànyǐng", th: "ภาพยนตร์, หนัง", en: "movie", type: "คำนาม", emoji: "🎬" },
  { id: 2, word: "苹果", pinyin: "píngguǒ", th: "แอปเปิ้ล", en: "apple", type: "คำนาม", emoji: "🍎" },
  { id: 3, word: "女儿", pinyin: "nǚ'ér", th: "ลูกสาว", en: "daughter", type: "คำนาม", emoji: "👧" },
  { id: 4, word: "男朋友", pinyin: "nánpéngyou", th: "แฟน (ผู้ชาย)", en: "boyfriend", type: "คำนาม", emoji: "👦" },
  { id: 5, word: "好玩儿", pinyin: "hǎowánr", th: "สนุก", en: "fun; interesting", type: "คำคุณศัพท์", emoji: "🎮" },
  { id: 6, word: "火车", pinyin: "huǒchē", th: "รถไฟ", en: "train", type: "คำนาม", emoji: "🚆" },
  { id: 7, word: "茶", pinyin: "chá", th: "ชา", en: "tea", type: "คำนาม", emoji: "🍵" },
  { id: 8, word: "睡觉", pinyin: "shuìjiào", th: "นอนหลับ", en: "sleep", type: "คำกริยา", emoji: "😴" },
  { id: 9, word: "房间号", pinyin: "fángjiānhào", th: "หมายเลขห้อง", en: "room number", type: "คำนาม", emoji: "🔑" },
  { id: 10, word: "小学生", pinyin: "xiǎoxuéshēng", th: "นักเรียนประถม", en: "primary school student", type: "คำนาม", emoji: "🎒" },
];

// 🔤 Character Structures
const charStructures = [
  { type: "上下结构 (Top-Bottom)", example: "分", pinyin: "fēn", desc: "แบ่ง / นาที" },
  { type: "上中下结构 (Top-Middle-Bottom)", example: "爱", pinyin: "ài", desc: "รัก" },
  { type: "半包围结构 (Semi-Enclosed)", example: "同", pinyin: "tóng", desc: "เหมือนกัน / ร่วม" },
  { type: "全包围结构 (Fully Enclosed)", example: "国", pinyin: "guó", desc: "ประเทศ" },
];

// 💬 Sentences & Dialogues
const lesson14Dialogues = [
  {
    zh: "王先生今天生病了，没来上班。",
    pinyin: "Wáng xiānsheng jīntiān shēngbìng le, méi lái shàngbān.",
    th: "คุณหวังวันนี้ล้มป่วย ไม่ได้มาทำงาน",
    speaker: "A",
  },
  {
    zh: "火车上，有的人在读书，有的人在睡觉。",
    pinyin: "Huǒchē shang, yǒude rén zài dúshū, yǒude rén zài shuìjiào.",
    th: "บนรถไฟ บางคนกำลังอ่านหนังสือ บางคนกำลังนอนหลับ",
    speaker: "B",
  },
  {
    zh: "喂，他们都来我家了，你也来吧。",
    pinyin: "Wèi, tāmen dōu lái wǒ jiā le, nǐ yě lái ba.",
    th: "ฮัลโหล พวกเขามาที่บ้านฉันกันหมดแล้ว คุณก็มาด้วยสิ",
    speaker: "A",
  },
  {
    zh: "我喝了一杯茶。",
    pinyin: "Wǒ hē le yì bēi chá.",
    th: "ฉันดื่มชาไปหนึ่งแก้ว",
    speaker: "B",
  },
  {
    zh: "男：上课了，请大家不要说话。女：好的，老师，我们不说话了。",
    pinyin: "Nán: Shàngkè le, qǐng dàjiā bú yào shuōhuà. Nǚ: Hǎo de, lǎoshī, wǒmen bù shuōhuà le.",
    th: "ชาย: เริ่มเรียนแล้ว ขอให้ทุกคนอย่าพูดคุยกัน หญิง: ได้ค่ะอาจารย์ พวกเราจะไม่พูดแล้ว",
    speaker: "สนทนา",
  },
  {
    zh: "服务员，我想问一下，我们的房间号是多少？",
    pinyin: "Fúwùyuán, wǒ xiǎng wèn yíxià, wǒmen de fángjiānhào shì duōshao?",
    th: "พนักงานครับ ฉันขอถามหน่อย หมายเลขห้องของพวกเราคือหมายเลขอะไรครับ?",
    speaker: "A",
  },
  {
    zh: "儿子和女儿都上小学了，他们会写很多字了。",
    pinyin: "Érzi hé nǚ'ér dōu shàng xiǎoxué le, tāmen huì xiě hěn duō zì le.",
    th: "ลูกชายและลูกสาวเข้าเรียนประถมแล้ว พวกเขาเขียนตัวอักษรได้เยอะแล้ว",
    speaker: "B",
  },
];

// 🎮 Game 1 Questions (Sound Quiz)
const game1Questions = [
  {
    id: 1,
    audioText: "我看了一个电影",
    questionZh: "我看了一个电影",
    questionPinyin: "Wǒ kàn le yí gè diànyǐng.",
    options: [
      "ฉันดูหนังเรื่องหนึ่งแล้ว",
      "ฉันกินแอปเปิ้ลหนึ่งผล",
      "ฉันดื่มชาหนึ่งแก้ว",
      "ฉันไปนอนแล้ว",
    ],
    answer: "ฉันดูหนังเรื่องหนึ่งแล้ว",
  },
  {
    id: 2,
    audioText: "我喝了一杯茶",
    questionZh: "我喝了一杯茶",
    questionPinyin: "Wǒ hē le yì bēi chá.",
    options: [
      "ฉันนอนหลับ",
      "ฉันดื่มชาไปหนึ่งแก้ว",
      "ฉันนั่งรถไฟ",
      "ฉันซื้อแอปเปิ้ล",
    ],
    answer: "ฉันดื่มชาไปหนึ่งแก้ว",
  },
  {
    id: 3,
    audioText: "有的人在睡觉",
    questionZh: "有的人在睡觉",
    questionPinyin: "Yǒude rén zài shuìjiào.",
    options: [
      "บางคนกำลังอ่านหนังสือ",
      "บางคนกำลังดูหนัง",
      "บางคนกำลังนอนหลับ",
      "บางคนกำลังคุยกัน",
    ],
    answer: "บางคนกำลังนอนหลับ",
  },
  {
    id: 4,
    audioText: "我们的房间号是多少",
    questionZh: "我们的房间号是多少",
    questionPinyin: "Wǒmen de fángjiānhào shì duōshao?",
    options: [
      "หมายเลขห้องของพวกเราคือเท่าไหร่",
      "ลูกสาวของคุณอายุเท่าไหร่",
      "คุณจะไปไหน",
      "แอปเปิ้ลราคากี่บาท",
    ],
    answer: "หมายเลขห้องของพวกเราคือเท่าไหร่",
  },
  {
    id: 5,
    audioText: "儿子和女儿都上小学了",
    questionZh: "儿子和女儿都上小学了",
    questionPinyin: "Érzi hé nǚ'ér dōu shàng xiǎoxué le.",
    options: [
      "ลูกชายและลูกสาวเข้าเรียนประถมแล้ว",
      "แฟนของฉันทำงานที่โรงเรียน",
      "ครูของพวกเราสอนดีมาก",
      "เพื่อนของฉันขับรถไฟ",
    ],
    answer: "ลูกชายและลูกสาวเข้าเรียนประถมแล้ว",
  },
];

// 🎮 Game 2 Questions (Sentence Builder)
const game2Questions = [
  {
    id: 1,
    targetSentence: "我看了一个电影",
    hintPinyin: "Wǒ kàn le yí gè diànyǐng",
    hintTh: "ฉันดูภาพยนตร์เรื่องหนึ่งแล้ว",
    tokens: ["我看了", "一个", "电影"],
  },
  {
    id: 2,
    targetSentence: "我喝了一杯茶",
    hintPinyin: "Wǒ hē le yì bēi chá",
    hintTh: "ฉันดื่มชาไปหนึ่งแก้ว",
    tokens: ["我", "喝了", "一杯", "茶"],
  },
  {
    id: 3,
    targetSentence: "有的人在睡觉",
    hintPinyin: "Yǒude rén zài shuìjiào",
    hintTh: "บางคนกำลังนอนหลับ",
    tokens: ["有的人", "在", "睡觉"],
  },
  {
    id: 4,
    targetSentence: "我们的房间号是多少",
    hintPinyin: "Wǒmen de fángjiānhào shì duōshao",
    hintTh: "หมายเลขห้องของพวกเราคือเท่าไหร่",
    tokens: ["我们的", "房间号", "是", "多少"],
  },
];

// 🎮 Game 3 Vocabulary Match Pairs (5 pairs)
const game3Pairs = [
  { id: 1, zh: "电影", pinyin: "diànyǐng", th: "ภาพยนตร์" },
  { id: 2, zh: "苹果", pinyin: "píngguǒ", th: "แอปเปิ้ล" },
  { id: 3, zh: "女儿", pinyin: "nǚ'ér", th: "ลูกสาว" },
  { id: 4, zh: "火车", pinyin: "huǒchē", th: "รถไฟ" },
  { id: 5, zh: "睡觉", pinyin: "shuìjiào", th: "นอนหลับ" },
];

export function SubjectL14({ onBack }) {
  // Game 1 state
  const [g1Answers, setG1Answers] = useState({});

  // Game 2 state
  const [g2UserTokens, setG2UserTokens] = useState({
    1: [],
    2: [],
    3: [],
    4: [],
  });
  const [g2Submitted, setG2Submitted] = useState({});

  // Game 3 state
  const [selectedZh, setSelectedZh] = useState(null);
  const [g3Matches, setG3Matches] = useState({}); // { 1: 1, 2: 2, ... }

  // Scores calculation
  const g1Score = game1Questions.filter(
    (q) => g1Answers[q.id] === q.answer
  ).length;

  const g2Score = game2Questions.filter((q) => {
    const userBuilt = (g2UserTokens[q.id] || []).join("");
    return userBuilt === q.targetSentence;
  }).length;

  const g3Score = Object.keys(g3Matches).filter(
    (k) => g3Matches[k] === Number(k)
  ).length;

  const totalScore = g1Score + g2Score + g3Score;
  const maxTotalScore = game1Questions.length + game2Questions.length + game3Pairs.length;

  // Handle Game 1 Option Selection
  const handleG1Select = (questionId, option) => {
    const q = game1Questions.find((item) => item.id === questionId);
    setG1Answers((prev) => ({ ...prev, [questionId]: option }));
    if (q.answer === option) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
  };

  // Handle Game 2 Token Add/Remove
  const handleAddTokenG2 = (qId, token, tokenIdx) => {
    if (g2Submitted[qId]) return;
    setG2UserTokens((prev) => {
      const current = prev[qId] || [];
      return { ...prev, [qId]: [...current, { token, originalIdx: tokenIdx }] };
    });
  };

  const handleRemoveTokenG2 = (qId, removeIdx) => {
    if (g2Submitted[qId]) return;
    setG2UserTokens((prev) => {
      const current = prev[qId] || [];
      return {
        ...prev,
        [qId]: current.filter((_, idx) => idx !== removeIdx),
      };
    });
  };

  const handleCheckSentenceG2 = (qId) => {
    const q = game2Questions.find((item) => item.id === qId);
    const userBuilt = (g2UserTokens[qId] || []).map((t) => t.token).join("");
    setG2Submitted((prev) => ({ ...prev, [qId]: true }));
    if (userBuilt === q.targetSentence) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
  };

  const handleResetG2 = (qId) => {
    setG2UserTokens((prev) => ({ ...prev, [qId]: [] }));
    setG2Submitted((prev) => ({ ...prev, [qId]: false }));
  };

  // Handle Game 3 Matching
  const handleG3ZhClick = (pair) => {
    if (g3Matches[pair.id]) return;
    setSelectedZh(pair);
  };

  const handleG3ThClick = (thPair) => {
    if (!selectedZh) return;
    const isCorrect = selectedZh.id === thPair.id;
    if (isCorrect) {
      playCorrectSound();
      setG3Matches((prev) => ({ ...prev, [selectedZh.id]: thPair.id }));
    } else {
      playWrongSound();
    }
    setSelectedZh(null);
  };

  const handleResetG3 = () => {
    setG3Matches({});
    setSelectedZh(null);
  };

  return (
    <div className="space-y-8 animate-fade-in w-full max-w-[1800px] 2xl:max-w-full mx-auto pb-16 px-2 sm:px-4">
      {/* Back Navigation Button */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-[var(--control-hover)] transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          ย้อนกลับสู่รายการบทเรียน HSK 1
        </button>
      )}

      {/* Hero Header */}
      <header className="relative overflow-hidden rounded-3xl border border-red-500/30 p-6 sm:p-10 shadow-2xl bg-gradient-to-br from-red-950 via-slate-900 to-amber-950 text-white">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/30 px-3.5 py-1 text-xs font-black text-red-300 border border-red-400/40">
                <BookOpen className="h-4 w-4" />
                HSK 1 - Lesson 14
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300 border border-amber-400/30">
                <Sparkles className="h-3.5 w-3.5" />
                กิจกรรมประจำวัน (Daily Activities)
              </span>
            </div>

            {/* Total Score Badge */}
            <div className="inline-flex items-center gap-2 rounded-2xl bg-amber-500/20 px-4 py-2 text-xs font-black text-amber-300 border border-amber-400/40 shadow-lg">
              <Award className="h-4 w-4 text-amber-400" />
              <span>คะแนนรวมมินิเกม: {totalScore} / {maxTotalScore}</span>
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-amber-100">
              14 我看了一个电影
            </h1>
            <p className="text-base sm:text-lg font-bold text-red-300">
              I watched a movie (ฉันดูภาพยนตร์เรื่องหนึ่งแล้ว)
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl pt-2 border-t border-red-500/20 font-medium">
            เรียนรู้คำศัพท์กิจกรรมประจำวัน 10 คำ (电影, 苹果, 女儿, 男朋友, 好玩儿, 火车, 茶, 睡觉, 房间号, 小学生), โครงสร้างตัวอักษรจีน (上下, 上中下, 半包围, 全包围) พร้อมมินิเกมโต้ตอบ 3 โหมดสนุกสนาน!
          </p>
        </div>
      </header>

      {/* 📖 Section 1: Vocabulary Cards (10 คำ) */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 flex-wrap gap-2">
          <div>
            <span className="text-xs font-black uppercase text-red-500">
              คำศัพท์ประจำบท (VOCABULARY)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-red-500" />
              คำศัพท์สำคัญ 10 คำ (HSK 1 Lesson 14)
            </h2>
          </div>
          <span className="text-xs font-bold text-[var(--muted)]">
            กดปุ่ม 🔊 เพื่อฟังเสียงอ่านภาษาจีน zh-CN
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {lesson14Vocab.map((v) => (
            <div
              key={v.id}
              className="flex items-center justify-between rounded-2xl bg-[var(--control-bg)] p-4 border border-[var(--border)] hover:border-red-500/40 transition-all shadow-sm group"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{v.emoji}</span>
                  <span className="text-xl font-black text-red-500 group-hover:scale-105 transition-transform">
                    {v.word}
                  </span>
                  <span className="text-xs font-bold text-amber-500">
                    ({v.pinyin})
                  </span>
                </div>
                <div className="text-xs font-semibold text-[var(--fg)] pl-7">
                  {v.th}
                </div>
                <div className="text-[10px] text-[var(--muted)] pl-7">
                  {v.en} • {v.type}
                </div>
              </div>

              <button
                type="button"
                onClick={() => speak(v.word)}
                className="p-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 active:scale-95 transition-all shrink-0 ml-2"
                title={`ฟังเสียง ${v.word}`}
              >
                <Volume2 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 🔤 Section 1.5: Chinese Character Structure & Sentences */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Structure Box */}
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4 shadow-[var(--soft-shadow)]">
          <div className="border-b border-[var(--border)] pb-3">
            <span className="text-xs font-black text-amber-500 uppercase">
              โครงสร้างตัวอักษรจีน (Character Structure)
            </span>
            <h3 className="text-lg font-black text-[var(--fg)] flex items-center gap-2 mt-0.5">
              <Sparkles className="h-5 w-5 text-amber-500" />
              复合体字结构 Structure Types
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {charStructures.map((cs, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-[var(--control-bg)] border border-[var(--border)] space-y-1"
              >
                <div className="text-[11px] font-bold text-[var(--muted)]">
                  {cs.type}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-amber-500">
                    {cs.example}
                  </span>
                  <span className="text-xs font-bold text-[var(--fg)]">
                    ({cs.pinyin})
                  </span>
                </div>
                <div className="text-xs text-[var(--muted)]">{cs.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Dialogue Showcase Box */}
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4 shadow-[var(--soft-shadow)]">
          <div className="border-b border-[var(--border)] pb-3">
            <span className="text-xs font-black text-red-500 uppercase">
              ตัวอย่างประโยคประจำบท (Sentences & Dialogues)
            </span>
            <h3 className="text-lg font-black text-[var(--fg)] flex items-center gap-2 mt-0.5">
              <MessageSquare className="h-5 w-5 text-red-500" />
              ประโยคตัวอย่างพร้อมเสียงอ่าน
            </h3>
          </div>

          <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
            {lesson14Dialogues.map((d, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-[var(--control-bg)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5">
                  <div className="font-black text-[var(--fg)]">{d.zh}</div>
                  <div className="text-[11px] font-semibold text-amber-500">
                    {d.pinyin}
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">{d.th}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speak(d.zh)}
                  className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-all shrink-0"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🎮 Section 2: Mini-Games Zone (3 Games) */}
      <section className="space-y-8">
        <div className="border-l-4 border-red-500 pl-4 space-y-1">
          <span className="px-3 py-1 rounded bg-red-500/10 text-red-500 font-black text-xs uppercase tracking-wider border border-red-500/20">
            INTERACTIVE GAMES ZONE
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--fg)] flex items-center gap-2">
            🎮 ศูนย์รวมมินิเกมฝึกทักษะ (Mini-Games Hub)
          </h2>
          <p className="text-xs text-[var(--muted)]">
            ทบทวนคำศัพท์และประโยคผ่าน 3 มินิเกมสนุกสนาน พร้อมสะสมคะแนน!
          </p>
        </div>

        {/* 🎮 Game 1: Activity Sound Quiz */}
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-500 border border-red-500/20">
                <Volume2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-[var(--fg)]">
                  เกมที่ 1: ทายกิจกรรมจากเสียงอ่านภาษาจีน (Activity Sound Quiz)
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  กดปุ่มฟังเสียงภาษาจีน แล้วเลือกคำแปลภาษาไทยที่ถูกต้อง (5 ข้อ)
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-500/10 text-red-500 border border-red-500/20">
              คะแนน: {g1Score} / {game1Questions.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {game1Questions.map((q) => (
              <div
                key={q.id}
                className="p-5 rounded-2xl bg-[var(--control-bg)] border border-[var(--border)] space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                  <span className="text-xs font-bold text-[var(--muted)]">
                    ข้อที่ {q.id}
                  </span>
                  <button
                    type="button"
                    onClick={() => speak(q.audioText)}
                    className="px-3.5 py-1.5 rounded-xl bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow hover:bg-red-600 active:scale-95 transition-all"
                  >
                    <Volume2 className="h-4 w-4" /> กดฟังเสียง 🔊
                  </button>
                </div>

                <div className="text-sm font-black text-red-500">
                  {q.questionZh}{" "}
                  <span className="text-xs font-semibold text-amber-500">
                    ({q.questionPinyin})
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, idx) => {
                    const isSelected = g1Answers[q.id] === opt;
                    const isCorrect = opt === q.answer;

                    let btnStyle =
                      "bg-[var(--card)] border-[var(--border)] text-[var(--fg)] hover:border-red-500";
                    if (isSelected) {
                      if (isCorrect) {
                        btnStyle = "bg-emerald-600 text-white border-emerald-600 font-black shadow";
                      } else {
                        btnStyle = "bg-red-600 text-white border-red-600 font-black shadow";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleG1Select(q.id, opt)}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 🧩 Game 2: Sentence Builder / Reorder */}
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-[var(--fg)]">
                  เกมที่ 2: เรียงประโยคกิจกรรมประจำวัน (Sentence Builder)
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  คลิกเลือกชิ้นส่วนบล็อกเพื่อเรียงให้เป็นประโยคที่สมบูรณ์ (4 ข้อ)
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
              คะแนน: {g2Score} / {game2Questions.length}
            </span>
          </div>

          <div className="space-y-6">
            {game2Questions.map((q) => {
              const currentBuilt = g2UserTokens[q.id] || [];
              const builtSentenceStr = currentBuilt.map((t) => t.token).join("");
              const isDone = g2Submitted[q.id];
              const isCorrect = builtSentenceStr === q.targetSentence;

              // Filter out used tokens
              const usedIndices = currentBuilt.map((t) => t.originalIdx);

              return (
                <div
                  key={q.id}
                  className="p-5 rounded-2xl bg-[var(--control-bg)] border border-[var(--border)] space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <span className="text-xs font-bold text-[var(--muted)]">
                        ข้อที่ {q.id}: {q.hintTh}
                      </span>
                      <div className="text-xs font-semibold text-amber-500 mt-0.5">
                        ({q.hintPinyin})
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => speak(q.targetSentence)}
                      className="px-3 py-1 rounded-xl bg-amber-500/20 text-amber-500 font-bold text-xs flex items-center gap-1 hover:bg-amber-500/30"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> ฟังตัวอย่าง
                    </button>
                  </div>

                  {/* Drop area / Sentence bar */}
                  <div className="min-h-[52px] p-3 rounded-xl bg-[var(--card)] border-2 border-dashed border-[var(--border)] flex flex-wrap items-center gap-2">
                    {currentBuilt.length === 0 && (
                      <span className="text-xs text-[var(--muted)] italic">
                        คลิกเลือกคำศัพท์ด้านล่างเพื่อต่อประโยค...
                      </span>
                    )}
                    {currentBuilt.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleRemoveTokenG2(q.id, idx)}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 text-white font-black text-sm flex items-center gap-1 hover:bg-amber-600 shadow-sm"
                      >
                        <span>{item.token}</span>
                        <X className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>

                  {/* Options Tokens */}
                  <div className="flex flex-wrap items-center gap-2">
                    {q.tokens.map((token, tIdx) => {
                      const isUsed = usedIndices.includes(tIdx);
                      return (
                        <button
                          key={tIdx}
                          type="button"
                          disabled={isUsed || isDone}
                          onClick={() => handleAddTokenG2(q.id, token, tIdx)}
                          className={`px-4 py-2 rounded-xl font-bold text-sm border transition-all ${
                            isUsed
                              ? "opacity-30 cursor-not-allowed bg-[var(--card)] border-[var(--border)] text-[var(--muted)]"
                              : "bg-[var(--card)] border-amber-500/40 text-[var(--fg)] hover:bg-amber-500 hover:text-white shadow-sm"
                          }`}
                        >
                          {token}
                        </button>
                      );
                    })}
                  </div>

                  {/* Action Bar */}
                  <div className="flex items-center gap-3 pt-1">
                    {!isDone ? (
                      <button
                        type="button"
                        disabled={currentBuilt.length === 0}
                        onClick={() => handleCheckSentenceG2(q.id)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 disabled:opacity-40 transition-all shadow"
                      >
                        ตรวจคำตอบ
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                            <CheckCircle2 className="h-4 w-4" /> ถูกต้องแม่นยำ!
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-red-500 bg-red-500/10 px-3 py-1 rounded-lg border border-red-500/20">
                            <X className="h-4 w-4" /> ยังไม่ถูกต้อง (เฉลย: {q.targetSentence})
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleResetG2(q.id)}
                          className="px-3 py-1.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs font-bold text-[var(--fg)] hover:bg-[var(--control-hover)] flex items-center gap-1"
                        >
                          <RotateCcw className="h-3.5 w-3.5" /> ลองใหม่
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 🎴 Game 3: Vocab Matching Game */}
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-[var(--fg)]">
                  เกมที่ 3: จับคู่คำศัพท์ภาษาจีนกับความหมายไทย (Vocab Match)
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  คลิกเลือกคำศัพท์จีนซ้ายมือ แล้วคลิกจับคู่ความหมายไทยขวามือ (5 คู่)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                คะแนน: {g3Score} / {game3Pairs.length}
              </span>
              <button
                type="button"
                onClick={handleResetG3}
                className="px-3 py-1 rounded-xl bg-[var(--control-bg)] text-xs font-bold text-[var(--fg)] hover:bg-[var(--control-hover)] border border-[var(--border)] flex items-center gap-1"
              >
                <RefreshCw className="h-3.5 w-3.5" /> รีเซ็ตเกม
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Chinese Words */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-red-500 block mb-1">
                1. เลือกคำศัพท์ภาษาจีน
              </span>
              {game3Pairs.map((pair) => {
                const isMatched = g3Matches[pair.id] === pair.id;
                const isSelected = selectedZh?.id === pair.id;

                let cardStyle =
                  "bg-[var(--control-bg)] border-[var(--border)] text-[var(--fg)] hover:border-emerald-500";
                if (isMatched) {
                  cardStyle =
                    "bg-emerald-500/10 border-emerald-500 text-emerald-500 font-black";
                } else if (isSelected) {
                  cardStyle =
                    "bg-amber-500/20 border-amber-500 text-amber-500 font-black ring-2 ring-amber-400";
                }

                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleG3ZhClick(pair)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${cardStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-black">{pair.zh}</span>
                      <span className="text-xs font-bold text-amber-500">
                        ({pair.pinyin})
                      </span>
                    </div>
                    {isMatched ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speak(pair.zh);
                        }}
                        className="p-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: Thai Meanings (Shuffled Order) */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-emerald-500 block mb-1">
                2. เลือกจับคู่ความหมายภาษาไทย
              </span>
              {[
                game3Pairs[2], // ลูกสาว
                game3Pairs[0], // ภาพยนตร์
                game3Pairs[4], // นอนหลับ
                game3Pairs[1], // แอปเปิ้ล
                game3Pairs[3], // รถไฟ
              ].map((thPair) => {
                const isMatched = Object.values(g3Matches).includes(thPair.id);

                return (
                  <button
                    key={thPair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleG3ThClick(thPair)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      isMatched
                        ? "bg-emerald-500/10 border-emerald-500 text-emerald-500 font-black cursor-not-allowed"
                        : "bg-[var(--control-bg)] border-[var(--border)] text-[var(--fg)] hover:border-emerald-500"
                    }`}
                  >
                    <span className="text-sm font-bold">{thPair.th}</span>
                    {isMatched && (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SubjectL14;
