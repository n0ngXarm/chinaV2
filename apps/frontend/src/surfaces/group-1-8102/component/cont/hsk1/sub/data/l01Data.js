// Data structures for HSK 1 Lesson 01 (AI小语，你好！)

export const HAS_IMAGE = ["cha", "gou", "mao", "beizi", "xuesheng"];

export const ESSENTIAL_20_PHRASES = [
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

export const MAIN_20_VOCAB = [
  { id: "cha", word: "茶", pinyin: "chá", th: "ชา", en: "Tea", emoji: "🍵", file: "cha.png" },
  { id: "gou", word: "狗", pinyin: "gǒu", th: "สุนัข", en: "Dog", emoji: "🐕", file: "gou.png" },
  { id: "mao", word: "猫", pinyin: "māo", th: "แมว", en: "Cat", emoji: "🐱", file: "mao.png" },
  { id: "cai", word: "菜", pinyin: "cài", th: "ผัก / อาหาร", en: "Vegetable / Dish", emoji: "🥬" },
  { id: "beizi", word: "杯子", pinyin: "bēizi", th: "แก้วน้ำ", en: "Cup / Glass", emoji: "🥤", file: "beizi.png" },
  { id: "xuesheng", word: "学生", pinyin: "xuéshēng", th: "นักเรียน", en: "Student", emoji: "👨‍🎓", file: "xuesheng.png" },
  { id: "laoshi", word: "老师", pinyin: "lǎoshī", th: "ครู", en: "Teacher", emoji: "👩‍🏫" },
  { id: "jidan", word: "鸡蛋", pinyin: "jīdàn", th: "ไข่ไก่", en: "Egg", emoji: "🥚" },
  { id: "kou", word: "口", pinyin: "kǒu", th: "ปาก", en: "Mouth", emoji: "👄" },
  { id: "fan", word: "饭", pinyin: "fàn", th: "ข้าว", en: "Rice / Meal", emoji: "🍚" },
  { id: "he", word: "喝", pinyin: "hē", th: "ดื่ม", en: "Drink", emoji: "🧃" },
  { id: "er", word: "二", pinyin: "èr", th: "สอง", en: "Two", emoji: "✌️" },
  { id: "nihao", word: "你好", pinyin: "nǐ hǎo", th: "สวัสดี", en: "Hello", emoji: "👋" },
  { id: "pengyou", word: "朋友", pinyin: "péngyou", th: "เพื่อน", en: "Friend", emoji: "🤝" },
  { id: "mianbao", word: "面包", pinyin: "miànbāo", th: "ขนมปัง", en: "Bread", emoji: "🍞" },
  { id: "meimei", word: "妹妹", pinyin: "mèimei", th: "น้องสาว", en: "Younger Sister", emoji: "👧" },
  { id: "fangjian", word: "房间", pinyin: "fángjiān", th: "ห้อง", en: "Room", emoji: "🏠" },
  { id: "baitian", word: "白天", pinyin: "báitiān", th: "กลางวัน", en: "Daytime", emoji: "☀️" },
  { id: "fandian", word: "饭店", pinyin: "fàndiàn", th: "ร้านอาหาร", en: "Restaurant", emoji: "🍽️" },
  { id: "diannao", word: "电脑", pinyin: "diànnǎo", th: "คอมพิวเตอร์", en: "Computer", emoji: "💻" }
];

export const CHAT_SCENARIOS = [
  {
    id: "intro",
    title: "👋 1. ทักทาย & แนะนำตัว",
    desc: "การทักทายแรกพบ ถามชื่อ สัญชาติ และทำความรู้จักกัน",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดีครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "你好！我是AI小语，很高兴认识你。", pinyin: "Nǐ hǎo! Wǒ shì AI Xiǎoyǔ, hěn gāoxìng rènshi nǐ.", th: "สวัสดีค่ะ! ฉันคือ AI เสี่ยวอวี่ ยินดีที่ได้รู้จักนะคะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", th: "คุณชื่ออะไรเหรอครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我叫AI小语，是你的中文学习助手。", pinyin: "Wǒ jiào AI Xiǎoyǔ, shì nǐ de Zhōngwén xuéxí zhùshǒu.", th: "ฉันชื่อ AI เสี่ยวอวี่ เป็นผู้ช่วยเรียนภาษาจีนของคุณค่ะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "你是哪国人？", pinyin: "Nǐ shì nǎ guó rén?", th: "คุณเป็นคนประเทศไหนเหรอครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我是中国人。你也是吗？", pinyin: "Wǒ shì Zhōngguórén. Nǐ yě shì ma?", th: "ฉันเป็นคนจีนค่ะ คุณก็เป็นคนจีนด้วยไหมคะ?" }
    ]
  },
  {
    id: "tea",
    title: "🍵 2. ชวนดื่มชา & เครื่องดื่ม",
    desc: "บทสนทนาถามไถ่ความต้องการ ชวนดื่มชา หรือดื่มน้ำ",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "你好吗？", pinyin: "Nǐ hǎo ma?", th: "คุณสบายดีไหมครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我很好，谢谢你！你今天想喝茶吗？", pinyin: "Wǒ hěn hǎo, xièxie nǐ! Nǐ jīntiān xiǎng hē chá ma?", th: "ฉันสบายดีมาก ขอบคุณนะคะ! วันนี้คุณอยากดื่มชาไหมคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "好的，我想喝茶。", pinyin: "Hǎo de, wǒ xiǎng hē chá.", th: "ตกลงครับ/ค่ะ ฉันอยากดื่มชา" },
      { sender: "AI 小语", isAI: true, zh: "给你杯子！请喝茶。", pinyin: "Gěi nǐ bēizi! Qǐng hē chá.", th: "นี่แก้วน้ำค่ะ เชิญดื่มชาได้เลยค่ะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "谢谢你！", pinyin: "Xièxie nǐ!", th: "ขอบคุณมากครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "不客气！", pinyin: "Bú kèqi!", th: "ยินดีค่ะ ไม่ต้องเกรงใจนะคะ!" }
    ]
  },
  {
    id: "school",
    title: "🏫 3. พูดคุยชีวิตนักเรียน",
    desc: "การทักทายระหว่างครูกับนักเรียนในห้องเรียน",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "老师，早上好！", pinyin: "Lǎoshī, zǎoshang hǎo!", th: "คุณครูครับ/ค่ะ อรุณสวัสดิ์ครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "早上好！你是学生吗？", pinyin: "Zǎoshang hǎo! Nǐ shì xuéshēng ma?", th: "อรุณสวัสดิ์ค่ะ! คุณเป็นนักเรียนใช่ไหมคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "是的，我是学生。", pinyin: "Shì de, wǒ shì xuéshēng.", th: "ใช่ครับ/ค่ะ ฉันเป็นนักเรียน" },
      { sender: "AI 小语", isAI: true, zh: "很高兴看你在中文课堂学习！加油！", pinyin: "Hěn gāoxìng kàn nǐ zài Zhōngwén kètáng xuéxí! Jiāyóu!", th: "ยินดีมากที่เห็นคุณตั้งใจเรียนในห้องเรียนภาษาจีนค่ะ สู้ๆ นะคะ!" }
    ]
  },
  {
    id: "pets",
    title: "🐱 4. คุยเรื่องสัตว์เลี้ยง สุนัข & แมว",
    desc: "บทสนทนาเกี่ยวกับสุนัข แมว และสิ่งที่ชอบ",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "你喜欢猫还是狗？", pinyin: "Nǐ xǐhuan māo háishì gǒu?", th: "คุณชอบแมวหรือชอบสุนัขครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我喜欢猫，也喜欢狗！你呢？", pinyin: "Wǒ xǐhuan māo, yě xǐhuan gǒu! Nǐ ne?", th: "ฉันชอบทั้งแมวและสุนัขเลยค่ะ แล้วคุณล่ะคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "我喜欢狗！", pinyin: "Wǒ xǐhuan gǒu!", th: "ฉันชอบสุนัขครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "狗很可爱！它的名字叫什么？", pinyin: "Gǒu hěn kě'ài! Tā de míngzi jiào shénme?", th: "สุนัขน่ารักมากเลยค่ะ! มันชื่ออะไรเหรอคะ?" }
    ]
  },
  {
    id: "courtesy",
    title: "🙏 5. ขอโทษ & แสดงความเกรงใจ",
    desc: "การกล่าวขอโทษ ตอบรับ และให้กำลังใจ",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "对不起，我晚到了！", pinyin: "Duìbuqǐ, wǒ wǎn dào le!", th: "ขอโทษครับ/ค่ะ ฉันมาสาย!" },
      { sender: "AI 小语", isAI: true, zh: "没关系！请进！", pinyin: "Méi guānxi! Qǐng jìn!", th: "ไม่เป็นไรเลยค่ะ! เชิญเข้ามาด้านในเลยค่ะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "谢谢你，AI小语！", pinyin: "Xièxie nǐ, AI Xiǎoyǔ!", th: "ขอบคุณนะ AI เสี่ยวอวี่!" },
      { sender: "AI 小语", isAI: true, zh: "不客气！没问题！", pinyin: "Bú kèqi! Méi wèntí!", th: "ยินดีค่ะ ไม่มีปัญหาเลย!" }
    ]
  },
  {
    id: "farewell",
    title: "☀️ 6. ทักทายตามเวลา & การบอกลา",
    desc: "การทักทายช่วงค่ำ นัดพบวันถัดไป และกล่าวลา",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "明天见，AI小语！", pinyin: "Míngtiān jiàn, AI Xiǎoyǔ!", th: "พรุ่งนี้เจอกันนะ AI เสี่ยวอวี่!" },
      { sender: "AI 小语", isAI: true, zh: "明天见！晚安！", pinyin: "Míngtiān jiàn! Wǎn'ān!", th: "พรุ่งนี้เจอกันค่ะ! ราตรีสวัสดิ์นะคะ!" },
      { sender: "ผู้เรียน", isAI: false, zh: "再见！", pinyin: "Zàijiàn!", th: "ลาก่อนครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "再见！加油！", pinyin: "Zàijiàn! Jiāyóu!", th: "ลาก่อนค่ะ! สู้ๆ นะคะ!" }
    ]
  }
];

export const INITIALS_DATA = [
  { initial: "b", example: "八", pinyin: "bā", th: "แปด" },
  { initial: "p", example: "怕", pinyin: "pà", th: "กลัว" },
  { initial: "m", example: "妈", pinyin: "mā", th: "แม่" },
  { initial: "f", example: "饭", pinyin: "fàn", th: "ข้าว" },
  { initial: "d", example: "大", pinyin: "dà", th: "ใหญ่" },
  { initial: "t", example: "他", pinyin: "tā", th: "เขา" },
  { initial: "n", example: "你", pinyin: "nǐ", th: "คุณ" },
  { initial: "l", example: "老", pinyin: "lǎo", th: "เก่า/แก่" },
  { initial: "g", example: "狗", pinyin: "gǒu", th: "สุนัข" },
  { initial: "k", example: "口", pinyin: "kǒu", th: "ปาก" },
  { initial: "h", example: "喝", pinyin: "hē", th: "ดื่ม" }
];

export const FINALS_DATA = [
  { final: "a", example: "八", pinyin: "bā", th: "แปด" },
  { final: "o", example: "波", pinyin: "bō", th: "คลื่น" },
  { final: "e", example: "喝", pinyin: "hē", th: "ดื่ม" },
  { final: "i", example: "你", pinyin: "nǐ", th: "คุณ" },
  { final: "u", example: "五", pinyin: "wǔ", th: "ห้า" },
  { final: "er", example: "二", pinyin: "èr", th: "สอง" },
  { final: "ai", example: "白", pinyin: "bái", th: "ขาว" },
  { final: "ei", example: "北", pinyin: "běi", th: "เหนือ" },
  { final: "ao", example: "猫", pinyin: "māo", th: "แมว" },
  { final: "ou", example: "狗", pinyin: "gǒu", th: "สุนัข" },
  { final: "an", example: "饭", pinyin: "fàn", th: "ข้าว" },
  { final: "en", example: "们", pinyin: "men", th: "พวก" },
  { final: "ang", example: "房", pinyin: "fáng", th: "ห้อง" },
  { final: "eng", example: "朋", pinyin: "péng", th: "เพื่อน" },
  { final: "ong", example: "东", pinyin: "dōng", th: "ตะวันออก" }
];

// Tone drill with distinct Chinese characters for crystal clear 4 tones
export const TONE_DRILL = [
  { id: 1, tones: ["bā", "bá", "bǎ", "bà"], chars: ["八", "拔", "把", "爸"] },
  { id: 2, tones: ["ē", "é", "ě", "è"], chars: ["鹅", "额", "恶", "饿"] },
  { id: 3, tones: ["dā", "dá", "dǎ", "dà"], chars: ["搭", "答", "打", "大"] },
  { id: 4, tones: ["kē", "ké", "kě", "kè"], chars: ["科", "壳", "可", "课"] },
  { id: 5, tones: ["ér", "ěr", "èr"], chars: ["儿", "耳", "二"] }
];

// Translation quiz with Pinyin annotations for each option
export const TRANSLATION_QUIZ = [
  {
    id: 1,
    th: "ชา",
    answer: "茶",
    options: [
      { zh: "茶", pinyin: "chá" },
      { zh: "菜", pinyin: "cài" },
      { zh: "饭", pinyin: "fàn" },
      { zh: "喝", pinyin: "hē" }
    ]
  },
  {
    id: 2,
    th: "ครู",
    answer: "老师",
    options: [
      { zh: "学生", pinyin: "xuéshēng" },
      { zh: "老师", pinyin: "lǎoshī" },
      { zh: "朋友", pinyin: "péngyou" },
      { zh: "妹妹", pinyin: "mèimei" }
    ]
  },
  {
    id: 3,
    th: "คอมพิวเตอร์",
    answer: "电脑",
    options: [
      { zh: "电脑", pinyin: "diànnǎo" },
      { zh: "房间", pinyin: "fángjiān" },
      { zh: "饭店", pinyin: "fàndiàn" },
      { zh: "面包", pinyin: "miànbāo" }
    ]
  },
  {
    id: 4,
    th: "สวัสดี",
    answer: "你好",
    options: [
      { zh: "再见", pinyin: "zàijiàn" },
      { zh: "谢谢", pinyin: "xièxie" },
      { zh: "你好", pinyin: "nǐ hǎo" },
      { zh: "对不起", pinyin: "duìbuqǐ" }
    ]
  },
  {
    id: 5,
    th: "เพื่อน",
    answer: "朋友",
    options: [
      { zh: "妹妹", pinyin: "mèimei" },
      { zh: "老师", pinyin: "lǎoshī" },
      { zh: "学生", pinyin: "xuéshēng" },
      { zh: "朋友", pinyin: "péngyou" }
    ]
  }
];

export const DIALOGUE_MATCH = [
  { id: 1, q: "你好！", qTh: "สวัสดี!", a: "你好！", aTh: "สวัสดี!" },
  { id: 2, q: "谢谢！", qTh: "ขอบคุณ!", a: "不客气！", aTh: "ยินดีค่ะ!" },
  { id: 3, q: "对不起！", qTh: "ขอโทษ!", a: "没关系！", aTh: "ไม่เป็นไร!" },
  { id: 4, q: "你叫什么名字？", qTh: "คุณชื่ออะไร?", a: "我叫李文。", aTh: "ฉันชื่อหลี่เหวิน" },
  { id: 5, q: "你想喝茶吗？", qTh: "อยากดื่มชาไหม?", a: "好的，谢谢！", aTh: "ตกลง ขอบคุณค่ะ!" }
];

export const SHUFFLED_ANSWERS = [
  DIALOGUE_MATCH[2],
  DIALOGUE_MATCH[4],
  DIALOGUE_MATCH[0],
  DIALOGUE_MATCH[3],
  DIALOGUE_MATCH[1]
];
