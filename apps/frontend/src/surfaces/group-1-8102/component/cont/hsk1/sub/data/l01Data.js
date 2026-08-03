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
    title: "👋 สถานการณ์ 1: ทักทายเพื่อนและการทำความรู้จัก",
    desc: "การเปิดทักทาย ถามชื่อ และแสดงความยินดีที่ได้รู้จัก",
    quizQuestion: "คำว่า '很高兴认识你' (hěn gāoxìng rènshi nǐ) มีความหมายว่าอย่างไร?",
    quizOptions: ["ยินดีที่ได้รู้จัก", "ขอโทษนะครับ", "ขอบคุณมากครับ", "ลาก่อนครับ"],
    quizAnswer: 0,
    lines: [
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดี!", en: "Hello!" },
      { speaker: "B", name: "ผู้เรียน", zh: "你好！我是学生。", pinyin: "Nǐ hǎo! Wǒ shì xuéshēng.", th: "สวัสดี! ฉันเป็นนักเรียน", en: "Hello! I am a student." },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", th: "คุณชื่ออะไรเหรอ?", en: "What is your name?" },
      { speaker: "B", name: "ผู้เรียน", zh: "我叫李文。你呢？", pinyin: "Wǒ jiào Lǐ Wén. Nǐ ne?", th: "ฉันชื่อหลี่เหวิน แล้วคุณล่ะ?", en: "My name is Li Wen. And you?" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "我是AI小语。很高兴认识你！", pinyin: "Wǒ shì AI Xiǎoyǔ. Hěn gāoxìng rènshi nǐ!", th: "ฉันคือ AI เสี่ยวอวี่ ยินดีที่ได้รู้จักนะ!", en: "I am AI Xiaoyu. Nice to meet you!" },
      { speaker: "B", name: "ผู้เรียน", zh: "我也很高兴认识你！", pinyin: "Wǒ yě hěn gāoxìng rènshi nǐ!", th: "ฉันก็ยินดีที่ได้รู้จักคุณเช่นกัน!", en: "Nice to meet you too!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "欢迎来到中文课堂！", pinyin: "Huānyíng lái dào Zhōngwén kètáng!", th: "ยินดีต้อนรับสู่ห้องเรียนภาษาจีน!", en: "Welcome to Chinese classroom!" },
      { speaker: "B", name: "ผู้เรียน", zh: "谢谢你，小语！", pinyin: "Xièxie nǐ, Xiǎoyǔ!", th: "ขอบคุณนะ เสี่ยวอวี่!", en: "Thank you, Xiaoyu!" }
    ]
  },
  {
    id: 2,
    title: "👥 สถานการณ์ 2: ทักทายกลุ่มและการแนะนำสัญชาติ",
    desc: "การทักทายคนหลายคน ถามสัญชาติ และการแนะนำเพื่อน",
    quizQuestion: "เมื่อต้องการทักทายคนหลายคนพร้อมกัน ควรพูดว่าอย่างไร?",
    quizOptions: ["你好！", "你们好！", "再见！", "对不起！"],
    quizAnswer: 1,
    lines: [
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "同学们，你们好！", pinyin: "Tóngxuémen, nǐmen hǎo!", th: "สวัสดีเหล่านักเรียนทุกคน!", en: "Hello students!" },
      { speaker: "B", name: "ผู้เรียน", zh: "老师好！", pinyin: "Lǎoshī hǎo!", th: "สวัสดีครับคุณครู!", en: "Hello teacher!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "你是哪国人？", pinyin: "Nǐ shì nǎ guó rén?", th: "คุณเป็นคนประเทศไหนเหรอ?", en: "Which country are you from?" },
      { speaker: "B", name: "ผู้เรียน", zh: "我是泰国人。你呢？", pinyin: "Wǒ shì Tàiguórén. Nǐ ne?", th: "ฉันเป็นคนไทย แล้วคุณล่ะ?", en: "I am Thai. And you?" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "我是中国人。这是我的朋友。", pinyin: "Wǒ shì Zhōngguórén. Zhè shì wǒ de péngyou.", th: "ฉันเป็นคนจีน นี่คือเพื่อนของฉัน", en: "I am Chinese. This is my friend." },
      { speaker: "B", name: "ผู้เรียน", zh: "你好！你们都是学生吗？", pinyin: "Nǐ hǎo! Nǐmen dōu shì xuéshēng ma?", th: "สวัสดี! พวกคุณทุกคนเป็นนักเรียนใช่ไหม?", en: "Hello! Are you all students?" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "对，我们都是学生。", pinyin: "Duì, wǒmen dōu shì xuéshēng.", th: "ถูกต้อง พวกเราทุกคนเป็นนักเรียน", en: "Yes, we are all students." },
      { speaker: "B", name: "ผู้เรียน", zh: "太好了！", pinyin: "Tài hǎo le!", th: "เยี่ยมไปเลย!", en: "That's great!" }
    ]
  },
  {
    id: 3,
    title: "🍵 สถานการณ์ 3: ชวนดื่มชาและสั่งเครื่องดื่ม",
    desc: "การเชื้อเชิญ การถามสิ่งที่อยากดื่ม และการตอบรับ",
    quizQuestion: "คำว่า '喝茶' (hē chá) แปลว่าอะไร?",
    quizOptions: ["กินข้าว", "ดื่มชา", "ดื่มน้ำ", "ซื้อของ"],
    quizAnswer: 1,
    lines: [
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "请进！请坐！", pinyin: "Qǐng jìn! Qǐng zuò!", th: "เชิญเข้าข้างใน! เชิญนั่งครับ!", en: "Please come in! Please sit!" },
      { speaker: "B", name: "ผู้เรียน", zh: "谢谢你！房间很大。", pinyin: "Xièxie nǐ! Fángjiān hěn dà.", th: "ขอบคุณนะ! ห้องใหญ่มากเลย", en: "Thank you! The room is big." },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "你想喝什么？", pinyin: "Nǐ xiǎng hē shénme?", th: "คุณอยากดื่มอะไรเหรอ?", en: "What would you like to drink?" },
      { speaker: "B", name: "ผู้เรียน", zh: "你想喝茶吗？", pinyin: "Nǐ xiǎng hē chá ma?", th: "คุณอยากดื่มชาไหม?", en: "Do you want to drink tea?" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "好的，我喜欢喝中国茶。", pinyin: "Hǎo de, wǒ xǐhuan hē Zhōngguó chá.", th: "ตกลง ฉันชอบดื่มชาจีน", en: "Okay, I like drinking Chinese tea." },
      { speaker: "B", name: "ผู้เรียน", zh: "给你杯子和茶。", pinyin: "Gěi nǐ bēizi hé chá.", th: "ส่งแก้วน้ำและชาให้คุณนะ", en: "Here is your cup and tea." },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "太谢谢你了！", pinyin: "Tài xièxie nǐ le!", th: "ขอบคุณมากๆ เลยนะ!", en: "Thank you so much!" },
      { speaker: "B", name: "ผู้เรียน", zh: "不客气！请喝！", pinyin: "Bú kèqi! Qǐng hē!", th: "ยินดีครับ! เชิญดื่มได้เลย!", en: "You're welcome! Please drink!" }
    ]
  },
  {
    id: 4,
    title: "🙏 สถานการณ์ 4: การขอบคุณและการตอบรับมารยาท",
    desc: "การช่วยเหลือ ยื่นสิ่งของ และคำตอบรับมารยาท",
    quizQuestion: "เมื่อมีคนพูดขอบคุณ '谢谢' (Xièxie) เราควรตอบรับตามมารยาทอย่างไร?",
    quizOptions: ["对不起", "不客气", "没关系", "再见"],
    quizAnswer: 1,
    lines: [
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "请问，这是你的电脑吗？", pinyin: "Qǐngwèn, zhè shì nǐ de diànnǎo ma?", th: "ขอถามหน่อย นี่คือคอมพิวเตอร์ของคุณไหม?", en: "Excuse me, is this your computer?" },
      { speaker: "B", name: "ผู้เรียน", zh: "对，这是我的电脑。谢谢！", pinyin: "Duì, zhè shì wǒ de diànnǎo. Xièxie!", th: "ใช่ นี่คือคอมพิวเตอร์ของฉัน ขอบคุณนะ!", en: "Yes, this is my computer. Thank you!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "不客气！给你。", pinyin: "Bú kèqi! Gěi nǐ.", th: "ยินดีครับ! ยื่นส่งให้นะ", en: "You're welcome! Here you go." },
      { speaker: "B", name: "ผู้เรียน", zh: "你真好，谢谢你的帮助！", pinyin: "Nǐ zhēn hǎo, xièxie nǐ de bāngzhù!", th: "คุณใจดีจัง ขอบคุณที่ช่วยเหลือนะ!", en: "You are so nice, thank you for your help!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "不客气，我们是朋友！", pinyin: "Bú kèqi, wǒmen shì péngyou!", th: "ไม่ต้องเกรงใจ พวกเราเป็นเพื่อนกันนะ!", en: "You're welcome, we are friends!" },
      { speaker: "B", name: "ผู้เรียน", zh: "是的，我们是好朋友！", pinyin: "Shì de, wǒmen shì hǎo péngyou!", th: "ใช่แล้ว พวกเราเป็นเพื่อนที่ดีต่อกัน!", en: "Yes, we are good friends!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "今天高兴吗？", pinyin: "Jīntiān gāoxìng ma?", th: "วันนี้มีความสุขไหม?", en: "Are you happy today?" },
      { speaker: "B", name: "ผู้เรียน", zh: "很高兴！", pinyin: "Hěn gāoxìng!", th: "มีความสุขมาก!", en: "Very happy!" }
    ]
  },
  {
    id: 5,
    title: "😅 สถานการณ์ 5: การกล่าวขอโทษและการอภัย",
    desc: "การขอโทษเมื่อทำผิดพลาด การให้อภัย และการปรับความเข้าใจ",
    quizQuestion: "คำว่า '没关系' (méi guānxi) มีความหมายตรงกับข้อใด?",
    quizOptions: ["ขอโทษครับ", "ไม่เป็นไรครับ", "ขอบคุณมาก", "ยินดีครับ"],
    quizAnswer: 1,
    lines: [
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "对不起！我迟到了。", pinyin: "Duìbuqǐ! Wǒ chídào le.", th: "ขอโทษนะ! ฉันมาสายแล้ว", en: "Sorry! I am late." },
      { speaker: "B", name: "ผู้เรียน", zh: "没关系！请坐吧。", pinyin: "Méi guānxi! Qǐng zuò ba.", th: "ไม่เป็นไร! เชิญนั่งสิ", en: "That's okay! Please sit down." },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "对不起，我不小心打破了杯子。", pinyin: "Duìbuqǐ, wǒ bù xiǎoxīn dǎpò le bēizi.", th: "ขอโทษนะ ฉันไม่ได้ตั้งใจทำแก้วน้ำแตก", en: "Sorry, I accidentally broke the cup." },
      { speaker: "B", name: "ผู้เรียน", zh: "没关系，不要紧！", pinyin: "Méi guānxi, bú yàojǐn!", th: "ไม่เป็นไร ไม่เป็นเรื่องใหญ่หรอก!", en: "It's okay, no problem!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "真的很抱歉！", pinyin: "Zhēn de hěn bàoqiàn!", th: "ต้องขอโทษจริงๆ นะ!", en: "I am really sorry!" },
      { speaker: "B", name: "ผู้เรียน", zh: "真的没关系，别担心！", pinyin: "Zhēn de méi guānxi, bié dānxīn!", th: "ไม่เป็นไรจริงๆ ไม่ต้องกังวลนะ!", en: "Really it's okay, don't worry!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "谢谢你的วิจารณญาณ/谅解！", pinyin: "Xièxie nǐ de liàngjiě!", th: "ขอบคุณสำหรับความเข้าใจนะ!", en: "Thank you for understanding!" },
      { speaker: "B", name: "ผู้เรียน", zh: "好的，没问题！", pinyin: "Hǎo de, méi wèntí!", th: "โอเค ไม่มีปัญหาเลย!", en: "Okay, no problem!" }
    ]
  },
  {
    id: 6,
    title: "🤝 สถานการณ์ 6: การร่ำลาและการนัดหมาย",
    desc: "การบอกลา นัดเวลาเจอกันใหม่ และราตรีสวัสดิ์",
    quizQuestion: "คำว่า '明天见' (míngtiān jiàn) แปลว่าอะไร?",
    quizOptions: ["ลาก่อน", "พรุ่งนี้เจอกัน", "สวัสดีตอนเช้า", "ราตรีสวัสดิ์"],
    quizAnswer: 1,
    lines: [
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "时间不早了，我要走了。", pinyin: "Shíjiān bù zǎo le, wǒ yào zǒu le.", th: "เวลาดึกแล้ว ฉันต้องไปแล้วล่ะ", en: "It's getting late, I have to go." },
      { speaker: "B", name: "ผู้เรียน", zh: "好的，今天学习很高兴！", pinyin: "Hǎo de, jīntiān xuéxí hěn gāoxìng!", th: "โอเค วันนี้เรียนสนุกและมีความสุขมาก!", en: "Okay, happy studying today!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "明天见！", pinyin: "Míngtiān jiàn!", th: "พรุ่งนี้เจอกันนะ!", en: "See you tomorrow!" },
      { speaker: "B", name: "ผู้เรียน", zh: "明天见！路上小心。", pinyin: "Míngtiān jiàn! Lùshang xiǎoxīn.", th: "พรุ่งนี้เจอกัน! เดินทางระมัดระวังนะ", en: "See you tomorrow! Take care on the road." },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "好的，再见！", pinyin: "Hǎo de, zàijiàn!", th: "โอเค ลาก่อนนะ!", en: "Okay, goodbye!" },
      { speaker: "B", name: "ผู้เรียน", zh: "再见！晚安！", pinyin: "Zàijiàn! Wǎn'ān!", th: "ลาก่อน! ราตรีสวัสดิ์!", en: "Goodbye! Good night!" },
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "晚安，好梦！", pinyin: "Wǎn'ān, hǎo mèng!", th: "ราตรีสวัสดิ์ ฝันดีนะ!", en: "Good night, sweet dreams!" },
      { speaker: "B", name: "ผู้เรียน", zh: "拜拜！", pinyin: "Bàibài!", th: "บ๊ายบาย!", en: "Bye bye!" }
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
  {
    id: 1,
    label: "กลุ่ม ā/á/ǎ/à — b+a สี่เสียง",
    tones: ["ā", "á", "ǎ", "à"],
    chars: ["bā (八 แปด)", "bá (拔 ถอน)", "bǎ (把 กำ)", "bà (爸 พ่อ)"],
    audioTexts: ["八", "拔", "把", "爸"]
  },
  {
    id: 2,
    label: "กลุ่ม mā/má/mǎ/mà — m+a สี่เสียง",
    tones: ["mā", "má", "mǎ", "mà"],
    chars: ["mā (妈 แม่)", "má (麻 ป่าน)", "mǎ (马 ม้า)", "mà (骂 ด่า)"],
    audioTexts: ["妈", "麻", "马", "骂"]
  },
  {
    id: 3,
    label: "กลุ่ม dā/dá/dǎ/dà — d+a สี่เสียง",
    tones: ["dā", "dá", "dǎ", "dà"],
    chars: ["dā (搭 วาง)", "dá (答 ตอบ)", "dǎ (打 ตี)", "dà (大 ใหญ่)"],
    audioTexts: ["搭", "答", "打", "大"]
  },
  {
    id: 4,
    label: "กลุ่ม kē/ké/kě/kè — k+e สี่เสียง",
    tones: ["kē", "ké", "kě", "kè"],
    chars: ["kē (科 สาขา)", "ké (壳 เปลือก)", "kě (可 ได้)", "kè (课 บทเรียน)"],
    audioTexts: ["科", "壳", "可", "课"]
  },
  {
    id: 5,
    label: "กลุ่ม ér/ěr/èr — er สามเสียง",
    tones: ["ér", "ěr", "èr"],
    chars: ["ér (儿 เด็ก)", "ěr (耳 หู)", "èr (二 สอง)"],
    audioTexts: ["儿", "耳", "二"]
  }
];

export const TRANSLATION_QUIZ = [
  { id: 1, th: "ชา", answer: "茶", options: [{ zh: "茶", py: "chá" }, { zh: "菜", py: "cài" }, { zh: "饭", py: "fàn" }, { zh: "喝", py: "hē" }] },
  { id: 2, th: "ครู", answer: "老师", options: [{ zh: "学生", py: "xuéshēng" }, { zh: "老师", py: "lǎoshī" }, { zh: "朋友", py: "péngyou" }, { zh: "妹妹", py: "mèimei" }] },
  { id: 3, th: "คอมพิวเตอร์", answer: "电脑", options: [{ zh: "电脑", py: "diànnǎo" }, { zh: "房间", py: "fángjiān" }, { zh: "饭店", py: "fàndiàn" }, { zh: "面包", py: "miànbāo" }] },
  { id: 4, th: "สวัสดี", answer: "你好", options: [{ zh: "再见", py: "zàijiàn" }, { zh: "谢谢", py: "xièxie" }, { zh: "你好", py: "nǐ hǎo" }, { zh: "对不起", py: "duìbuqǐ" }] },
  { id: 5, th: "เพื่อน", answer: "朋友", options: [{ zh: "妹妹", py: "mèimei" }, { zh: "老师", py: "lǎoshī" }, { zh: "学生", py: "xuéshēng" }, { zh: "朋友", py: "péngyou" }] }
];

export const DIALOGUE_MATCH = [
  { id: 1, q: "你好！", qTh: "สวัสดี!", qPy: "Nǐ hǎo!", a: "你好！", aTh: "สวัสดี!", aPy: "Nǐ hǎo!" },
  { id: 2, q: "谢谢！", qTh: "ขอบคุณ!", qPy: "Xièxie!", a: "不客气！", aTh: "ยินดีค่ะ!", aPy: "Bú kèqi!" },
  { id: 3, q: "对不起！", qTh: "ขอโทษ!", qPy: "Duìbuqǐ!", a: "没关系！", aTh: "ไม่เป็นไร!", aPy: "Méi guānxi!" },
  { id: 4, q: "你叫什么名字？", qTh: "คุณชื่ออะไร?", qPy: "Nǐ jiào shénme míngzi?", a: "我叫李文。", aTh: "ฉันชื่อหลี่เหวิน", aPy: "Wǒ jiào Lǐ Wén." },
  { id: 5, q: "你想喝茶吗？", qTh: "อยากดื่มชาไหม?", qPy: "Nǐ xiǎng hē chá ma?", a: "好的，谢谢！", aTh: "ตกลง ขอบคุณค่ะ!", aPy: "Hǎo de, xièxie!" }
];

export const SHUFFLED_ANSWERS = [
  DIALOGUE_MATCH[2],
  DIALOGUE_MATCH[4],
  DIALOGUE_MATCH[0],
  DIALOGUE_MATCH[3],
  DIALOGUE_MATCH[1]
];
