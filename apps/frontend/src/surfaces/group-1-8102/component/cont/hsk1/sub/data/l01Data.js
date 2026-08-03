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

export const DIALOGUE_SCENARIOS = [
  {
    id: 1,
    title: "👋 ทักทายเพื่อน",
    desc: "การทักทายทั่วไปในชีวิตประจำวัน",
    lines: [
      { speaker: "A", name: "ผู้เรียน / ตัวละคร A", zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดี!", en: "Hello!" },
      { speaker: "B", name: "AI เสี่ยวอวี่", zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดี!", en: "Hello!" }
    ]
  },
  {
    id: 2,
    title: "👥 ทักทายกลุ่ม",
    desc: "ทักทายเพื่อนหลายคนพร้อมกัน",
    lines: [
      { speaker: "A", name: "คุณครู / ตัวละคร A", zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดี!", en: "Hello!" },
      { speaker: "B", name: "นักเรียน / ตัวละคร B", zh: "你们好！", pinyin: "Nǐmen hǎo!", th: "สวัสดีทุกคน!", en: "Hello everyone!" }
    ]
  },
  {
    id: 3,
    title: "🙏 ขอบคุณ & ตอบรับ",
    desc: "แสดงความขอบคุณเมื่อได้รับการช่วยเหลือ",
    lines: [
      { speaker: "A", name: "ผู้เรียน / ตัวละคร A", zh: "谢谢！", pinyin: "Xièxie!", th: "ขอบคุณ!", en: "Thank you!" },
      { speaker: "B", name: "AI เสี่ยวอวี่", zh: "不客气！", pinyin: "Bú kèqi!", th: "ยินดีครับ/ค่ะ! 不客气", en: "You're welcome!" }
    ]
  },
  {
    id: 4,
    title: "😔 ขอโทษ & ให้อภัย",
    desc: "กล่าวขอโทษและตอบรับให้อภัย",
    lines: [
      { speaker: "A", name: "ผู้เรียน / ตัวละคร A", zh: "对不起！", pinyin: "Duìbuqǐ!", th: "ขอโทษค่ะ!", en: "Sorry!" },
      { speaker: "B", name: "AI เสี่ยวอวี่", zh: "没关系！", pinyin: "Méi guānxi!", th: "ไม่เป็นไรค่ะ!", en: "That's okay!" }
    ]
  },
  {
    id: 5,
    title: "🙋 แนะนำตัว",
    desc: "ถามชื่อและกล่าวแนะนำตนเอง",
    lines: [
      { speaker: "A", name: "ผู้เรียน / ตัวละคร A", zh: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", th: "คุณชื่ออะไร?", en: "What is your name?" },
      { speaker: "B", name: "AI เสี่ยวอวี่", zh: "我叫李文。很高兴认识你！", pinyin: "Wǒ jiào Lǐ Wén. Hěn gāoxìng rènshi nǐ!", th: "ฉันชื่อหลี่เหวิน ยินดีที่ได้รู้จัก!", en: "My name is Li Wen. Nice to meet you!" }
    ]
  },
  {
    id: 6,
    title: "🍵 ชวนดื่มชา", desc: "ชักชวนชวนกันดื่มชาหรือน้ำ",
    lines: [
      { speaker: "A", name: "ผู้เรียน / ตัวละคร A", zh: "你想喝茶吗？", pinyin: "Nǐ xiǎng hē chá ma?", th: "คุณอยากดื่มชาไหม?", en: "Do you want to drink tea?" },
      { speaker: "B", name: "AI เสี่ยวอวี่", zh: "好的，谢谢！", pinyin: "Hǎo de, xièxie!", th: "ตกลง ขอบคุณค่ะ!", en: "Okay, thank you!" }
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

export const TONE_DRILL = [
  { id: 1, tones: ["ā", "á", "ǎ", "à"], chars: ["阿", "啊", "啊", "啊"] },
  { id: 2, tones: ["ē", "é", "ě", "è"], chars: ["鹅", "额", "恶", "饿"] },
  { id: 3, tones: ["dā", "dá", "dǎ", "dà"], chars: ["搭", "答", "打", "大"] },
  { id: 4, tones: ["kē", "ké", "kě", "kè"], chars: ["科", "壳", "可", "课"] },
  { id: 5, tones: ["ér", "ěr", "èr"], chars: ["儿", "耳", "二"] }
];

export const TRANSLATION_QUIZ = [
  { id: 1, th: "ชา", answer: "茶", options: ["茶", "菜", "饭", "喝"] },
  { id: 2, th: "ครู", answer: "老师", options: ["学生", "老师", "朋友", "妹妹"] },
  { id: 3, th: "คอมพิวเตอร์", answer: "电脑", options: ["电脑", "房间", "饭店", "面包"] },
  { id: 4, th: "สวัสดี", answer: "你好", options: ["再见", "谢谢", "你好", "对不起"] },
  { id: 5, th: "เพื่อน", answer: "朋友", options: ["妹妹", "老师", "学生", "朋友"] }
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
