import React, { useState } from "react";
import { BookOpen, ArrowLeft, Volume2, CheckCircle2, Sparkles, MessageSquare, Play, Square, Award, Shield, Users, ArrowRight, ChevronRight, User } from "../../../ui/icon/index.jsx";
import { LessonGameSuite } from "../../../../../../shared/features/games/LessonGameSuite.jsx";
import {
  diligentWorkplaceImg,
  studyAbroadImg,
  libraryImg,
  futurePathImg,
  onlineImg,
  classroomImg,
  bannerStudyClassImg,
  bannerLibrary2Img,
  bannerCampusImg,
} from "../../../ui/assets/photos/index.js";


import patternImg from "../../../ui/assets/pattern.png";

// Custom SVG Icons to strictly avoid emojis
function Zap({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function HelpCircle({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function FileText({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

export const lesson17Vocab = [
  { id: 1, word: "向", pinyin: "xiàng", th: "ไปยัง, ทาง, กับ", en: "to; toward", type: "คำบุพบท" },
  { id: 2, word: "楼梯", pinyin: "lóutī", th: "บันได", en: "stairs", type: "คำนาม" },
  { id: 3, word: "害怕", pinyin: "hàipà", th: "กลัว", en: "fear; be afraid", type: "คำกริยา" },
  { id: 4, word: "生气", pinyin: "shēngqì", th: "โกรธ", en: "get angry", type: "คำกริยา" },
  { id: 5, word: "常见", pinyin: "chángjiàn", th: "พบเห็นได้บ่อย, ทั่วไป", en: "common", type: "คำคุณศัพท์" },
  { id: 6, word: "聪明", pinyin: "cōngmíng", th: "ฉลาด", en: "smart; clever", type: "คำคุณศัพท์" },
  { id: 7, word: "错", pinyin: "cuò", th: "ข้อผิดพลาด, ความผิด", en: "mistake", type: "คำนาม" },
  { id: 8, word: "认为", pinyin: "rènwéi", th: "คาดว่า, คิดว่า", en: "think; consider", type: "คำกริยา" },
  { id: 9, word: "到处", pinyin: "dàochù", th: "ทุกหนทุกแห่ง", en: "everywhere", type: "คำกริยาวิเศษณ์" },
  { id: 10, word: "继续", pinyin: "jìxù", th: "ต่อเนื่อง, ทำต่อ", en: "go on; continue", type: "คำกริยา" },
  { id: 11, word: "同意", pinyin: "tóngyì", th: "เห็นพ้อง, เห็นด้วย", en: "agree (with/to)", type: "คำกริยา" },
  { id: 12, word: "可", pinyin: "kě", th: "แต่", en: "but", type: "คำสันธาน" },
  { id: 13, word: "屋子", pinyin: "wūzi", th: "ห้อง", en: "room", type: "คำนาม" },
  { id: 14, word: "有关", pinyin: "yǒuguān", th: "เกี่ยวข้องกับ, เกี่ยวกับ", en: "about; relevant", type: "คำกริยา/คำบุพบท" },
  { id: 15, word: "关机", pinyin: "guānjī", th: "ปิดเครื่อง (โทรศัพท์)", en: "turn off mobile phone", type: "คำกริยา" },
  { id: 16, word: "前天", pinyin: "qiántiān", th: "เมื่อวานซืน", en: "day before yesterday", type: "คำนาม" },
  { id: 17, word: "留学", pinyin: "liúxué", th: "เรียนต่อต่างประเทศ", en: "study abroad", type: "คำกริยา" },
  { id: 18, word: "国家", pinyin: "guójiā", th: "ประเทศ", en: "country", type: "คำนาม" },
  { id: 19, word: "比如", pinyin: "bǐrú", th: "เช่น, อาทิเช่น", en: "for example; such as", type: "คำกริยา" },
  { id: 20, word: "查", pinyin: "chá", th: "ค้นหา, ตรวจสอบ", en: "look up; consult", type: "คำกริยา" },
  { id: 21, word: "有用", pinyin: "yǒuyòng", th: "มีประโยชน์", en: "useful", type: "คำคุณศัพท์" },
  { id: 22, word: "容易", pinyin: "róngyì", th: "ง่าย", en: "easy", type: "คำคุณศัพท์" },
  { id: 23, word: "回答", pinyin: "huídá", th: "ตอบ, คำตอบ", en: "answer", type: "คำกริยา" },
  { id: 24, word: "方向", pinyin: "fāngxiàng", th: "ทิศทาง, แนวทาง", en: "direction", type: "คำนาม" },
  { id: 25, word: "只有", pinyin: "zhǐyǒu", th: "มีเพียง", en: "only", type: "คำสันธาน" },
  { id: 26, word: "真正", pinyin: "zhēnzhèng", th: "แท้จริง, จริงๆ", en: "really; indeed", type: "คำกริยาวิเศษณ์" },
  { id: 27, word: "难题", pinyin: "nántí", th: "ปัญหาที่แก้ยาก", en: "difficult problem", type: "คำนาม" },
];

export const lesson17Dialogues = [
  {
    title: "课文 1: 在教学楼里，刘小雪和同学边走边聊",
    sub: "บทสนทนาที่ 1: ในอาคารเรียน (คุยเรื่องการเรียนรู้จากคนที่ตั้งใจ)",
    scenarioTag: "Diligent Learning & Classroom Building (教学楼)",
    bannerImage: bannerStudyClassImg,
    lines: [
      { speaker: "刘小雪", role: "left", avatar: "刘", zh: "别再向前走了，李老师的办公室已经到了。", pinyin: "Bié zài xiàng qián zǒu le, Lǐ lǎoshī de bàngōngshì yǐjīng dào le.", th: "อย่าเดินไปข้างหน้าอีกเลย ห้องทำงานของอาจารย์หลี่ถึงแล้วล่ะ" },
      { speaker: "同学", role: "right", avatar: "同", zh: "你进去吧，我在楼梯那儿等你。我害怕见李老师。", pinyin: "Nǐ jìnqù ba, wǒ zài lóutī nàr děng nǐ. Wǒ hàipà jiàn Lǐ lǎoshī.", th: "เธอเข้าไปเถอะ ฉันจะรอเธอตรงบันไดตรงนั้น ฉันกลัวที่จะเจออาจารย์หลี่" },
      { speaker: "刘小雪", role: "left", avatar: "刘", zh: "怎么回事？", pinyin: "Zěnme huí shì?", th: "เกิดอะไรขึ้นเหรอ?" },
      { speaker: "同学", role: "right", avatar: "同", zh: "最近我做错了好几件事，我怕李老师生气。", pinyin: "Zuìjìn wǒ zuòcuò le hǎo jǐ jiàn shì, wǒ pà Lǐ lǎoshī shēngqì.", th: "ช่วงนี้ฉันทำผิดพลาดตั้งหลายเรื่อง ฉันกลัวอาจารย์หลี่จะโกรธ" },
      { speaker: "刘小雪", role: "left", avatar: "刘", zh: "你想多了，做错事情是很常见的。", pinyin: "Nǐ xiǎng duō le, zuòcuò shìqing shì hěn chángjiàn de.", th: "เธอคิดมากไปแล้ว ทำเรื่องผิดพลาดเป็นเรื่องที่พบได้บ่อยมาก" },
      { speaker: "同学", role: "right", avatar: "同", zh: "我把简单的事情做错了，李老师一定觉得我不认真。", pinyin: "Wǒ bǎ jiǎndān de shìqing zuòcuò le, Lǐ lǎoshī yídìng juéde wǒ bù rènzhēn.", th: "ฉันทำเรื่องง่ายๆ ผิด อาจารย์หลี่ต้องรู้สึกว่าฉันไม่ตั้งใจแน่ๆ" },
      { speaker: "刘小雪", role: "left", avatar: "刘", zh: "有的人虽然很聪明，但是会在简单的事情中出错，因为他们认为事情简单，就不会认真去做了。", pinyin: "Yǒu de rén suīrán hěn cōngmíng, dànshì huì zài jiǎndān de shìqing zhōng chūcuò, yīnwèi tāmen rènwéi shìqing jiǎndān, jiù bú huì rènzhēn qù zuò le.", th: "บางคนแม้ว่าจะฉลาดมาก แต่ก็ทำผิดในเรื่องง่ายๆ เพราะพวกเขาคิดว่าเรื่องมันง่าย ก็เลยไม่ตั้งใจทำมัน" },
      { speaker: "同学", role: "right", avatar: "同", zh: "你说的就是我，以后我要多向认真的人学习。", pinyin: "Nǐ shuō de jiù shì wǒ, yǐhòu wǒ yào duō xiàng rènzhēn de rén xuéxí.", th: "ที่เธอพูดหมายถึงฉันเลย ต่อไปฉันต้องเรียนรู้จากคนที่ตั้งใจและรายละเอียดรอบคอบให้มากขึ้นแล้วล่ะ" },
    ],
  },
  {
    title: "课文 2: 在阅览室门口，白家月碰到了陈天中",
    sub: "บทสนทนาที่ 2: หน้าห้องอ่านหนังสือ (คุยเรื่องการค้นหาหนังสือคอมพิวเตอร์ในห้องสมุด)",
    scenarioTag: "Library & Computer Books (阅览室与图书)",
    bannerImage: bannerLibrary2Img,
    lines: [
      { speaker: "白家月", role: "left", avatar: "白", zh: "太阳从西边出来了？这几天怎么总是在图书馆看见你？", pinyin: "Tàiyáng cóng xībiān chūlái le? Zhè jǐ tiān zěnme zǒngshì zài túshūguǎn kànjiàn nǐ?", th: "พระอาทิตย์ขึ้นทางทิศตะวันตกเหรอเนี่ย? หลายวันนี้ทำไมเห็นเธอที่ห้องสมุดตลอดเลย?" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "这有什么奇怪的？我是来学习的。", pinyin: "Zhè yǒu shénme qíguài de? Wǒ shì lái xuéxí de.", th: "นี่มีอะไรแปลกตรงไหน? ฉันมาอ่านหนังสือเรียนนะ" },
      { speaker: "白家月", role: "left", avatar: "白", zh: "你怎么还来图书馆学习？同学们都在到处找工作呢。", pinyin: "Nǐ zěnme hái lái túshūguǎn xuéxí? Tóngxuémen dōu zài dàochù zhǎo gōngzuò ne.", th: "ทำไมเธอยังมาอ่านหนังสือที่ห้องสมุดอีก? เพื่อนๆ กำลังตระเวนหางานกันอยู่ทั้งนั้นนะ" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "我不想现在就工作，还想继续学习，我爸妈也同意。可我还没想好学什么，所以来图书馆看看。", pinyin: "Wǒ bù xiǎng xiànzài jiù gōngzuò, hái xiǎng jìxù xuéxí, wǒ bàmā yě tóngyì. Kě wǒ hái méi xiǎnghǎo xué shénme, suǒyǐ lái túshūguǎn kànkan.", th: "ฉันยังไม่อยากทำงานตอนนี้ ยังอยากเรียนต่อ พ่อแม่ฉันก็เห็นด้วย แต่ฉันยังคิดไม่ออกว่าจะเรียนอะไร ก็เลยมาดูที่ห้องสมุดน่ะ" },
      { speaker: "白家月", role: "left", avatar: "白", zh: "你不是喜欢玩电脑吗？你可以去看看跟电脑有关系的书。", pinyin: "Nǐ bú shì xǐhuan wán diànnǎo ma? Nǐ kěyǐ qù kànkan gēn diànnǎo yǒu guānxi de shū.", th: "เธอชอบเล่นคอมพิวเตอร์ไม่ใช่เหรอ? เธอไปดูหนังสือที่เกี่ยวข้องกับคอมพิวเตอร์สิ" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "你说得对，我记得那个屋子里有些跟电脑有关的书，我去找找。", pinyin: "Nǐ shuō de duì, wǒ jìde nàge wūzi lǐ yǒuxiē gēn diànnǎo yǒuguān de shū, wǒ qù zhǎozhao.", th: "เธอพูดถูก ฉันจำได้ว่าในห้องนั้นมีหนังสือที่เกี่ยวกับคอมพิวเตอร์อยู่บ้าง ฉันจะไปลองหาดู" },
    ],
  },
  {
    title: "课文 3: 在校园里，李文和陈天中在聊天儿",
    sub: "บทสนทนาที่ 3: ในบริเวณโรงเรียน (แนะนำการไปศึกษาต่อภาษาจีนที่ประเทศจีน)",
    scenarioTag: "Campus & Study Abroad (校园与出国留学)",
    bannerImage: bannerCampusImg,
    lines: [
      { speaker: "李文", role: "left", avatar: "李", zh: "天中，你的手机怎么关机了？", pinyin: "Tiānzhōng, nǐ de shǒujī zěnme guānjī le?", th: "เทียนตง ทำไมโทรศัพท์ของเธอถึงปิดเครื่องล่ะ?" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "我的手机没电了。你找我有事吗？", pinyin: "Wǒ de shǒujī méi diàn le. Nǐ zhǎo wǒ yǒu shì ma?", th: "โทรศัพท์ฉันแบตหมดน่ะ เธอมีเรื่องอะไรหาฉันหรือเปล่า?" },
      { speaker: "李文", role: "left", avatar: "李", zh: "前天看见家月了，她告诉我你打算继续留学？", pinyin: "Qiántiān kànjiàn Jiāyuè le, tā gàosu wǒ nǐ dǎsuan jìxù liúxué?", th: "เมื่อวานซืนเจอเจียเยว่ เธอบอกฉันว่าเธอวางแผนจะไปเรียนต่อต่างประเทศเหรอ?" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "是，可是我还没想好学什么，更没想好去哪个国家。", pinyin: "Shì, kěshì wǒ hái méi xiǎnghǎo xué shénme, gèng méi xiǎnghǎo qù nǎge guójiā.", th: "ใช่ แต่ฉันยังคิดไม่ออกว่าจะเรียนอะไร และยิ่งยังไม่ได้คิดเลยว่าจะไปประเทศไหน" },
      { speaker: "李文", role: "left", avatar: "李", zh: "你可以去中国学中文啊。比如可以去北京、上海这样的大城市，那里有很多好大学，也有很多留学生。", pinyin: "Nǐ kěyǐ qù Zhōngguó xué Zhōngwén a. Bǐrú kěyǐ qù Běijīng, Shànghǎi zhèyàng de dà chéngshì, nàli yǒu hěn duō hǎo dàxué, yě yǒu hěn duō liúxuéshēng.", th: "เธอไปเรียนภาษาจีนที่ประเทศจีนได้นี่ เช่น ไปเมืองใหญ่ๆ อย่างปักกิ่งหรือเซี่ยงไฮ้ ที่นั่นมีมหาวิทยาลัยดีๆ เยอะมาก และมีนักเรียนต่างชาติเยอะมากด้วย" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "好，那我上网查一查。", pinyin: "Hǎo, nà wǒ shàngwǎng chá yì chá.", th: "โอเค งั้นฉันจะลองค้นหาดูทางอินเทอร์เน็ตนะ" },
      { speaker: "李文", role: "left", avatar: "李", zh: "我给你介绍几个有用的网站。", pinyin: "Wǒ gěi nǐ jièshào jǐ gè yǒuyòng de wǎngzhàn.", th: "ฉันจะแนะนำเว็บไซต์ที่มีประโยชน์ให้เธอสักสองสามเว็บนะ" },
    ],
  },
  {
    title: "课文 4: 在家里，陈天中在写日记",
    sub: "บทเรียนที่ 4: บันทึกไดอารี่ของ陈天中เรื่องการตัดสินใจเลือกเส้นทางอนาคตหลังจบมหาลัย",
    scenarioTag: "Future Path & Personal Choice (未来方向与选择)",
    bannerImage: bannerLibrary2Img,
    lines: [
      {
        speaker: "日记内容",
        role: "center",
        avatar: "记",
        zh: "大学生活马上就要结束了，我最近经常被问到一个问题——“你以后想做什么”，这个问题真不容易回答。我也问了几个同学，大家选择的方向都不同。有的想继续在学校学习，有的打算出国留学，还有的决定先找工作。我认为只有想清楚自己真正喜欢什么，才能做出最合适的选择。对我来说，想清楚“真正喜欢什么”是个难题。",
        pinyin: "Dàxué shēnghuó mǎshàng jiù yào jiéshù le, wǒ zuìjìn jīngcháng bèi wèndào yí gè wèntí——“nǐ yǐhòu xiǎng zuò shénme”, zhège wèntí zhēn bù róngyì huídá. Wǒ yě wèn le jǐ gè tóngxué, dàjiā xuǎnzé de fāngxiàng dōu bù tóng. Yǒu de xiǎng jìxù zài xuéxiào xuéxí, yǒu de dǎsuan chūguó liúxué, hái yǒu de juédìng xiān zhǎo gōngzuò. Wǒ rènwéi zhǐyǒu xiǎng qīngchu zìjǐ zhēnzhèng xǐhuan shénme, cái néng zuòchū zuì héshì de xuǎnzé. Duì wǒ lái shuō, xiǎng qīngchu “zhēnzhèng xǐhuan shénme” shì gè nántí.",
        th: "ชีวิตมหาลัยกำลังจะจบลงในไม่ช้า ช่วงนี้ฉันถูกถามคำถามหนึ่งบ่อยมาก นั่นคือ 'ต่อไปเธออยากทำอะไร' คำถามนี้ตอบไม่ง่ายเลยจริงๆ ฉันลองถามเพื่อนหลายคน แนวทางที่แต่ละคนเลือกก็ไม่เหมือนกัน บางคนอยากเรียนต่อที่โรงเรียน บางคนวางแผนไปเรียนต่อต่างประเทศ และยังมีบางคนตัดสินใจหางานทำก่อน ฉันคิดว่ามีเพียงการคิดให้ชัดเจนว่าตัวเองชอบอะไรจริงๆ เท่านั้น จึงจะเลือกตัวเลือกที่เหมาะสมที่สุดได้ สำหรับฉัน การคิดให้ตกเกร็ดว่า 'ชอบอะไรจริงๆ' ถือเป็นโจทย์ที่ยากมาก",
      },
    ],
  },
];

export const lesson17Quiz = [
  {
    id: 1,
    question_zh: "为什么 刘小雪 的同学害怕去见 李老师？",
    question_th: "ทำไมเพื่อนของ หลิวเสี่ยวเสวี่ย (刘小雪) ถึงกลัวที่จะไปเจอ อาจารย์หลี่ (李老师)?",
    image: diligentWorkplaceImg,
    options: [
      {
        text_zh: "最近做错了好几件简单的事情，怕老师生气",
        text_th: "ช่วงนี้ทำเรื่องง่ายๆ ผิดพลาดตั้งหลายเรื่อง กลัวอาจารย์จะโกรธ",
        image: diligentWorkplaceImg,
        correct: true,
      },
      {
        text_zh: "因为李老师要求她去中国留学",
        text_th: "เพราะอาจารย์หลี่สั่งให้เธอไปเรียนต่อที่ประเทศจีน",
        image: studyAbroadImg,
        correct: false,
      },
      {
        text_zh: "因为她的手机关机并且没电了",
        text_th: "เพราะโทรศัพท์มือถือของเธอปิดเครื่องและแบตหมด",
        image: onlineImg,
        correct: false,
      },
    ],
    explanation: "ในบทสนทนาที่ 1 เพื่อนกล่าวว่า: '最近我做错了好几件事，我怕李老师生气。'"
  },
  {
    id: 2,
    question_zh: "陈天中 去图书馆的主要目的是什么？",
    question_th: "เฉินเทียนตง (陈天中) ไปที่ห้องสมุดเพื่อวัตถุประสงค์ใด?",
    image: libraryImg,
    options: [
      {
        text_zh: "想继续学习并寻找与电脑相关的书籍",
        text_th: "อยากศึกษาต่อและค้นหาหนังสือที่เกี่ยวข้องกับคอมพิวเตอร์",
        image: libraryImg,
        correct: true,
      },
      {
        text_zh: "为了在图书馆到处找工作",
        text_th: "เพื่อตระเวนสมัครหางานทำในห้องสมุด",
        image: classroomImg,
        correct: false,
      },
      {
        text_zh: "为了跟同学边走边聊买电脑",
        text_th: "เพื่อคุยเรื่องซื้อคอมพิวเตอร์กับเพื่อนๆ",
        image: onlineImg,
        correct: false,
      },
    ],
    explanation: "ในบทสนทนาที่ 2 เฉินเทียนตงบอกว่า: '还想继续学习……去看看跟电脑有关系的书。'"
  },
  {
    id: 3,
    question_zh: "根据课文4，陈天中 认为做出最合适选择的关键是什么？",
    question_th: "ตามบทเรียนที่ 4 เฉินเทียนตงคิดว่ากุญแจสำคัญในการตัดสินใจเลือกทางเดินชีวิตคืออะไร?",
    image: futurePathImg,
    options: [
      {
        text_zh: "只有想清楚自己真正喜欢什么，才能做出最合适的选择",
        text_th: "ต้องคิดให้ชัดเจนว่าตนเองชอบอะไรจริงๆ เท่านั้น จึงจะเลือกสิ่งที่ดีที่สุดได้",
        image: futurePathImg,
        correct: true,
      },
      {
        text_zh: "先找到一份有高收入的工作",
        text_th: "ต้องรีบหางานที่รายได้สูงให้ได้ก่อนเป็นอันดับแรก",
        image: diligentWorkplaceImg,
        correct: false,
      },
      {
        text_zh: "跟大多数同学选择完全相同的方向",
        text_th: "เลือกทิศทางเดียวกับเพื่อนส่วนใหญ่โดยไม่ต้องคิดมาก",
        image: classroomImg,
        correct: false,
      },
    ],
    explanation: "ในบทเรียนที่ 4 บันทึกไดอารี่ระบุว่า: '我认为只有想清楚自己真正喜欢什么，才能做出最合适的选择。'"
  }
];

export function ScenarioQuizL17() {
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState({});

  const handleSelectOption = (qId, optionIdx) => {
    setUserAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    setShowResults((prev) => ({ ...prev, [qId]: true }));
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="flex items-center gap-3 border-b border-amber-500/30 pb-3">
        <div className="p-2.5 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20">
          <HelpCircle className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-xl font-black text-[var(--fg)]">แบบทดสอบวัดความเข้าใจสถานการณ์ (Scenario Comprehension Quiz)</h3>
          <p className="text-xs text-[var(--muted)] font-medium">ทดสอบความเข้าใจจากสถานการณ์และรูปภาพประกอบประจำบทเรียน Lesson 17</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {lesson17Quiz.map((q, idx) => {
          const selectedOpt = userAnswers[q.id];
          const isAnswered = showResults[q.id];

          return (
            <div
              key={q.id}
              className="rounded-3xl border border-amber-500/30 bg-[var(--card)]/80 p-5 sm:p-7 space-y-4 shadow-xl relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row items-start gap-5">
                {q.image && (
                  <div className="w-full md:w-56 h-36 rounded-2xl overflow-hidden shrink-0 border border-amber-500/30 relative">
                    <img src={q.image} alt="Scenario landmark" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 rounded-md bg-[var(--card)]/80 px-2 py-0.5 text-[10px] font-black text-amber-700 dark:text-amber-300 border border-amber-500/30">
                      Scenario #{idx + 1}
                    </span>
                  </div>
                )}

                <div className="space-y-2 flex-1">
                  <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-black text-amber-700 dark:text-amber-300 border border-amber-500/20">
                    ข้อที่ {idx + 1} จาก {lesson17Quiz.length}
                  </div>
                  <h4 className="text-lg font-black text-[var(--fg)]">{q.question_zh}</h4>
                  <p className="text-xs font-semibold text-[var(--muted)]">{q.question_th}</p>
                </div>
              </div>

              {/* Option Cards with Online Images */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = selectedOpt === oIdx;
                  let borderClass = "border-[var(--border)] hover:border-amber-500/50 bg-[var(--control-bg)]";
                  if (isAnswered) {
                    if (opt.correct) {
                      borderClass = "border-emerald-400 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-400/50";
                    } else if (isSelected && !opt.correct) {
                      borderClass = "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300 ring-2 ring-rose-500/50";
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleSelectOption(q.id, oIdx)}
                      className={`rounded-2xl border p-3 flex flex-col justify-between text-left transition-all group ${borderClass}`}
                    >
                      <div className="space-y-2">
                        {opt.image && (
                          <div className="w-full h-24 rounded-xl overflow-hidden border border-[var(--border)] mb-2">
                            <img src={opt.image} alt="Option hint" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          </div>
                        )}
                        <div className="text-sm font-black text-[var(--fg)]">{opt.text_zh}</div>
                        <div className="text-xs font-medium text-[var(--muted)]">{opt.text_th}</div>
                      </div>
                      {isAnswered && opt.correct && (
                        <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-black text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          <CheckCircle2 className="h-3 w-3" /> คำตอบที่ถูกต้อง
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box */}
              {isAnswered && (
                <div className="mt-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1 animate-fade-in">
                  <div className="font-black text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" /> คำอธิบายเฉลยคำตอบ:
                  </div>
                  <div className="text-[var(--muted)] font-medium">{q.explanation}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SubjectL17({ onBack }) {
  const [playingDialogueIndex, setPlayingDialogueIndex] = useState(null);

  const speak = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const handlePlayFullDialogue = (dIndex) => {
    const dialogue = lesson17Dialogues[dIndex];
    if (!dialogue || !dialogue.lines) return;

    if (playingDialogueIndex === dIndex) {
      window.speechSynthesis?.cancel();
      setPlayingDialogueIndex(null);
      return;
    }

    setPlayingDialogueIndex(dIndex);
    window.speechSynthesis?.cancel();

    let currentLineIndex = 0;
    const playNext = () => {
      if (currentLineIndex >= dialogue.lines.length) {
        setPlayingDialogueIndex(null);
        return;
      }
      const line = dialogue.lines[currentLineIndex];
      const u = new SpeechSynthesisUtterance(line.zh);
      u.lang = "zh-CN";
      u.rate = 0.85;
      u.onend = () => {
        currentLineIndex++;
        playNext();
      };
      u.onerror = () => {
        setPlayingDialogueIndex(null);
      };
      window.speechSynthesis.speak(u);
    };

    playNext();
  };

  return (
    <div className="relative space-y-8 animate-fade-in w-full max-w-[1800px] 2xl:max-w-full mx-auto pb-16 px-4 sm:px-8">
      {/* Background Decorative Pattern */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03] z-0 bg-repeat bg-center"
        style={{ backgroundImage: `url(${patternImg})` }}
      />

      {/* Top Back Navigation */}
      {onBack && (
        <div className="relative z-10 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md px-4 py-2.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:bg-[var(--control-hover)] transition-all shadow-sm cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            ย้อนกลับสู่รายการบทเรียน HSK 3
          </button>
        </div>
      )}

      {/* Hero Banner Header */}
      <header className="relative z-10 overflow-hidden rounded-3xl border border-amber-500/40 p-8 sm:p-12 shadow-2xl backdrop-blur-md">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 filter blur-[2px] transition-transform duration-700"
          style={{ backgroundImage: `url(${bannerLibrary2Img})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-amber-950/80" />
        <div className="absolute -right-12 -bottom-12 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/25 px-4 py-1.5 text-xs font-black text-amber-400 border border-amber-500/40 shadow-sm backdrop-blur-md">
              <BookOpen className="h-4 w-4" />
              HSK 3 • Lesson 17
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
              <CheckCircle2 className="h-3.5 w-3.5" />
              บทเรียนฉบับเต็ม (Full Content)
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-4 flex-wrap">
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white drop-shadow-md">
                17 我要多向认真的人学习
              </h1>
              <button
                type="button"
                onClick={() => speak("我要多向认真的人学习")}
                className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 active:scale-95 transition-all border border-amber-500/40 shadow-md backdrop-blur-md"
                title="ฟังเสียงหัวข้อบทเรียน"
              >
                <Volume2 className="h-6 w-6" />
              </button>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-amber-300">
              ฉันจะเรียนรู้จากคนที่ตั้งใจและรายละเอียดรอบคอบให้มากขึ้น (I will learn from careful people)
            </p>
          </div>

          <p className="text-xs sm:text-sm text-amber-100/80 leading-relaxed max-w-2xl font-medium pt-3 border-t border-amber-500/20">
            ในบทเรียนนี้ เราจะเรียนรู้การใช้บุพบท <span className="text-amber-300 font-bold">"向"</span> (ไปยัง/กับ/จาก), ประโยคย้อนถาม <span className="text-amber-300 font-bold">"不是……吗？"</span>, การเปรียบเทียบขั้นเพิ่ม <span className="text-amber-300 font-bold">"……，更……"</span> และเงื่อนไขจำเป็น <span className="text-amber-300 font-bold">"只有……，才……"</span>
          </p>
        </div>
      </header>

      {/* Overview Progress & Stats Cards */}
      <section className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-amber-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">คำศัพท์ประจำบท</span>
            <div className="text-2xl font-black text-amber-700 dark:text-amber-400">{lesson17Vocab.length} คำ</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Vocabulary & Pinyin</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">บทสนทนาโต้ตอบ</span>
            <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400">{lesson17Dialogues.length} ฉาก</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Interactive Dialogues</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <MessageSquare className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-sky-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">ไวยากรณ์หลัก</span>
            <div className="text-2xl font-black text-sky-700 dark:text-sky-400">4 หัวข้อ</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Grammar Points</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <Zap className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-purple-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">Minigames</span>
            <div className="text-2xl font-black text-purple-700 dark:text-purple-400">Embedded</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Lesson Game Suite</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <Award className="h-6 w-6" />
          </div>
        </div>
      </section>

      {/* Lesson Games Section */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)]/90 via-[var(--card)]/80 to-amber-950/20 backdrop-blur-md shadow-xl overflow-hidden">
        <LessonGameSuite embedded defaultLesson="lesson-17" />
      </section>

      {/* Vocabulary Section */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)]/90 via-[var(--card)]/80 to-amber-950/20 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <details className="group" open>
          <summary className="flex items-center justify-between cursor-pointer list-none select-none">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">คำศัพท์ประจำบท (Vocabulary)</span>
              <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2.5">
                <BookOpen className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                คำศัพท์สำคัญประจำบท (Vocabulary - 生词 {lesson17Vocab.length} คำ)
              </h2>
              <p className="text-xs text-[var(--muted)] font-medium">
                คำศัพท์ พินอิน และคำแปลภาษาไทย-อังกฤษประจำบทเรียน HSK 3 Lesson 17
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300 shrink-0 ml-2 rounded-xl bg-[var(--control-bg)] px-3 py-1.5 border border-[var(--border)]">
              <span>ย่อ/ขยาย</span>
              <span className="transition-transform group-open:rotate-180">▼</span>
            </div>
          </summary>

          <div className="mt-6 pt-6 border-t border-[var(--border)] space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {lesson17Vocab.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-2xl bg-[var(--control-bg)] p-3.5 border border-[var(--border)] hover:border-amber-500/50 hover:bg-amber-500/5 transition-all shadow-md group/item"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-[var(--muted)]">{v.id}.</span>
                      <span className="text-xl font-black text-amber-700 dark:text-amber-300 group-hover/item:scale-105 transition-transform">{v.word}</span>
                      <span className="text-xs font-bold text-amber-700 dark:text-amber-300">({v.pinyin})</span>
                    </div>
                    <div className="text-xs text-[var(--fg)] font-semibold pl-5">{v.th}</div>
                    <div className="text-[10px] text-[var(--muted)] pl-5">{v.en} • {v.type}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(v.word)}
                    className="p-2.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25 active:scale-95 transition-colors shrink-0 border border-amber-500/20 shadow-sm"
                    title={`ฟังเสียง ${v.word}`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </details>
      </section>

      {/* Scenario Quiz Section */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)]/90 via-[var(--card)]/80 to-amber-950/20 backdrop-blur-md p-6 sm:p-8 shadow-xl">
        <ScenarioQuizL17 />
      </section>

      {/* Dialogue Virtual Chat Section */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)]/90 via-[var(--card)]/80 to-amber-950/20 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2.5">
              <MessageSquare className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              ห้องสนทนาโต้ตอบ Virtual Chat Room (บทสนทนาประจำบท 4 บทเรียน)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1 font-medium">
              ฝึกฟัง อ่าน และโต้ตอบบทสนทนาภาษาจีนพร้อมซับไตเติลพินอินและแปลไทย
            </p>
          </div>
          <span className="text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-md">
            HSK 3 Interactive Chat
          </span>
        </div>

        <div className="space-y-8 pt-2">
          {lesson17Dialogues.map((d, dIdx) => (
            <div key={dIdx} className="rounded-3xl border border-amber-500/30 bg-[var(--card)]/90 p-5 sm:p-7 space-y-5 shadow-2xl backdrop-blur-md overflow-hidden relative">
              {/* Scenario Header Banner */}
              {d.bannerImage && (
                <div className="relative h-44 -mx-5 -mt-5 sm:-mx-7 sm:-mt-7 mb-4 overflow-hidden border-b border-amber-500/30">
                  <img src={d.bannerImage} alt={d.scenarioTag} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-[var(--card)]/70 to-transparent" />
                  <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between">
                    <span className="rounded-lg bg-amber-500/90 px-3 py-1 text-xs font-black text-white border border-amber-500/40 shadow-md">
                      {d.scenarioTag}
                    </span>
                  </div>
                </div>
              )}

              <div className="border-b border-[var(--border)] pb-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
                    <h3 className="text-base sm:text-lg font-black text-amber-700 dark:text-amber-300">{d.title}</h3>
                  </div>
                  <p className="text-xs text-[var(--muted)] font-semibold">{d.sub}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handlePlayFullDialogue(dIdx)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all border shadow-md ${
                    playingDialogueIndex === dIdx
                      ? "bg-rose-500/20 text-rose-500 border-rose-400/50 animate-pulse"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/25"
                  }`}
                >
                  {playingDialogueIndex === dIdx ? (
                    <>
                      <Square className="h-3.5 w-3.5" />
                      <span>หยุดเล่นเสียง</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>ฟังบทสนทนานี้ทั้งหมด</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-4 pt-2">
                {d.lines.map((line, lIdx) => {
                  const isLeft = line.role === "left";
                  const isCenter = line.role === "center";

                  if (isCenter) {
                    return (
                      <div key={lIdx} className="my-4 flex flex-col items-center justify-center space-y-2">
                        <div className="w-full max-w-3xl rounded-2xl bg-gradient-to-r from-amber-500/10 via-[var(--card)] to-amber-500/10 p-5 sm:p-6 border border-amber-500/30 shadow-xl space-y-3">
                          <div className="flex items-center justify-between border-b border-amber-500/20 pb-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300 border border-amber-500/20">
                              <FileText className="h-3.5 w-3.5" />
                              <span>{line.speaker}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => speak(line.zh)}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 hover:underline bg-amber-500/15 px-2.5 py-1 rounded-lg border border-amber-500/20"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                              <span>ฟังเสียงบันทึก</span>
                            </button>
                          </div>
                          <div className="text-base sm:text-lg font-black text-[var(--fg)] leading-relaxed">{line.zh}</div>
                          <div className="text-xs font-bold text-amber-700 dark:text-amber-300">{line.pinyin}</div>
                          <div className="text-xs text-[var(--muted)] leading-relaxed font-medium">{line.th}</div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={lIdx}
                      className={`flex items-start gap-3 ${isLeft ? "justify-start" : "justify-end"}`}
                    >
                      {isLeft && (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 font-black text-amber-700 dark:text-amber-300 border border-amber-500/20 shadow-md text-sm">
                          {line.avatar}
                        </div>
                      )}
                      <div
                        className={`max-w-[85%] sm:max-w-[75%] space-y-1.5 rounded-3xl p-4 border shadow-md transition-all ${
                          isLeft
                            ? "rounded-tl-none bg-amber-500/10 border-amber-500/30 text-[var(--fg)]"
                            : "rounded-tr-none bg-emerald-500/10 border-emerald-500/30 text-[var(--fg)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-1.5">
                          <span className={`text-xs font-black ${isLeft ? "text-amber-700 dark:text-amber-300" : "text-emerald-700 dark:text-emerald-300"}`}>
                            {line.speaker}
                          </span>
                          <button
                            type="button"
                            onClick={() => speak(line.zh)}
                            className="flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:text-amber-600 transition-colors"
                          >
                            <Volume2 className="h-3.5 w-3.5" /> ฟังเสียง
                          </button>
                        </div>
                        <div className="text-base font-black text-[var(--fg)] leading-relaxed">{line.zh}</div>
                        <div className="text-xs font-bold text-amber-700 dark:text-amber-300">{line.pinyin}</div>
                        <div className="text-xs text-[var(--muted)] font-medium pt-0.5">{line.th}</div>
                      </div>
                      {!isLeft && (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 font-black text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shadow-md text-sm">
                          {line.avatar}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default SubjectL17;

