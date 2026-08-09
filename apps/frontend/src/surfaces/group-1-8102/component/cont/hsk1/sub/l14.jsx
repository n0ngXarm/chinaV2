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
  Shield,
  ArrowRight,
  User,
  Users,
} from "../../../ui/icon/index.jsx";

// Import UI assets
import bgL14 from "../../../ui/assets/hsk1_l14_bg.jpg";
import mascotImg from "../../../ui/assets/mascot.png";
import patternImg from "../../../ui/assets/pattern.png";

// Custom SVG Icons for Vocab and UI (replacing all emojis)
function FilmIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" strokeWidth="2" />
      <line x1="7" y1="2" x2="7" y2="22" strokeWidth="2" />
      <line x1="17" y1="2" x2="17" y2="22" strokeWidth="2" />
      <line x1="2" y1="12" x2="22" y2="12" strokeWidth="2" />
      <line x1="2" y1="7" x2="7" y2="7" strokeWidth="2" />
      <line x1="2" y1="17" x2="7" y2="17" strokeWidth="2" />
      <line x1="17" y1="17" x2="22" y2="17" strokeWidth="2" />
      <line x1="17" y1="7" x2="22" y2="7" strokeWidth="2" />
    </svg>
  );
}

function AppleIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2a2 2 0 00-2 2c0 .74.4 1.38 1 1.73V7a7 7 0 00-7 7c0 4.42 3.58 8 8 8s8-3.58 8-8a7 7 0 00-7-7v-1.27c.6-.35 1-.99 1-1.73a2 2 0 00-2-2z" />
    </svg>
  );
}

function GamepadIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="6" width="20" height="12" rx="4" strokeWidth="2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 12h4m-2-2v4m9-1.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm3-3a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
  );
}

function TrainIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="3" width="16" height="13" rx="2" strokeWidth="2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 11h16M8 19l-2 2m10-2l2 2M9 15h.01M15 15h.01" />
    </svg>
  );
}

function CupIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h1a4 4 0 010 8h-1M3 8h14v7a4 4 0 01-4 4H7a4 4 0 01-4-4V8zM6 2v3M10 2v3M14 2v3" />
    </svg>
  );
}

function MoonIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );
}

function KeyIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
    </svg>
  );
}

function GraduationCapIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422A12.083 12.083 0 0121 17.042v2.958h-2c-1.657 0-3-1.343-3-3v-3.042z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 17.042v2.958h2c1.657 0 3-1.343 3-3v-3.042L3 17.042z" />
    </svg>
  );
}

function LayersIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0l-7 7m7-7l-7-7" />
    </svg>
  );
}

// Audio Synthesizers via Web Audio API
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

// Lesson 14 Vocab (10 words with SVG Icons & High Quality Images)
export const lesson14Vocab = [
  { id: 1, word: "电影", pinyin: "diànyǐng", th: "ภาพยนตร์, หนัง", en: "movie", type: "คำนาม", icon: FilmIcon, bg: "from-purple-500/15 to-indigo-500/15 border-purple-500/30 text-purple-600 dark:text-purple-400", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80" },
  { id: 2, word: "苹果", pinyin: "píngguǒ", th: "แอปเปิ้ล", en: "apple", type: "คำนาม", icon: AppleIcon, bg: "from-rose-500/15 to-red-500/15 border-rose-500/30 text-rose-600 dark:text-rose-400", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=80" },
  { id: 3, word: "女儿", pinyin: "nǚ'ér", th: "ลูกสาว", en: "daughter", type: "คำนาม", icon: User, bg: "from-pink-500/15 to-rose-500/15 border-pink-500/30 text-pink-600 dark:text-pink-400", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&auto=format&fit=crop&q=80" },
  { id: 4, word: "男朋友", pinyin: "nánpéngyou", th: "แฟน (ผู้ชาย)", en: "boyfriend", type: "คำนาม", icon: Users, bg: "from-blue-500/15 to-cyan-500/15 border-blue-500/30 text-blue-600 dark:text-blue-400", image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&auto=format&fit=crop&q=80" },
  { id: 5, word: "好玩儿", pinyin: "hǎowánr", th: "สนุก", en: "fun; interesting", type: "คำคุณศัพท์", icon: GamepadIcon, bg: "from-amber-500/15 to-yellow-500/15 border-amber-500/30 text-amber-600 dark:text-amber-400", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&auto=format&fit=crop&q=80" },
  { id: 6, word: "火车", pinyin: "huǒchē", th: "รถไฟ", en: "train", type: "คำนาม", icon: TrainIcon, bg: "from-red-500/15 to-orange-500/15 border-red-500/30 text-red-600 dark:text-red-400", image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=500&auto=format&fit=crop&q=80" },
  { id: 7, word: "茶", pinyin: "chá", th: "ชา", en: "tea", type: "คำนาม", icon: CupIcon, bg: "from-emerald-500/15 to-teal-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400", image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80" },
  { id: 8, word: "睡觉", pinyin: "shuìjiào", th: "นอนหลับ", en: "sleep", type: "คำกริยา", icon: MoonIcon, bg: "from-indigo-500/15 to-slate-700/15 border-indigo-500/30 text-indigo-600 dark:text-indigo-400", image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500&auto=format&fit=crop&q=80" },
  { id: 9, word: "房间号", pinyin: "fángjiānhào", th: "หมายเลขห้อง", en: "room number", type: "คำนาม", icon: KeyIcon, bg: "from-yellow-500/15 to-amber-500/15 border-yellow-500/30 text-yellow-600 dark:text-yellow-400", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&auto=format&fit=crop&q=80" },
  { id: 10, word: "小学生", pinyin: "xiǎoxuéshēng", th: "นักเรียนประถม", en: "primary school student", type: "คำนาม", icon: GraduationCapIcon, bg: "from-sky-500/15 to-blue-500/15 border-sky-500/30 text-sky-600 dark:text-sky-400", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&auto=format&fit=crop&q=80" },
];

// Character Structures
const charStructures = [
  { type: "上下结构 (Top-Bottom)", example: "分", pinyin: "fēn", desc: "แบ่ง / นาที" },
  { type: "上中下结构 (Top-Middle-Bottom)", example: "爱", pinyin: "ài", desc: "รัก" },
  { type: "半包围结构 (Semi-Enclosed)", example: "同", pinyin: "tóng", desc: "เหมือนกัน / ร่วม" },
  { type: "全包围结构 (Fully Enclosed)", example: "国", pinyin: "guó", desc: "ประเทศ" },
];

// Sentences & Dialogues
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
    zh: "男：上课了，请大家不要说话。女：好的，老师， festival我们不说话了。",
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

// Game 1 Questions (Sound Quiz with Images)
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
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&auto=format&fit=crop&q=80",
  },
];

// Game 2 Questions (Sentence Builder with Images)
const game2Questions = [
  {
    id: 1,
    targetSentence: "我看了一个电影",
    hintPinyin: "Wǒ kàn le yí gè diànyǐng",
    hintTh: "ฉันดูภาพยนตร์เรื่องหนึ่งแล้ว",
    tokens: ["我看了", "一个", "电影"],
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    targetSentence: "我喝了一杯茶",
    hintPinyin: "Wǒ hē le yì bēi chá",
    hintTh: "ฉันดื่มชาไปหนึ่งแก้ว",
    tokens: ["我", "喝了", "一杯", "茶"],
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    targetSentence: "有的人在睡觉",
    hintPinyin: "Yǒude rén zài shuìjiào",
    hintTh: "บางคนกำลังนอนหลับ",
    tokens: ["有的人", "在", "睡觉"],
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    targetSentence: "我们的房间号是多少",
    hintPinyin: "Wǒmen de fángjiānhào shì duōshao",
    hintTh: "หมายเลขห้องของพวกเราคือเท่าไหร่",
    tokens: ["我们的", "房间号", "是", "多少"],
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&auto=format&fit=crop&q=80",
  },
];

// Game 3 Vocabulary Match Pairs (5 pairs with Images)
const game3Pairs = [
  { id: 1, zh: "电影", pinyin: "diànyǐng", th: "ภาพยนตร์", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80" },
  { id: 2, zh: "苹果", pinyin: "píngguǒ", th: "แอปเปิ้ล", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=80" },
  { id: 3, zh: "女儿", pinyin: "nǚ'ér", th: "ลูกสาว", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&auto=format&fit=crop&q=80" },
  { id: 4, zh: "火车", pinyin: "huǒchē", th: "รถไฟ", image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=500&auto=format&fit=crop&q=80" },
  { id: 5, zh: "睡觉", pinyin: "shuìjiào", th: "นอนหลับ", image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500&auto=format&fit=crop&q=80" },
];

export function SubjectL14({ onBack }) {
  // Navigation tab state
  const [activeTab, setActiveTab] = useState("all"); // 'all', 'vocab', 'structure', 'dialogues', 'games'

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
  const [g3Matches, setG3Matches] = useState({});

  // Scores calculation
  const g1Score = game1Questions.filter(
    (q) => g1Answers[q.id] === q.answer
  ).length;

  const g2Score = game2Questions.filter((q) => {
    const userBuilt = (g2UserTokens[q.id] || []).map((t) => t.token).join("");
    return userBuilt === q.targetSentence;
  }).length;

  const g3Score = Object.keys(g3Matches).filter(
    (k) => g3Matches[k] === Number(k)
  ).length;

  const totalScore = g1Score + g2Score + g3Score;
  const maxTotalScore = game1Questions.length + game2Questions.length + game3Pairs.length;

  // Handlers for Game 1
  const handleG1Select = (questionId, option) => {
    const q = game1Questions.find((item) => item.id === questionId);
    setG1Answers((prev) => ({ ...prev, [questionId]: option }));
    if (q.answer === option) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
  };

  // Handlers for Game 2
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

  // Handlers for Game 3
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
    <div className="relative min-h-screen bg-slate-900/5 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pb-24 w-full max-w-[1800px] 2xl:max-w-full mx-auto px-3 sm:px-6 lg:px-8 space-y-8 animate-fade-in transition-colors duration-300">
      {/* Background Pattern Overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-0"
        style={{ backgroundImage: `url(${patternImg})` }}
      />

      {/* Top Header & Breadcrumb */}
      <div className="pt-4 z-10 relative flex flex-wrap items-center justify-between gap-3">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-2xl border border-red-500/30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 py-2.5 text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-500/10 hover:border-red-500/50 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>ย้อนกลับสู่รายการบทเรียน HSK 1</span>
          </button>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 px-3.5 py-1 text-xs font-black backdrop-blur-sm">
            <BookOpen className="h-3.5 w-3.5" /> HSK 1 • บทที่ 14
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 px-3.5 py-1 text-xs font-bold backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" /> กิจกรรมประจำวัน
          </span>
        </div>
      </div>

      {/* Glassmorphic Hero Banner */}
      <header className="relative z-10 overflow-hidden rounded-3xl border border-red-500/30 shadow-2xl bg-gradient-to-br from-red-950/90 via-slate-900/90 to-amber-950/90 text-white backdrop-blur-xl">
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30 pointer-events-none"
          style={{ backgroundImage: `url(${bgL14})` }}
        />

        <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/30 px-3.5 py-1 text-xs font-black text-red-300 border border-red-400/40 backdrop-blur-md">
                <BookOpen className="h-3.5 w-3.5" />
                HSK 1 - Lesson 14
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-bold text-amber-300 border border-amber-400/30 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                กิจกรรมประจำวัน (Daily Activities)
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-white">
                14 我看了一个电影
              </h1>
              <p className="text-base sm:text-xl font-bold text-red-300">
                I watched a movie (ฉันดูภาพยนตร์เรื่องหนึ่งแล้ว)
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl pt-2 border-t border-white/10 font-medium">
              เรียนรู้คำศัพท์กิจกรรมประจำวัน 10 คำ (电影, 苹果, 女儿, 男朋友, 好玩儿, 火车, 茶, 睡觉, 房间号, 小学生), โครงสร้างตัวอักษรจีน (上下, 上中下, 半包围, 全包围) พร้อมมินิเกมโต้ตอบ 3 โหมดสนุกสนาน!
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => speak("我看了一个电影")}
                className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-xs flex items-center gap-2 shadow-lg hover:shadow-red-500/30 transition-all active:scale-95 border border-amber-400/30 cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                <span>ฟังเสียงชื่อบทเรียน (zh-CN)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("games")}
                className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-amber-200 font-bold text-xs flex items-center gap-2 border border-white/20 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
              >
                <GamepadIcon className="h-4 w-4 text-amber-400" />
                <span>ไปยังศูนย์มินิเกม</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4">
            {/* Score Summary Card */}
            <div className="w-full rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl p-5 shadow-xl flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Award className="h-4 w-4 text-amber-400" />
                  <span>คะแนนมินิเกมรวม</span>
                </div>
                <div className="text-2xl font-black text-white">
                  {totalScore} <span className="text-xs font-normal text-slate-400">/ {maxTotalScore}</span>
                </div>
                <div className="text-[11px] text-slate-300">
                  ความคืบหน้า {Math.round((totalScore / maxTotalScore) * 100)}%
                </div>
              </div>

              {/* Circular SVG Donut Progress */}
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/10"
                    strokeWidth="4"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-amber-400 transition-all duration-500"
                    strokeDasharray={`${(totalScore / maxTotalScore) * 100}, 100`}
                    strokeWidth="4"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-xs font-black text-amber-300">
                  {Math.round((totalScore / maxTotalScore) * 100)}%
                </span>
              </div>
            </div>

            {/* Mascot Interactive Voice Bubble */}
            <div
              onClick={() => speak("一起加油吧！yìqǐ jiāyóu ba!")}
              className="w-full cursor-pointer group rounded-2xl bg-gradient-to-r from-red-500/20 to-amber-500/20 border border-amber-400/30 p-3.5 backdrop-blur-md flex items-center gap-3 hover:border-amber-400/60 transition-all shadow-md"
            >
              <img
                src={mascotImg}
                alt="AI Mascot"
                className="w-12 h-12 object-contain drop-shadow group-hover:scale-105 transition-transform"
              />
              <div className="space-y-0.5 text-left">
                <div className="text-xs font-black text-amber-200">เสี่ยวอวี่ (AI Mascot)</div>
                <div className="text-[11px] font-bold text-white">"一起加油吧！ มาเรียนด้วยกันนะ"</div>
                <div className="text-[10px] text-amber-300 flex items-center gap-1">
                  <Volume2 className="h-3 w-3" /> คลิกเพื่อฟังเสียงให้กำลังใจ
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Filter Tabs */}
      <div className="relative z-10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          type="button"
          onClick={() => setActiveTab("all")}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all backdrop-blur-md flex items-center gap-2 border cursor-pointer ${
            activeTab === "all"
              ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-500/20"
              : "bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-red-500/40"
          }`}
        >
          <LayersIcon className="h-4 w-4" />
          เนื้อหาทั้งหมด (All)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("vocab")}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all backdrop-blur-md flex items-center gap-2 border cursor-pointer ${
            activeTab === "vocab"
              ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-500/20"
              : "bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-red-500/40"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          คำศัพท์ (10 คำ)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("structure")}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all backdrop-blur-md flex items-center gap-2 border cursor-pointer ${
            activeTab === "structure"
              ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-500/20"
              : "bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-red-500/40"
          }`}
        >
          <Sparkles className="h-4 w-4" />
          โครงสร้างอักษร (4 แบบ)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("dialogues")}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all backdrop-blur-md flex items-center gap-2 border cursor-pointer ${
            activeTab === "dialogues"
              ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-500/20"
              : "bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-red-500/40"
          }`}
        >
          <MessageSquare className="h-4 w-4" />
          ประโยคสนทนา (7 ประโยค)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("games")}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all backdrop-blur-md flex items-center gap-2 border cursor-pointer ${
            activeTab === "games"
              ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-500/20"
              : "bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-red-500/40"
          }`}
        >
          <GamepadIcon className="h-4 w-4" />
          ศูนย์มินิเกม (3 มินิเกม)
        </button>
      </div>

      {/* Section 1: Vocabulary Cards (10 words) */}
      {(activeTab === "all" || activeTab === "vocab") && (
        <section className="relative z-10 rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 flex-wrap gap-2">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-red-600 dark:text-red-400">
                VOCABULARY LIST
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                <BookOpen className="h-6 w-6 text-red-600 dark:text-red-400" />
                คำศัพท์ประจำบท 10 คำ (HSK 1 Lesson 14)
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
              <Volume2 className="h-4 w-4 text-red-500" />
              กดปุ่มเพื่อฟังเสียงอ่านภาษาจีน zh-CN
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {lesson14Vocab.map((v) => {
              const IconComp = v.icon;
              return (
                <div
                  key={v.id}
                  className="relative group overflow-hidden rounded-3xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md hover:shadow-2xl hover:border-red-500/50 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Card Image Header */}
                  <div className="relative h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={v.image}
                      alt={v.word}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black border border-white/20">
                      {v.type}
                    </div>
                    <div className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-black/40 backdrop-blur-md text-white border border-white/20">
                      <IconComp className="h-4 w-4" />
                    </div>
                    <div className="absolute bottom-2.5 left-3 text-white">
                      <h3 className="text-2xl font-black font-serif drop-shadow-md">
                        {v.word}
                      </h3>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-black text-amber-700 dark:text-amber-300">
                        {v.pinyin}
                      </div>
                      <div className="text-xs font-bold text-stone-900 dark:text-slate-100 mt-1">
                        {v.th}
                      </div>
                      <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400 mt-0.5">
                        {v.en}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => speak(v.word)}
                      className="w-full py-2 rounded-2xl bg-red-50 dark:bg-red-950/60 hover:bg-red-600 text-red-700 dark:text-red-300 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 border border-red-200 dark:border-red-800 active:scale-95 transition-all shadow-sm cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>ฟังเสียง</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 2 & 3: Character Structure & Dialogues */}
      {(activeTab === "all" || activeTab === "structure" || activeTab === "dialogues") && (
        <section className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Character Structure Box */}
          {(activeTab === "all" || activeTab === "structure") && (
            <div className="rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                  CHARACTER STRUCTURE
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  复合体字结构 Structure Types
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {charStructures.map((cs, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm hover:border-amber-400/50 transition-all"
                  >
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {cs.type}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-amber-600 dark:text-amber-400">
                        {cs.example}
                      </span>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        ({cs.pinyin})
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                      {cs.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dialogues Box */}
          {(activeTab === "all" || activeTab === "dialogues") && (
            <div className="rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-wider">
                  SENTENCES & DIALOGUES
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                  <MessageSquare className="h-5 w-5 text-red-500" />
                  ประโยคตัวอย่างพร้อมเสียงอ่าน (7 ประโยค)
                </h3>
              </div>

              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {lesson14Dialogues.map((d, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 hover:border-red-500/40 transition-all shadow-sm"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
                          {d.speaker}
                        </span>
                        <span className="font-black text-slate-900 dark:text-white text-sm sm:text-base">
                          {d.zh}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-amber-600 dark:text-amber-400">
                        {d.pinyin}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                        {d.th}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => speak(d.zh)}
                      className="p-2.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white transition-all shrink-0 cursor-pointer"
                      title="ฟังเสียงอ่าน"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Section 4: Interactive Games Zone (3 Games) */}
      {(activeTab === "all" || activeTab === "games") && (
        <section id="games-zone" className="relative z-10 space-y-8">
          <div className="border-l-4 border-red-500 pl-4 space-y-1">
            <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 font-black text-xs uppercase tracking-wider border border-red-500/20">
              INTERACTIVE GAMES ZONE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <GamepadIcon className="h-7 w-7 text-red-500" />
              ศูนย์รวมมินิเกมฝึกทักษะ (Mini-Games Hub)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              ทบทวนคำศัพท์และประโยคผ่าน 3 มินิเกมสนุกสนาน พร้อมสะสมคะแนน!
            </p>
          </div>

          {/* Game 1: Activity Sound Quiz */}
          <div className="rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-red-500/10 text-red-500 border border-red-500/20">
                  <Volume2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    เกมที่ 1: ทายกิจกรรมจากเสียงอ่านภาษาจีน (Activity Sound Quiz)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    กดปุ่มฟังเสียงภาษาจีน แล้วเลือกคำแปลภาษาไทยที่ถูกต้อง (5 ข้อ)
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
                คะแนน: {g1Score} / {game1Questions.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {game1Questions.map((q) => (
                <div
                  key={q.id}
                  className="p-5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm hover:border-red-500/30 transition-all"
                >
                  {/* Visual Image Header */}
                  {q.image && (
                    <div className="relative h-36 w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                      <img
                        src={q.image}
                        alt="Question hint"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-slate-900/80 text-white text-xs font-bold">
                        ข้อที่ {q.id}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <span className="text-xs font-bold text-slate-400">
                      ฟังเสียงกิจกรรม
                    </span>
                    <button
                      type="button"
                      onClick={() => speak(q.audioText)}
                      className="px-3.5 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 shadow hover:bg-red-500 active:scale-95 transition-all cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>กดฟังเสียง</span>
                    </button>
                  </div>

                  <div className="text-base font-black text-red-600 dark:text-red-400">
                    {q.questionZh}{" "}
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                      ({q.questionPinyin})
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      const isSelected = g1Answers[q.id] === opt;
                      const isCorrect = opt === q.answer;

                      let btnStyle =
                        "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-red-500";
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
                          className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${btnStyle}`}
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

          {/* Game 2: Sentence Builder */}
          <div className="rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    เกมที่ 2: เรียงประโยคกิจกรรมประจำวัน (Sentence Builder)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    คลิกเลือกชิ้นส่วนบล็อกเพื่อเรียงให้เป็นประโยคที่สมบูรณ์ (4 ข้อ)
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                คะแนน: {g2Score} / {game2Questions.length}
              </span>
            </div>

            <div className="space-y-6">
              {game2Questions.map((q) => {
                const currentBuilt = g2UserTokens[q.id] || [];
                const builtSentenceStr = currentBuilt.map((t) => t.token).join("");
                const isDone = g2Submitted[q.id];
                const isCorrect = builtSentenceStr === q.targetSentence;
                const usedIndices = currentBuilt.map((t) => t.originalIdx);

                return (
                  <div
                    key={q.id}
                    className="p-5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm"
                  >
                    {/* Visual Image Header */}
                    {q.image && (
                      <div className="relative h-36 w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                        <img
                          src={q.image}
                          alt="Sentence context"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-slate-900/80 text-white text-xs font-bold">
                          ข้อที่ {q.id}: {q.hintTh}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        {!q.image && (
                          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            ข้อที่ {q.id}: {q.hintTh}
                          </span>
                        )}
                        <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 mt-0.5">
                          ({q.hintPinyin})
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => speak(q.targetSentence)}
                        className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center gap-1 hover:bg-amber-500/30 cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>ฟังตัวอย่าง</span>
                      </button>
                    </div>

                    {/* Drop Area / Sentence Bar */}
                    <div className="min-h-[56px] p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap items-center gap-2">
                      {currentBuilt.length === 0 && (
                        <span className="text-xs text-slate-400 italic">
                          คลิกเลือกคำศัพท์ด้านล่างเพื่อต่อประโยค...
                        </span>
                      )}
                      {currentBuilt.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleRemoveTokenG2(q.id, idx)}
                          className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-white font-black text-sm flex items-center gap-1.5 hover:bg-amber-600 shadow-sm cursor-pointer active:scale-95 transition-all"
                        >
                          <span>{item.token}</span>
                          <X className="h-3.5 w-3.5" />
                        </button>
                      ))}
                    </div>

                    {/* Tokens Option Box */}
                    <div className="flex flex-wrap items-center gap-2">
                      {q.tokens.map((token, tIdx) => {
                        const isUsed = usedIndices.includes(tIdx);
                        return (
                          <button
                            key={tIdx}
                            type="button"
                            disabled={isUsed || isDone}
                            onClick={() => handleAddTokenG2(q.id, token, tIdx)}
                            className={`px-4 py-2 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                              isUsed
                                ? "opacity-30 cursor-not-allowed bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400"
                                : "bg-white dark:bg-slate-900 border-amber-500/40 text-slate-800 dark:text-slate-100 hover:bg-amber-500 hover:text-white shadow-sm active:scale-95"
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
                          className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 disabled:opacity-40 transition-all shadow cursor-pointer"
                        >
                          ตรวจคำตอบ
                        </button>
                      ) : (
                        <div className="flex items-center gap-3 flex-wrap">
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                              <CheckCircle2 className="h-4 w-4" /> ถูกต้องแม่นยำ!
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-black text-red-600 dark:text-red-400 bg-red-500/10 px-3 py-1.5 rounded-xl border border-red-500/20">
                              <X className="h-4 w-4" /> ยังไม่ถูกต้อง (เฉลย: {q.targetSentence})
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleResetG2(q.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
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

          {/* Game 3: Vocab Matching Game */}
          <div className="rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    เกมที่ 3: จับคู่คำศัพท์ภาษาจีนกับความหมายไทย (Vocab Match)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    คลิกเลือกคำศัพท์จีนซ้ายมือ แล้วคลิกจับคู่ความหมายไทยขวามือ (5 คู่)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  คะแนน: {g3Score} / {game3Pairs.length}
                </span>
                <button
                  type="button"
                  onClick={handleResetG3}
                  className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> รีเซ็ตเกม
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left: Chinese Words */}
              <div className="space-y-3">
                <span className="text-xs font-black text-red-600 dark:text-red-400 block mb-1 uppercase tracking-wider">
                  1. เลือกคำศัพท์ภาษาจีน
                </span>
                {game3Pairs.map((pair) => {
                  const isMatched = g3Matches[pair.id] === pair.id;
                  const isSelected = selectedZh?.id === pair.id;

                  let cardStyle =
                    "bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-emerald-500";
                  if (isMatched) {
                    cardStyle =
                      "bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-black";
                  } else if (isSelected) {
                    cardStyle =
                      "bg-amber-500/20 border-amber-500 text-amber-600 dark:text-amber-400 font-black ring-2 ring-amber-400";
                  }

                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={isMatched}
                      onClick={() => handleG3ZhClick(pair)}
                      className={`w-full p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${cardStyle}`}
                    >
                      {pair.image && (
                        <img
                          src={pair.image}
                          alt={pair.zh}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-xl font-black">{pair.zh}</div>
                        <div className="text-xs font-bold text-amber-600 dark:text-amber-400">
                          ({pair.pinyin})
                        </div>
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
                          className="p-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white transition-all cursor-pointer shrink-0"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right: Thai Meanings */}
              <div className="space-y-3">
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 block mb-1 uppercase tracking-wider">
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
                      className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isMatched
                          ? "bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-black cursor-not-allowed"
                          : "bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-emerald-500"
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
      )}
    </div>
  );
}

export default SubjectL14;
