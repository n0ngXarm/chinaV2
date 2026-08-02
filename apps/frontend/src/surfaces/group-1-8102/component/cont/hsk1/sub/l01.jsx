import React, { useState, useEffect } from "react";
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

// Inline Custom Icons
function Sliders({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  );
}
function Gamepad2({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5M9 5m6 0a3 3 0 013 3v8a3 3 0 01-3 3H9a3 3 0 01-3-3V8a3 3 0 013-3h6zM6 11h4m-2-2v4m7-2h.01M17 13h.01" />
    </svg>
  );
}
function Zap({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

const getAssetPath = (filename) => {
  try {
    return new URL(`../../../../doc/HSK1/lesson-01/assets/vocabulary/${filename}`, import.meta.url).href;
  } catch (e) {
    return `/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/${filename}`;
  }
};
const AI_XIAOYU_FALLBACK = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80";

// Web Audio API Sound Effects
const playSuccessSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx(); const now = ctx.currentTime;
    const o1 = ctx.createOscillator(); const g1 = ctx.createGain();
    o1.type="sine"; o1.frequency.setValueAtTime(523.25,now); g1.gain.setValueAtTime(0.15,now); g1.gain.exponentialRampToValueAtTime(0.001,now+0.3);
    o1.connect(g1); g1.connect(ctx.destination); o1.start(now); o1.stop(now+0.3);
    const o2 = ctx.createOscillator(); const g2 = ctx.createGain();
    o2.type="sine"; o2.frequency.setValueAtTime(659.25,now+0.1); g2.gain.setValueAtTime(0.2,now+0.1); g2.gain.exponentialRampToValueAtTime(0.001,now+0.5);
    o2.connect(g2); g2.connect(ctx.destination); o2.start(now+0.1); o2.stop(now+0.5);
  } catch(e){}
};
const playErrorSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx(); const now = ctx.currentTime;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type="sawtooth"; o.frequency.setValueAtTime(150,now); o.frequency.linearRampToValueAtTime(100,now+0.25);
    g.gain.setValueAtTime(0.2,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.25);
    o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now+0.25);
  } catch(e){}
};

// ============================
// DATA: 20 Everyday Phrases
// ============================
const ESSENTIAL_20_PHRASES = [
  { id: 1, category: "greeting", zh: "你好", pinyin: "nǐ hǎo", th: "สวัสดี", note: "ใช้ทักทายทั่วไปได้ทุกเวลา" },
  { id: 2, category: "greeting", zh: "你好吗？", pinyin: "nǐ hǎo ma?", th: "คุณสบายดีไหม?", note: "ถามสารทุกข์สุขดิบ" },
  { id: 3, category: "greeting", zh: "我很好", pinyin: "wǒ hěn hǎo", th: "ฉันสบายดีมาก", note: "ตอบรับพื้นฐาน" },
  { id: 4, category: "courtesy", zh: "谢谢", pinyin: "xièxie", th: "ขอบคุณ", note: "คำขอบคุณยอดนิยม" },
  { id: 5, category: "courtesy", zh: "不客气", pinyin: "bú kèqi", th: "ยินดีครับ/ค่ะ", note: "ตอบรับขอบคุณ" },
  { id: 6, category: "greeting", zh: "再见", pinyin: "zàijiàn", th: "ลาก่อน", note: "กล่าวลา" },
  { id: 7, category: "courtesy", zh: "对不起", pinyin: "duìbuqǐ", th: "ขอโทษ", note: "แสดงความเสียใจ" },
  { id: 8, category: "courtesy", zh: "没关系", pinyin: "méi guānxi", th: "ไม่เป็นไร", note: "ตอบรับขอโทษ" },
  { id: 9, category: "courtesy", zh: "请问", pinyin: "qǐngwèn", th: "ขอถามหน่อย", note: "ขึ้นต้นถามทาง" },
  { id: 10, category: "intro", zh: "你叫什么名字？", pinyin: "nǐ jiào shénme míngzi?", th: "คุณชื่ออะไร?", note: "ถามชื่อยอดฮิต" },
  { id: 11, category: "intro", zh: "我叫李文", pinyin: "wǒ jiào Lǐ Wén", th: "ฉันชื่อหลี่เหวิน", note: "แนะนำชื่อ" },
  { id: 12, category: "intro", zh: "很高兴认识你", pinyin: "hěn gāoxìng rènshi nǐ", th: "ยินดีที่ได้รู้จัก", note: "เจอกันครั้งแรก" },
  { id: 13, category: "intro", zh: "我是中国人", pinyin: "wǒ shì Zhōngguórén", th: "ฉันเป็นคนจีน", note: "บอกสัญชาติ" },
  { id: 14, category: "intro", zh: "你是哪国人？", pinyin: "nǐ shì nǎ guó rén?", th: "คุณเป็นคนประเทศไหน?", note: "ถามสัญชาติ" },
  { id: 15, category: "greeting", zh: "早上好", pinyin: "zǎoshang hǎo", th: "สวัสดีตอนเช้า", note: "ทักทายช่วงเช้า" },
  { id: 16, category: "greeting", zh: "晚安", pinyin: "wǎn'ān", th: "ราตรีสวัสดิ์", note: "บอกเข้านอน" },
  { id: 17, category: "greeting", zh: "明天见", pinyin: "míngtiān jiàn", th: "พรุ่งนี้เจอกัน", note: "ลานัดพบ" },
  { id: 18, category: "daily", zh: "加油", pinyin: "jiāyóu", th: "สู้ๆ", note: "ให้กำลังใจ" },
  { id: 19, category: "daily", zh: "没问题", pinyin: "méi wèntí", th: "ไม่มีปัญหา", note: "ตกลงง่ายๆ" },
  { id: 20, category: "daily", zh: "好的", pinyin: "hǎo de", th: "ตกลง / โอเค", note: "ตอบรับสั้นๆ" }
];

// ============================
// DATA: 20 Vocabulary (lesson doc)
// ============================
const HAS_IMAGE = ["cha","gou","mao","beizi","xuesheng"];
const MAIN_20_VOCAB = [
  { id:"cha", word:"茶", pinyin:"chá", th:"ชา", en:"Tea", emoji:"🍵", file:"cha.png" },
  { id:"gou", word:"狗", pinyin:"gǒu", th:"สุนัข", en:"Dog", emoji:"🐕", file:"gou.png" },
  { id:"mao", word:"猫", pinyin:"māo", th:"แมว", en:"Cat", emoji:"🐱", file:"mao.png" },
  { id:"cai", word:"菜", pinyin:"cài", th:"ผัก / อาหาร", en:"Vegetable", emoji:"🥬" },
  { id:"beizi", word:"杯子", pinyin:"bēizi", th:"แก้วน้ำ", en:"Cup", emoji:"🥤", file:"beizi.png" },
  { id:"xuesheng", word:"学生", pinyin:"xuéshēng", th:"นักเรียน", en:"Student", emoji:"👨‍🎓", file:"xuesheng.png" },
  { id:"laoshi", word:"老师", pinyin:"lǎoshī", th:"ครู", en:"Teacher", emoji:"👩‍🏫" },
  { id:"jidan", word:"鸡蛋", pinyin:"jīdàn", th:"ไข่ไก่", en:"Egg", emoji:"🥚" },
  { id:"kou", word:"口", pinyin:"kǒu", th:"ปาก", en:"Mouth", emoji:"👄" },
  { id:"fan", word:"饭", pinyin:"fàn", th:"ข้าว", en:"Rice/Meal", emoji:"🍚" },
  { id:"he", word:"喝", pinyin:"hē", th:"ดื่ม", en:"Drink", emoji:"🧃" },
  { id:"er", word:"二", pinyin:"èr", th:"สอง", en:"Two", emoji:"✌️" },
  { id:"nihao", word:"你好", pinyin:"nǐ hǎo", th:"สวัสดี", en:"Hello", emoji:"👋" },
  { id:"pengyou", word:"朋友", pinyin:"péngyou", th:"เพื่อน", en:"Friend", emoji:"🤝" },
  { id:"mianbao", word:"面包", pinyin:"miànbāo", th:"ขนมปัง", en:"Bread", emoji:"🍞" },
  { id:"meimei", word:"妹妹", pinyin:"mèimei", th:"น้องสาว", en:"Younger Sister", emoji:"👧" },
  { id:"fangjian", word:"房间", pinyin:"fángjiān", th:"ห้อง", en:"Room", emoji:"🏠" },
  { id:"baitian", word:"白天", pinyin:"báitiān", th:"กลางวัน", en:"Daytime", emoji:"☀️" },
  { id:"fandian", word:"饭店", pinyin:"fàndiàn", th:"ร้านอาหาร", en:"Restaurant", emoji:"🍽️" },
  { id:"diannao", word:"电脑", pinyin:"diànnǎo", th:"คอมพิวเตอร์", en:"Computer", emoji:"💻" }
];

// ============================
// DATA: 6 Dialogue Scenarios
// ============================
const DIALOGUE_SCENARIOS = [
  { id:1, title:"👋 ทักทายเพื่อน", desc:"การทักทายทั่วไป", lines:[
    { speaker:"A", zh:"你好！", pinyin:"Nǐ hǎo!", th:"สวัสดี!" },
    { speaker:"B", zh:"你好！", pinyin:"Nǐ hǎo!", th:"สวัสดี!" }
  ]},
  { id:2, title:"👥 ทักทายกลุ่ม", desc:"ทักทายหลายคนพร้อมกัน", lines:[
    { speaker:"A", zh:"你好！", pinyin:"Nǐ hǎo!", th:"สวัสดี!" },
    { speaker:"B", zh:"你们好！", pinyin:"Nǐmen hǎo!", th:"สวัสดีทุกคน!" }
  ]},
  { id:3, title:"🙏 ขอบคุณ & ตอบรับ", desc:"แสดงความขอบคุณ", lines:[
    { speaker:"A", zh:"谢谢！", pinyin:"Xièxie!", th:"ขอบคุณ!" },
    { speaker:"B", zh:"不客气！", pinyin:"Bú kèqi!", th:"ยินดีค่ะ!" }
  ]},
  { id:4, title:"😔 ขอโทษ & ให้อภัย", desc:"กล่าวขอโทษและตอบรับ", lines:[
    { speaker:"A", zh:"对不起！", pinyin:"Duìbuqǐ!", th:"ขอโทษค่ะ!" },
    { speaker:"B", zh:"没关系！", pinyin:"Méi guānxi!", th:"ไม่เป็นไรค่ะ!" }
  ]},
  { id:5, title:"🙋 แนะนำตัว", desc:"ถามชื่อและแนะนำตนเอง", lines:[
    { speaker:"A", zh:"你叫什么名字？", pinyin:"Nǐ jiào shénme míngzi?", th:"คุณชื่ออะไร?" },
    { speaker:"B", zh:"我叫李文。很高兴认识你！", pinyin:"Wǒ jiào Lǐ Wén. Hěn gāoxìng rènshi nǐ!", th:"ฉันชื่อหลี่เหวิน ยินดีที่ได้รู้จัก!" }
  ]},
  { id:6, title:"🍵 ชวนดื่มชา", desc:"ชักชวนในชีวิตประจำวัน", lines:[
    { speaker:"A", zh:"你想喝茶吗？", pinyin:"Nǐ xiǎng hē chá ma?", th:"คุณอยากดื่มชาไหม?" },
    { speaker:"B", zh:"好的，谢谢！", pinyin:"Hǎo de, xièxie!", th:"ตกลง ขอบคุณค่ะ!" }
  ]}
];

// ============================
// DATA: Initials & Finals Reference
// ============================
const INITIALS_DATA = [
  { initial:"b", example:"八", pinyin:"bā", th:"แปด" },
  { initial:"p", example:"怕", pinyin:"pà", th:"กลัว" },
  { initial:"m", example:"妈", pinyin:"mā", th:"แม่" },
  { initial:"f", example:"饭", pinyin:"fàn", th:"ข้าว" },
  { initial:"d", example:"大", pinyin:"dà", th:"ใหญ่" },
  { initial:"t", example:"他", pinyin:"tā", th:"เขา" },
  { initial:"n", example:"你", pinyin:"nǐ", th:"คุณ" },
  { initial:"l", example:"老", pinyin:"lǎo", th:"เก่า/แก่" },
  { initial:"g", example:"狗", pinyin:"gǒu", th:"สุนัข" },
  { initial:"k", example:"口", pinyin:"kǒu", th:"ปาก" },
  { initial:"h", example:"喝", pinyin:"hē", th:"ดื่ม" }
];
const FINALS_DATA = [
  { final:"a", example:"八", pinyin:"bā", th:"แปด" },
  { final:"o", example:"波", pinyin:"bō", th:"คลื่น" },
  { final:"e", example:"喝", pinyin:"hē", th:"ดื่ม" },
  { final:"i", example:"你", pinyin:"nǐ", th:"คุณ" },
  { final:"u", example:"五", pinyin:"wǔ", th:"ห้า" },
  { final:"er", example:"二", pinyin:"èr", th:"สอง" },
  { final:"ai", example:"白", pinyin:"bái", th:"ขาว" },
  { final:"ei", example:"北", pinyin:"běi", th:"เหนือ" },
  { final:"ao", example:"猫", pinyin:"māo", th:"แมว" },
  { final:"ou", example:"狗", pinyin:"gǒu", th:"สุนัข" },
  { final:"an", example:"饭", pinyin:"fàn", th:"ข้าว" },
  { final:"en", example:"们", pinyin:"men", th:"พวก" },
  { final:"ang", example:"房", pinyin:"fáng", th:"ห้อง" },
  { final:"eng", example:"朋", pinyin:"péng", th:"เพื่อน" },
  { final:"ong", example:"东", pinyin:"dōng", th:"ตะวันออก" }
];

// ============================
// DATA: Exercises
// ============================
const TONE_DRILL = [
  { id:1, tones:["ā","á","ǎ","à"], chars:["阿","啊","啊","啊"] },
  { id:2, tones:["ē","é","ě","è"], chars:["鹅","额","恶","饿"] },
  { id:3, tones:["dā","dá","dǎ","dà"], chars:["搭","答","打","大"] },
  { id:4, tones:["kē","ké","kě","kè"], chars:["科","壳","可","课"] },
  { id:5, tones:["ér","ěr","èr"], chars:["儿","耳","二"] }
];
const TRANSLATION_QUIZ = [
  { id:1, th:"ชา", answer:"茶", options:["茶","菜","饭","喝"] },
  { id:2, th:"ครู", answer:"老师", options:["学生","老师","朋友","妹妹"] },
  { id:3, th:"คอมพิวเตอร์", answer:"电脑", options:["电脑","房间","饭店","面包"] },
  { id:4, th:"สวัสดี", answer:"你好", options:["再见","谢谢","你好","对不起"] },
  { id:5, th:"เพื่อน", answer:"朋友", options:["妹妹","老师","学生","朋友"] }
];
const DIALOGUE_MATCH = [
  { id:1, q:"你好！", qTh:"สวัสดี!", a:"你好！", aTh:"สวัสดี!" },
  { id:2, q:"谢谢！", qTh:"ขอบคุณ!", a:"不客气！", aTh:"ยินดีค่ะ!" },
  { id:3, q:"对不起！", qTh:"ขอโทษ!", a:"没关系！", aTh:"ไม่เป็นไร!" },
  { id:4, q:"你叫什么名字？", qTh:"คุณชื่ออะไร?", a:"我叫李文。", aTh:"ฉันชื่อหลี่เหวิน" },
  { id:5, q:"你想喝茶吗？", qTh:"อยากดื่มชาไหม?", a:"好的，谢谢！", aTh:"ตกลง ขอบคุณค่ะ!" }
];
const SHUFFLED_ANSWERS = [DIALOGUE_MATCH[2], DIALOGUE_MATCH[4], DIALOGUE_MATCH[0], DIALOGUE_MATCH[3], DIALOGUE_MATCH[1]];

// ============================
// COMPONENT
// ============================
export function SubjectL01({ onBack }) {
  const [activeSpeechText, setActiveSpeechText] = useState(null);
  const [voicePaceMode, setVoicePaceMode] = useState("normal");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [voiceStatus, setVoiceStatus] = useState("loading");
  const chineseVoiceRef = React.useRef(null);

  // Voice Resolution Engine
  const resolveChineseVoice = React.useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) { setVoiceStatus("unavailable"); return; }
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;
    const femaleChinese = voices.find(v => /^zh[-_]/i.test(v.lang) && /xiaoxiao|yaoyao|huihui|lili|female|Google.*中文|Google.*Chinese|Google.*Mandarin/i.test(v.name));
    const anyChinese = voices.find(v => /^zh[-_]/i.test(v.lang));
    const namedChinese = voices.find(v => /chinese|mandarin|cmn|zhongwen|putonghua/i.test(v.name));
    const resolved = femaleChinese || anyChinese || namedChinese || null;
    if (resolved) { chineseVoiceRef.current = resolved; setVoiceStatus("ready"); }
    else { chineseVoiceRef.current = null; setVoiceStatus("unavailable"); }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) { setVoiceStatus("unavailable"); return; }
    resolveChineseVoice();
    const synth = window.speechSynthesis;
    synth.addEventListener("voiceschanged", resolveChineseVoice);
    const t = setTimeout(() => { if (!chineseVoiceRef.current) resolveChineseVoice(); }, 1000);
    return () => { synth.removeEventListener("voiceschanged", resolveChineseVoice); clearTimeout(t); };
  }, [resolveChineseVoice]);

  const speak = (chineseText, customRate = null) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!chineseVoiceRef.current) { setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน"); setTimeout(() => setActiveSpeechText(null), 2000); return; }
    window.speechSynthesis.cancel();
    const rate = customRate || (voicePaceMode === "slow" ? 0.65 : 0.88);
    const u = new SpeechSynthesisUtterance(chineseText);
    u.voice = chineseVoiceRef.current; u.lang = chineseVoiceRef.current.lang; u.rate = rate; u.pitch = 1.12;
    u.onstart = () => setActiveSpeechText(chineseText); u.onend = () => setActiveSpeechText(null); u.onerror = () => setActiveSpeechText(null);
    window.speechSynthesis.speak(u);
  };

  const playWelcomeVoice = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!chineseVoiceRef.current) { setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน"); setTimeout(() => setActiveSpeechText(null), 2500); return; }
    window.speechSynthesis.cancel();
    const msg = "你好！我是AI小语，欢迎来到智能中文课堂！让我们开始学习吧！";
    const u = new SpeechSynthesisUtterance(msg);
    u.voice = chineseVoiceRef.current; u.lang = chineseVoiceRef.current.lang; u.rate = voicePaceMode === "slow" ? 0.65 : 0.88; u.pitch = 1.15;
    u.onstart = () => setActiveSpeechText(msg); u.onend = () => setActiveSpeechText(null); u.onerror = () => setActiveSpeechText(null);
    window.speechSynthesis.speak(u);
  };

  // Speak dialogue scenario (both lines in sequence)
  const speakDialogue = (lines) => {
    if (!chineseVoiceRef.current) { setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน"); setTimeout(() => setActiveSpeechText(null), 2000); return; }
    window.speechSynthesis.cancel();
    const allText = lines.map(l => l.zh).join("。");
    const u = new SpeechSynthesisUtterance(allText);
    u.voice = chineseVoiceRef.current; u.lang = chineseVoiceRef.current.lang; u.rate = voicePaceMode === "slow" ? 0.55 : 0.78; u.pitch = 1.12;
    u.onstart = () => setActiveSpeechText(allText); u.onend = () => setActiveSpeechText(null); u.onerror = () => setActiveSpeechText(null);
    window.speechSynthesis.speak(u);
  };

  const [imgErrors, setImgErrors] = useState({});
  const handleImageError = (id) => setImgErrors(prev => ({ ...prev, [id]: true }));
  const [aiImgError, setAiImgError] = useState(false);
  const aiAvatarSrc = aiImgError ? AI_XIAOYU_FALLBACK : getAssetPath("ai_xiaoyu.png");

  // Phase 1 States
  const [audioSpeed, setAudioSpeed] = useState(0.85);
  const [selectedVocab, setSelectedVocab] = useState(MAIN_20_VOCAB[0]);
  const filteredPhrases = ESSENTIAL_20_PHRASES.filter(p => selectedCategory === "all" || p.category === selectedCategory);

  // Phase 2: Original Games
  const [g1Ans, setG1Ans] = useState({});
  const g1Q = [
    { id:1, target:"bā", audio:"八", opts:["bā","pá","mǎ","fà"] },
    { id:2, target:"máo", audio:"毛", opts:["mā","máo","mǎo","mào"] },
    { id:3, target:"gǒu", audio:"狗", opts:["gōu","góu","gǒu","gòu"] },
    { id:4, target:"chá", audio:"茶", opts:["chā","chá","chǎ","chà"] },
    { id:5, target:"xué", audio:"学", opts:["xiē","xué","xǔe","xuè"] }
  ];
  const [g2Ans, setG2Ans] = useState({});
  const g2Q = [
    { id:1, audio:"八", fin:"ā", tgt:"b", opts:["b","p","m","f"] },
    { id:2, audio:"他", fin:"ā", tgt:"t", opts:["d","t","n","l"] },
    { id:3, audio:"狗", fin:"ǒu", tgt:"g", opts:["g","k","h","j"] },
    { id:4, audio:"茶", fin:"á", tgt:"ch", opts:["zh","ch","sh","r"] },
    { id:5, audio:"喝", fin:"ē", tgt:"h", opts:["g","k","h","f"] }
  ];
  const [selMatch, setSelMatch] = useState(null);
  const [g3Match, setG3Match] = useState({});
  const MATCH_5 = MAIN_20_VOCAB.filter(v => HAS_IMAGE.includes(v.id));

  // Phase 2: New Exercises
  const [toneDone, setToneDone] = useState({});
  const [transAns, setTransAns] = useState({});
  const [selDlgQ, setSelDlgQ] = useState(null);
  const [dlgMatch, setDlgMatch] = useState({});

  // Scoring
  const g1Score = g1Q.filter(q => g1Ans[q.id] === q.target).length;
  const g2Score = g2Q.filter(q => g2Ans[q.id] === q.tgt).length;
  const g3Score = Object.keys(g3Match).filter(k => g3Match[k] === k).length;
  const toneScore = Object.values(toneDone).filter(Boolean).length;
  const transScore = TRANSLATION_QUIZ.filter(q => transAns[q.id] === q.answer).length;
  const dlgScore = DIALOGUE_MATCH.filter(q => dlgMatch[q.id] === q.a).length;
  const totalScore = g1Score + g2Score + g3Score + toneScore + transScore + dlgScore;
  const maxScore = 30;

  const resetAll = () => {
    setG1Ans({}); setG2Ans({}); setG3Match({}); setSelMatch(null);
    setToneDone({}); setTransAns({}); setSelDlgQ(null); setDlgMatch({});
  };

  // Helper: Vocab card renderer
  const VocabCard = ({ item, small }) => {
    const hasFile = item.file && HAS_IMAGE.includes(item.id);
    const hasErr = imgErrors[item.id];
    return (
      <div className={`rounded-2xl border border-slate-800 bg-slate-950/80 hover:border-red-500/40 transition-all p-3 flex flex-col items-center gap-1.5 ${small ? "" : "p-4"}`}>
        {hasFile && !hasErr ? (
          <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative">
            <img src={getAssetPath(item.file)} alt={item.word} onError={() => handleImageError(item.id)} className="w-full h-full object-cover" />
            <button type="button" onClick={(e) => { e.stopPropagation(); speak(item.word); }} className="absolute top-1 right-1 p-1 rounded-lg bg-slate-950/80 text-amber-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30" title="ฟังเสียง">
              <Volume2 className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 flex items-center justify-center relative">
            <span className="text-4xl">{item.emoji}</span>
            <button type="button" onClick={(e) => { e.stopPropagation(); speak(item.word); }} className="absolute top-1 right-1 p-1 rounded-lg bg-slate-950/80 text-amber-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30" title="ฟังเสียง">
              <Volume2 className="h-3 w-3" />
            </button>
          </div>
        )}
        <div className="text-lg font-black text-red-400">{item.word}</div>
        <div className="text-[11px] font-bold text-amber-300">{item.pinyin}</div>
        <div className="text-[10px] text-slate-300">{item.th}</div>
      </div>
    );
  };

  return (
    <div className="space-y-12 animate-fade-in max-w-5xl mx-auto pb-20 px-2 sm:px-4 text-slate-100">
      {onBack && (
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-slate-900/90 px-4 py-2.5 text-xs font-bold text-amber-300 hover:bg-red-500/20 transition-all shadow-md backdrop-blur-md">
          <ArrowLeft className="h-4 w-4" /> กลับสู่รายการบทเรียน HSK 1
        </button>
      )}

      {/* ========== WELCOME HERO ========== */}
      <header className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/90 via-slate-900/95 to-slate-950 p-6 sm:p-10 backdrop-blur-xl shadow-[0_0_40px_rgba(239,68,68,0.18)] space-y-6">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-red-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> AI System: Online
            </span>
            {voiceStatus === "ready" ? (
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Voice: 中文 Ready ✓
              </span>
            ) : voiceStatus === "loading" ? (
              <span className="rounded-full bg-amber-500/20 px-3 py-1 text-[10px] font-bold text-amber-300 border border-amber-500/40 flex items-center gap-1.5 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Voice: Loading...
              </span>
            ) : (
              <span className="rounded-full bg-red-500/20 px-3 py-1 text-[10px] font-bold text-red-300 border border-red-500/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> ⚠️ No Chinese Voice
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 bg-slate-950/90 px-3 py-1 rounded-2xl border border-amber-500/30 text-xs font-bold text-amber-300">
            <span className="text-[11px] text-slate-400 mr-1">ความเร็วเสียง:</span>
            <button type="button" onClick={() => setVoicePaceMode("slow")} className={`px-2.5 py-1 rounded-xl transition-all ${voicePaceMode==="slow"?"bg-amber-500 text-black font-black":"text-slate-400 hover:text-white"}`}>🐢 ช้า</button>
            <button type="button" onClick={() => setVoicePaceMode("normal")} className={`px-2.5 py-1 rounded-xl transition-all ${voicePaceMode==="normal"?"bg-amber-500 text-black font-black":"text-slate-400 hover:text-white"}`}>⚡️ ปกติ</button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10 pt-2">
          <div className="relative group cursor-pointer" onClick={playWelcomeVoice} title="คลิกฟังเสียงต้อนรับภาษาจีน!">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-red-500 via-amber-400 to-red-500 opacity-75 blur group-hover:opacity-100 transition duration-500 animate-pulse" />
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-slate-950 border-2 border-amber-400/80 shrink-0 shadow-2xl group-hover:scale-105 transition-transform duration-300">
              <img src={aiAvatarSrc} alt="AI เสี่ยวอวี่" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-2 rounded-full bg-red-600/90 text-amber-300 border border-amber-400 shadow-lg flex items-center gap-1 text-xs font-bold">
                  <Volume2 className="h-5 w-5 animate-bounce text-amber-300" /> ฟังเสียง 🔊
                </div>
              </div>
              {activeSpeechText && (
                <div className="absolute bottom-0 inset-x-0 bg-slate-950/90 p-1 flex items-center justify-center gap-1 border-t border-amber-500/40">
                  <span className="w-1.5 h-3 bg-amber-400 animate-bounce" /><span className="w-1.5 h-5 bg-red-500 animate-bounce delay-75" /><span className="w-1.5 h-2 bg-amber-300 animate-bounce delay-150" /><span className="w-1.5 h-4 bg-emerald-400 animate-bounce delay-100" />
                  <span className="text-[10px] font-black text-amber-300 ml-1">กำลังพูด...</span>
                </div>
              )}
            </div>
            <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-red-600 text-[10px] font-black text-white shadow-md border border-red-400 flex items-center gap-1"><Zap className="h-3 w-3" /> AI 小语</span>
          </div>
          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="inline-block px-3 py-1 rounded-xl bg-red-500/20 border border-red-500/30 text-xs font-bold text-red-300 mb-1">🤖 HSK 1 Lesson 01</div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">AI 小语，你好！</h1>
            <p className="text-sm sm:text-base font-bold text-amber-300">AI Xiǎoyǔ, nǐ hǎo! (สวัสดี AI เสี่ยวอวี่!)</p>
            <p className="text-xs text-slate-300">(💡 <em>คลิกที่รูปน้องเสี่ยวอวี่เพื่อฟังเสียงต้อนรับภาษาจีน!</em>)</p>
          </div>
        </div>
      </header>

      {/* ========== PHASE 1: LEARNING ========== */}
      <div className="space-y-10">
        <div className="flex items-center gap-3 border-b border-red-500/30 pb-3">
          <span className="px-3.5 py-1 rounded-xl bg-red-600 text-white font-black text-xs uppercase tracking-wider shadow-md">Phase 1</span>
          <h2 className="text-2xl font-black text-white">📘 ส่วนบทเรียน Interactive</h2>
        </div>

        {/* S1: 20 Everyday Phrases */}
        <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20"><BookOpen className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">ส่วนที่ 1: 20 ประโยคสนทนาติดปาก</h3>
                <p className="text-xs text-slate-400">ฝึกฟังและออกเสียง 20 ประโยคจีนที่ใช้บ่อยที่สุด</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              {[{id:"all",l:"🌟 ทั้งหมด"},{id:"greeting",l:"👋 ทักทาย"},{id:"courtesy",l:"🙏 มารยาท"},{id:"intro",l:"🙋‍♂️ แนะนำตัว"},{id:"daily",l:"⚡️ ติดปาก"}].map(c => (
                <button key={c.id} type="button" onClick={() => setSelectedCategory(c.id)} className={`px-2.5 py-1 rounded-lg font-bold transition-all ${selectedCategory===c.id?"bg-red-600 text-white shadow-md":"text-slate-400 hover:text-white"}`}>{c.l}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredPhrases.map(p => (
              <div key={p.id} className={`rounded-2xl p-4 border transition-all flex flex-col justify-between space-y-2 ${activeSpeechText===p.zh?"bg-slate-950 border-amber-400 ring-2 ring-amber-400/50":"bg-slate-950/80 border-slate-800 hover:border-red-500/40"}`}>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800">#{p.id}</span>
                    <button type="button" onClick={() => speak(p.zh)} className="p-1.5 rounded-lg bg-red-600/20 text-red-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30 flex items-center gap-1 text-[11px] font-bold"><Volume2 className="h-3.5 w-3.5" />ฟัง</button>
                  </div>
                  <div className="text-2xl font-black text-red-400 pt-1">{p.zh}</div>
                  <div className="text-xs font-bold text-amber-300">{p.pinyin}</div>
                  <div className="text-xs text-slate-200">{p.th}</div>
                </div>
                <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-800/80 italic">💡 {p.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* S2: Tone Lab */}
        <section className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20"><Flame className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">ส่วนที่ 2: ห้องปฏิบัติการวรรณยุกต์ (Tone Lab)</h3>
              <p className="text-xs text-slate-400">ทดลองฟังเสียงวรรณยุกต์ 4 เสียง พร้อมปรับความเร็ว</p>
            </div>
          </div>
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300"><Sliders className="h-4 w-4" /> ความเร็วเสียง: {audioSpeed}x</div>
            <input type="range" min="0.5" max="1.5" step="0.1" value={audioSpeed} onChange={e => setAudioSpeed(parseFloat(e.target.value))} className="w-full sm:w-64 accent-amber-500 cursor-pointer" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { tone:"一声 (เสียง 1)", mark:"ā", pitch:"55", desc:"สูงราบสม่ำเสมอ", sample:"mā (妈 แม่)", text:"妈" },
              { tone:"二声 (เสียง 2)", mark:"á", pitch:"35", desc:"ขึ้นสูงจากกลาง", sample:"má (麻 ป่าน)", text:"麻" },
              { tone:"三声 (เสียง 3)", mark:"ǎ", pitch:"214", desc:"กดต่ำทุ้มลึก", sample:"mǎ (马 ม้า)", text:"马" },
              { tone:"四声 (เสียง 4)", mark:"à", pitch:"51", desc:"ตกจากสูงลงต่ำ", sample:"mà (骂 ด่า)", text:"骂" }
            ].map((t,i) => (
              <div key={i} className="rounded-2xl bg-slate-950/90 p-4 border border-amber-500/20 space-y-3 hover:border-amber-500/50 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400">{t.tone}</span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">Pitch {t.pitch}</span>
                </div>
                <div className="text-4xl font-black text-red-400 my-2">{t.mark}</div>
                <p className="text-xs text-slate-400">{t.desc}</p>
                <div className="text-xs font-semibold text-amber-300">ตัวอย่าง: {t.sample}</div>
                <button type="button" onClick={() => speak(t.text, audioSpeed)} className="w-full py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-500/30 transition-colors">
                  <Volume2 className="h-4 w-4" /> ฟังเสียง
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* S3: 20 Vocabulary Gallery */}
        <section className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><BookOpen className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">ส่วนที่ 3: คลังคำศัพท์ 20 คำ (Vocabulary Gallery)</h3>
              <p className="text-xs text-slate-400">คำศัพท์ HSK1 บทที่ 1 ครบ 20 คำ — คลิก 🔊 เพื่อฟังเสียง</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {MAIN_20_VOCAB.map(item => <VocabCard key={item.id} item={item} />)}
          </div>
        </section>

        {/* S4: Initials & Finals Reference */}
        <section className="rounded-3xl border border-cyan-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"><BookOpen className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">ส่วนที่ 4: ตารางพยัญชนะต้น & สระ (Initials & Finals)</h3>
              <p className="text-xs text-slate-400">ตารางอ้างอิง 11 พยัญชนะต้น (声母) + 15 สระ (韵母) พร้อมตัวอย่าง</p>
            </div>
          </div>

          {/* Initials */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-cyan-300">🔤 พยัญชนะต้น (声母 Initials) — 11 ตัว</h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {INITIALS_DATA.map((d,i) => (
                <div key={i} className="rounded-xl bg-slate-950 p-3 border border-slate-800 hover:border-cyan-500/40 transition-all text-center space-y-1">
                  <div className="text-2xl font-black text-cyan-400">{d.initial}</div>
                  <div className="text-xs text-slate-400">{d.example} ({d.pinyin})</div>
                  <div className="text-[10px] text-slate-500">{d.th}</div>
                  <button type="button" onClick={() => speak(d.example)} className="mt-1 px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 text-[10px] font-bold hover:bg-cyan-500/30 transition-colors flex items-center gap-1 mx-auto">
                    <Volume2 className="h-3 w-3" /> ฟัง
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Finals */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-cyan-300">🔡 สระ (韵母 Finals) — 15 ตัว</h4>
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-5 gap-2">
              {FINALS_DATA.map((d,i) => (
                <div key={i} className="rounded-xl bg-slate-950 p-3 border border-slate-800 hover:border-cyan-500/40 transition-all text-center space-y-1">
                  <div className="text-xl font-black text-amber-400">{d.final}</div>
                  <div className="text-xs text-slate-400">{d.example} ({d.pinyin})</div>
                  <div className="text-[10px] text-slate-500">{d.th}</div>
                  <button type="button" onClick={() => speak(d.example)} className="mt-1 px-2 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-[10px] font-bold hover:bg-amber-500/30 transition-colors flex items-center gap-1 mx-auto">
                    <Volume2 className="h-3 w-3" /> ฟัง
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* S5: 6 Dialogue Scenarios */}
        <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20"><MessageSquare className="h-6 w-6" /></div>
            <div>
              <h3 className="text-lg font-black text-white">ส่วนที่ 5: 6 สถานการณ์สนทนา (Dialogue Scenarios)</h3>
              <p className="text-xs text-slate-400">ฝึกฟังบทสนทนาจริง 6 สถานการณ์ — กดฟังทีละประโยคหรือทั้งบท</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DIALOGUE_SCENARIOS.map(d => (
              <div key={d.id} className="rounded-2xl bg-slate-950 p-5 border border-slate-800 space-y-4 hover:border-red-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-black text-white">{d.title}</h4>
                    <p className="text-[10px] text-slate-400">{d.desc}</p>
                  </div>
                  <button type="button" onClick={() => speakDialogue(d.lines)} className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold text-[10px] flex items-center gap-1 hover:bg-red-500 transition-colors shadow-md">
                    <Volume2 className="h-3.5 w-3.5" /> ฟังทั้งบท
                  </button>
                </div>
                <div className="space-y-3">
                  {d.lines.map((line, idx) => (
                    <div key={idx} className={`flex items-start gap-3 ${line.speaker==="B"?"flex-row-reverse":""}`}>
                      <span className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs ${line.speaker==="A"?"bg-amber-500/20 text-amber-300 border border-amber-500/30":"bg-red-500/20 text-red-300 border border-red-500/30"}`}>{line.speaker}</span>
                      <div className={`flex-1 rounded-2xl p-3 border space-y-1 ${line.speaker==="A"?"bg-slate-900 border-slate-800 rounded-tl-none":"bg-red-950/30 border-red-500/20 rounded-tr-none text-right"}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-black text-white">{line.zh}</span>
                          <button type="button" onClick={() => speak(line.zh)} className="p-1 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/40 transition-colors"><Volume2 className="h-3 w-3" /></button>
                        </div>
                        <div className="text-[11px] font-semibold text-amber-300">{line.pinyin}</div>
                        <div className="text-[10px] text-slate-300">{line.th}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ========== PHASE 2: PLAYGROUND ========== */}
      <div className="space-y-10 pt-6">
        <div className="flex items-center justify-between border-b border-amber-500/40 pb-3 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1 rounded-xl bg-amber-500 text-black font-black text-xs uppercase tracking-wider shadow-md">Phase 2</span>
            <h2 className="text-2xl font-black text-white">🎮 Playground & แบบฝึกหัด</h2>
          </div>
          <div className="text-xs font-bold text-amber-300 bg-amber-950/60 px-4 py-1.5 rounded-xl border border-amber-500/30">
            คะแนนรวม: {totalScore} / {maxScore}
          </div>
        </div>

        {/* G1: Audio Word Ring */}
        <section className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">เกม 1: เลือกพยางค์จากเสียง (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">กดฟังเสียงแล้วคลิกพยางค์ที่ถูกต้อง</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">{g1Score}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {g1Q.map(q => (
              <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">ข้อ {q.id}</span>
                  <button type="button" onClick={() => speak(q.audio)} className="px-3 py-1.5 rounded-xl bg-amber-500 text-black font-black text-xs flex items-center gap-1 shadow-md hover:bg-amber-400"><Volume2 className="h-4 w-4" /> ฟัง 🔊</button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {q.opts.map(o => {
                    const sel = g1Ans[q.id]===o, cor = o===q.target;
                    return <button key={o} type="button" onClick={() => { setG1Ans(p=>({...p,[q.id]:o})); cor?playSuccessSound():playErrorSound(); }}
                      className={`py-3 rounded-2xl border text-center font-bold text-sm transition-all ${sel?(cor?"bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-4 ring-emerald-500/40 font-black":"bg-red-500/20 border-red-500 text-red-300 ring-4 ring-red-500/40"):"bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500/40"}`}>{o}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* G2: Fill Initial */}
        <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">เกม 2: เติมพยัญชนะต้น (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">ฟังเสียงเต็มแล้วเลือกพยัญชนะต้น</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">{g2Score}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {g2Q.map(q => (
              <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">ข้อ {q.id}:</span>
                    <div className="text-xl font-black text-amber-400 bg-slate-900 px-3 py-1 rounded-xl border border-slate-800">
                      <span className="text-red-400 underline decoration-wavy underline-offset-4">{g2Ans[q.id]||"_"}</span><span>{q.fin}</span>
                    </div>
                  </div>
                  <button type="button" onClick={() => speak(q.audio)} className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center gap-1 shadow-md hover:bg-red-500"><Volume2 className="h-4 w-4" /> ฟัง 🔊</button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {q.opts.map(o => {
                    const sel = g2Ans[q.id]===o, cor = o===q.tgt;
                    return <button key={o} type="button" onClick={() => { setG2Ans(p=>({...p,[q.id]:o})); cor?playSuccessSound():playErrorSound(); }}
                      className={`py-2.5 rounded-xl border text-center font-bold text-sm transition-all ${sel?(cor?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black":"bg-red-500/20 border-red-500 text-red-300 font-black"):"bg-slate-900 border-slate-800 text-slate-200 hover:border-red-500/40"}`}>{o}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* G3: Click to Match (5 image vocab) */}
        <section className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">เกม 3: จับคู่คำศัพท์กับรูปภาพ (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">คลิกเลือกคำศัพท์ → คลิกจับคู่รูป</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">{g3Score}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-400 block mb-2">คลิกเลือกคำศัพท์</span>
              {MATCH_5.map(v => {
                const matched = g3Match[v.id]===v.id;
                return <button key={v.id} type="button" onClick={() => setSelMatch(v)}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${matched?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black":selMatch?.id===v.id?"bg-amber-500/20 border-amber-500 text-amber-300 ring-2 ring-amber-500/50":"bg-slate-950 border-slate-800 text-slate-200 hover:border-emerald-500/40"}`}>
                  <div className="flex items-center gap-3"><span className="text-lg font-black text-red-400">{v.word}</span><span className="text-xs font-bold text-amber-300">({v.pinyin})</span></div>
                  {matched && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                </button>;
              })}
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 block mb-2">คลิกจับคู่รูปภาพ</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[MATCH_5[2],MATCH_5[0],MATCH_5[4],MATCH_5[1],MATCH_5[3]].map(img => (
                  <button key={img.id} type="button" onClick={() => { if(selMatch){setG3Match(p=>({...p,[selMatch.id]:img.id})); selMatch.id===img.id?playSuccessSound():playErrorSound(); setSelMatch(null);} }}
                    className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-emerald-500 transition-all p-1">
                    <img src={getAssetPath(img.file)} alt="" onError={() => handleImageError(img.id)} className="w-full h-full object-cover rounded-xl" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs">คลิกจับคู่</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* E1: Tone Reading Drill */}
        <section className="rounded-3xl border border-purple-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">แบบฝึกหัด 1: ฝึกอ่านออกเสียงวรรณยุกต์ (5 กลุ่ม)</h3>
                <p className="text-xs text-slate-400">กดฟังเสียงแต่ละตัวอักษร ฝึกพูดตาม แล้วกดเช็ค ✅</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">{toneScore}/5</span>
          </div>
          <div className="space-y-3">
            {TONE_DRILL.map(group => (
              <div key={group.id} className={`bg-slate-950 p-4 rounded-2xl border transition-all ${toneDone[group.id]?"border-emerald-500/50 bg-emerald-950/20":"border-slate-800"}`}>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs font-bold text-slate-400">กลุ่ม {group.id}:</span>
                    {group.tones.map((tone, idx) => (
                      <button key={idx} type="button" onClick={() => speak(group.chars[idx])} className="px-3 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 transition-colors text-center">
                        <div className="text-lg font-black text-purple-300">{tone}</div>
                        <div className="text-[10px] text-slate-400">{group.chars[idx]}</div>
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={() => { setToneDone(p => ({...p, [group.id]: !p[group.id]})); if(!toneDone[group.id]) playSuccessSound(); }}
                    className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${toneDone[group.id]?"bg-emerald-500 text-black shadow-md":"bg-slate-900 text-slate-400 border border-slate-700 hover:border-emerald-500/50"}`}>
                    {toneDone[group.id] ? "✅ ฝึกแล้ว" : "☐ ฝึกพูดตามแล้วกดเช็ค"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* E2: Dialogue Match */}
        <section className="rounded-3xl border border-pink-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-pink-500/10 text-pink-400 border border-pink-500/20"><MessageSquare className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">แบบฝึกหัด 2: จับคู่บทสนทนา (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">คลิกคำถามซ้าย → คลิกคำตอบขวาที่ถูกต้อง</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">{dlgScore}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-pink-400 block mb-2">คำถาม (เลือกก่อน)</span>
              {DIALOGUE_MATCH.map(q => {
                const matched = dlgMatch[q.id] === q.a;
                return <button key={q.id} type="button" onClick={() => setSelDlgQ(q)}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${matched?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black":selDlgQ?.id===q.id?"bg-pink-500/20 border-pink-500 text-pink-300 ring-2 ring-pink-500/50":"bg-slate-950 border-slate-800 text-slate-200 hover:border-pink-500/40"}`}>
                  <div><span className="text-sm font-black text-white">{q.q}</span><span className="text-[10px] text-slate-400 ml-2">{q.qTh}</span></div>
                  {matched && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                </button>;
              })}
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 block mb-2">คำตอบ (จับคู่)</span>
              {SHUFFLED_ANSWERS.map(a => (
                <button key={a.id} type="button" onClick={() => { if(selDlgQ){setDlgMatch(p=>({...p,[selDlgQ.id]:a.a})); selDlgQ.a===a.a?playSuccessSound():playErrorSound(); setSelDlgQ(null);} }}
                  className="w-full p-3 rounded-2xl border border-slate-800 bg-slate-950 text-left hover:border-emerald-500/40 transition-all">
                  <span className="text-sm font-black text-white">{a.a}</span><span className="text-[10px] text-slate-400 ml-2">{a.aTh}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* E3: Translation Quiz */}
        <section className="rounded-3xl border border-orange-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-400 border border-orange-500/20"><Gamepad2 className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-black text-white">แบบฝึกหัด 3: แปลคำศัพท์ ไทย → จีน (5 ข้อ)</h3>
                <p className="text-xs text-slate-400">เห็นคำไทย → เลือกคำจีนที่ตรง</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30">{transScore}/5</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRANSLATION_QUIZ.map(q => (
              <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400">ข้อ {q.id}:</span>
                  <span className="text-lg font-black text-orange-400 bg-orange-500/10 px-4 py-1 rounded-xl border border-orange-500/30">{q.th}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {q.options.map(o => {
                    const sel = transAns[q.id]===o, cor = o===q.answer;
                    return <button key={o} type="button" onClick={() => { setTransAns(p=>({...p,[q.id]:o})); cor?playSuccessSound():playErrorSound(); }}
                      className={`py-3 rounded-xl border text-center font-bold text-sm transition-all ${sel?(cor?"bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black shadow-md":"bg-red-500/20 border-red-500 text-red-300 font-black"):"bg-slate-900 border-slate-800 text-slate-200 hover:border-orange-500/40"}`}>{o}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Diagnostic Center */}
        <section className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950/70 p-6 sm:p-10 text-center space-y-6 shadow-2xl backdrop-blur-xl">
          <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-amber-500/20 to-red-500/20 text-amber-300 border border-amber-500/40 shadow-inner mb-1"><Award className="h-10 w-10" /></div>
          <div>
            <h3 className="text-2xl sm:text-4xl font-black text-white">📊 AI Diagnostic Center</h3>
            <p className="text-xs text-slate-400 mt-1">สรุปคะแนนจากเกม 3 ข้อ + แบบฝึกหัด 3 ข้อ</p>
          </div>

          <div className="max-w-xl mx-auto p-5 rounded-2xl bg-slate-950/80 border border-red-500/30 text-left space-y-3 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400 cursor-pointer" onClick={playWelcomeVoice}><img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" /></div>
              <div>
                <div className="text-xs font-bold text-red-400">AI เสี่ยวอวี่ (Diagnostic Report)</div>
                <div className="text-xs text-amber-300 font-semibold">{totalScore>=24?"Status: Mastered 🚀":totalScore>=14?"Status: Intermediate ⚡️":"Status: Need Practice 🔄"}</div>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed italic">
              {totalScore>=24?`"ยอดเยี่ยมค่ะ! คะแนน ${totalScore}/${maxScore} ระดับเหรียญทอง! คุณเข้าใจพินอิน วรรณยุกต์ คำศัพท์ และบทสนทนาแม่นยำมาก!"`:totalScore>=14?`"ทำได้ดีค่ะ! ${totalScore}/${maxScore} ลองกลับไปทบทวนแล้วเล่นใหม่เพื่อเก็บคะแนนเต็มนะคะ!"`:`"ไม่ต้องกังวลค่ะ! ค่อยๆ ฝึกฟังในเฟส 1 แล้วกลับมาเล่นใหม่ได้ไม่จำกัด!"`}
            </p>
          </div>

          <div className="inline-flex items-center justify-center gap-3 bg-slate-950/90 px-6 py-4 rounded-2xl border border-slate-800 shadow-md flex-wrap">
            {[
              {l:"เกม 1",s:g1Score,m:5,c:"text-amber-400"},
              {l:"เกม 2",s:g2Score,m:5,c:"text-red-400"},
              {l:"เกม 3",s:g3Score,m:5,c:"text-emerald-400"},
              {l:"ฝึกอ่าน",s:toneScore,m:5,c:"text-purple-400"},
              {l:"จับคู่สนทนา",s:dlgScore,m:5,c:"text-pink-400"},
              {l:"แปลคำ",s:transScore,m:5,c:"text-orange-400"}
            ].map((x,i) => (
              <div key={i} className="text-xs text-slate-400 font-bold">{x.l}: <span className={x.c}>{x.s}/{x.m}</span></div>
            ))}
            <div className="text-sm font-black text-white border-l border-slate-700 pl-3">
              รวม: <span className="text-2xl font-black text-amber-400">{totalScore}/{maxScore}</span>
            </div>
          </div>

          <div className="pt-2">
            <button type="button" onClick={resetAll} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-black shadow-xl hover:brightness-110 transition-all border border-red-400/40">
              <RefreshCw className="h-4 w-4" /> รีเซ็ตคะแนนทั้งหมด
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SubjectL01;
