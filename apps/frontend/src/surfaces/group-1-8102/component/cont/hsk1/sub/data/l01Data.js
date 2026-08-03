// Data structures for HSK 1 Lesson 01 (AI小语，你好！)

export const HAS_IMAGE = ["cha", "gou", "mao", "beizi", "xuesheng"];

export const LESSON_OBJECTIVES = [
  { icon: "🗣️", title: "การทักทาย & แนะนำตัว", desc: "ถามชื่อ สัญชาติ และกล่าวคำทักทายง่ายๆ ในชีวิตประจำวัน" },
  { icon: "🔤", title: "พยัญชนะ & สระจีน", desc: "ออกเสียง 11 พยัญชนะต้น และ 15 สระพื้นฐานได้ถูกต้อง" },
  { icon: "🎵", title: "วรรณยุกต์ 4 เสียง", desc: "จำจำแนกและออกเสียงวรรณยุกต์ 4 เสียงได้อย่างแม่นยำ" },
  { icon: "🙏", title: "มารยาทภาษาจีน", desc: "ใช้วลีขอบคุณ ขอโทษ และการตอบรับอย่างสุภาพ" }
];

export const CULTURE_TIPS = [
  {
    icon: "💡",
    title: "การเปลี่ยนเสียงวรรณยุกต์ 3 + 3 (Tone Sandhi)",
    zh: "你好 (nǐ + hǎo ➔ ní hǎo)",
    desc: "เมื่อคำที่มีวรรณยุกต์เสียง 3 (ǎ) สองคำอยู่ติดกัน คำแรกจะเปลี่ยนเสียงอ่านเป็นเสียง 2 (á) อัตโนมัติ เพื่อให้ออกเสียงลื่นไหลขึ้น!"
  },
  {
    icon: "🇨🇳",
    title: "การทักทายผู้ใหญ่ด้วยความเคารพ (您好)",
    zh: "您好 (nín hǎo)",
    desc: "เปลี่ยนจาก 你 (คุณ) เป็น 您 (ท่าน) เพื่อใช้ทักทายคุณครู ผู้ใหญ่ หรือผู้ที่มีอายุมากกว่าเพื่อแสดงความเคารพอย่างสูง"
  }
];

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
  { id: "cha", word: "茶", pinyin: "chá", pos: "n.", posLabel: "คำนาม", th: "ชา", en: "Tea", emoji: "🍵", file: "cha.png" },
  { id: "gou", word: "狗", pinyin: "gǒu", pos: "n.", posLabel: "คำนาม", th: "สุนัข", en: "Dog", emoji: "🐕", file: "gou.png" },
  { id: "mao", word: "猫", pinyin: "māo", pos: "n.", posLabel: "คำนาม", th: "แมว", en: "Cat", emoji: "🐱", file: "mao.png" },
  { id: "cai", word: "菜", pinyin: "cài", pos: "n.", posLabel: "คำนาม", th: "ผัก / อาหาร", en: "Vegetable / Dish", emoji: "🥬" },
  { id: "beizi", word: "杯子", pinyin: "bēizi", pos: "n.", posLabel: "คำนาม", th: "แก้วน้ำ", en: "Cup / Glass", emoji: "🥤", file: "beizi.png" },
  { id: "xuesheng", word: "学生", pinyin: "xuéshēng", pos: "n.", posLabel: "คำนาม", th: "นักเรียน", en: "Student", emoji: "👨‍🎓", file: "xuesheng.png" },
  { id: "laoshi", word: "老师", pinyin: "lǎoshī", pos: "n.", posLabel: "คำนาม", th: "ครู", en: "Teacher", emoji: "👩‍🏫" },
  { id: "jidan", word: "鸡蛋", pinyin: "jīdàn", pos: "n.", posLabel: "คำนาม", th: "ไข่ไก่", en: "Egg", emoji: "🥚" },
  { id: "kou", word: "口", pinyin: "kǒu", pos: "n.", posLabel: "คำนาม", th: "ปาก", en: "Mouth", emoji: "👄" },
  { id: "fan", word: "饭", pinyin: "fàn", pos: "n.", posLabel: "คำนาม", th: "ข้าว", en: "Rice / Meal", emoji: "🍚" },
  { id: "he", word: "喝", pinyin: "hē", pos: "v.", posLabel: "คำกริยา", th: "ดื่ม", en: "Drink", emoji: "🧃" },
  { id: "er", word: "二", pinyin: "èr", pos: "num.", posLabel: "ตัวเลข", th: "สอง", en: "Two", emoji: "✌️" },
  { id: "nihao", word: "你好", pinyin: "nǐ hǎo", pos: "phrase", posLabel: "วลีทักทาย", th: "สวัสดี", en: "Hello", emoji: "👋" },
  { id: "pengyou", word: "朋友", pinyin: "péngyou", pos: "n.", posLabel: "คำนาม", th: "เพื่อน", en: "Friend", emoji: "🤝" },
  { id: "mianbao", word: "面包", pinyin: "miànbāo", pos: "n.", posLabel: "คำนาม", th: "ขนมปัง", en: "Bread", emoji: "🍞" },
  { id: "meimei", word: "妹妹", pinyin: "mèimei", pos: "n.", posLabel: "คำนาม", th: "น้องสาว", en: "Younger Sister", emoji: "👧" },
  { id: "fangjian", word: "房间", pinyin: "fángjiān", pos: "n.", posLabel: "คำนาม", th: "ห้อง", en: "Room", emoji: "🏠" },
  { id: "baitian", word: "白天", pinyin: "báitiān", pos: "n.", posLabel: "คำนาม", th: "กลางวัน", en: "Daytime", emoji: "☀️" },
  { id: "fandian", word: "饭店", pinyin: "fàndiàn", pos: "n.", posLabel: "คำนาม", th: "ร้านอาหาร", en: "Restaurant", emoji: "🍽️" },
  { id: "diannao", word: "电脑", pinyin: "diànnǎo", pos: "n.", posLabel: "คำนาม", th: "คอมพิวเตอร์", en: "Computer", emoji: "💻" }
];

export const CHAT_SCENARIOS = [
  {
    id: "intro",
    title: "👋 1. ทักทาย & แนะนำตัว",
    desc: "การทักทายแรกพบ ถามชื่อ สัญชาติ แนะนำตัว และกล่าวลากันอย่างสมบูรณ์",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดีครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "你好！我是AI小语，很高兴认识你。", pinyin: "Nǐ hǎo! Wǒ shì AI Xiǎoyǔ, hěn gāoxìng rènshi nǐ.", th: "สวัสดีค่ะ! ฉันคือ AI เสี่ยวอวี่ ยินดีที่ได้รู้จักนะคะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", th: "คุณชื่ออะไรเหรอครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我叫AI小语。你叫什么名字？", pinyin: "Wǒ jiào AI Xiǎoyǔ. Nǐ jiào shénme míngzi?", th: "ฉันชื่อ AI เสี่ยวอวี่ คุณชื่ออะไรเหรอคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "我叫李文，我是学生。", pinyin: "Wǒ jiào Lǐ Wén, wǒ shì xuéshēng.", th: "ฉันชื่อหลี่เหวิน เป็นนักเรียนครับ/ค่ะ" },
      { sender: "AI 小语", isAI: true, zh: "李文你好！很高兴认识你！", pinyin: "Lǐ Wén nǐ hǎo! Hěn gāoxìng rènshi nǐ!", th: "ยินดีที่ได้รู้จักคุณหลี่เหวินนะคะ!" },
      { sender: "ผู้เรียน", isAI: false, zh: "我也很高兴认识你！谢谢，再见！", pinyin: "Wǒ yě hěn gāoxìng rènshi nǐ! Xièxie, zàijiàn!", th: "ยินดีที่ได้รู้จักเช่นกันครับ/ค่ะ ขอบคุณครับ/ค่ะ ลาก่อน!" },
      { sender: "AI 小语", isAI: true, zh: "不客气！再见！明天见！", pinyin: "Bú kèqi! Zàijiàn! Míngtiān jiàn!", th: "ยินดีค่ะ! ลาก่อน พรุ่งนี้เจอกันนะคะ!" }
    ],
    qteAtLine: 3,
    challenge: {
      promptTh: "🎯 [QTE Challenge] AI เสี่ยวอวี่ถามว่า '你叫什么名字？' คุณควรตอบว่าอย่างไร?",
      correct: "A",
      evidenceTh: "ประโยค '我叫...' (Wǒ jiào...) ใช้สำหรับแนะนำชื่อของตัวเอง",
      options: [
        { value: "A", zh: "我叫李文", pinyin: "wǒ jiào Lǐ Wén", th: "ฉันชื่อหลี่เหวิน" },
        { value: "B", zh: "我是中国人", pinyin: "wǒ shì Zhōngguórén", th: "ฉันเป็นคนจีน" },
        { value: "C", zh: "不客气", pinyin: "bú kèqi", th: "ยินดีครับ" },
        { value: "D", zh: "再见", pinyin: "zàijiàn", th: "ลาก่อน" }
      ]
    }
  },
  {
    id: "tea",
    title: "🍵 2. ชวนดื่มชา & เครื่องดื่ม",
    desc: "บทสนทนาถามไถ่ความต้องการ ชวนดื่มชา มารยาท และการอำลาจบบท",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "你好吗？", pinyin: "Nǐ hǎo ma?", th: "คุณสบายดีไหมครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我很好，谢谢你！你今天想喝茶吗？", pinyin: "Wǒ hěn hǎo, xièxie nǐ! Nǐ jīntiān xiǎng hē chá ma?", th: "ฉันสบายดีมาก ขอบคุณนะคะ! วันนี้คุณอยากดื่มชาไหมคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "好的，我想喝茶。", pinyin: "Hǎo de, wǒ xiǎng hē chá.", th: "ตกลงครับ/ค่ะ ฉันอยากดื่มชา" },
      { sender: "AI 小语", isAI: true, zh: "给你杯子！请喝茶。", pinyin: "Gěi nǐ bēizi! Qǐng hē chá.", th: "นี่แก้วน้ำค่ะ เชิญดื่มชาได้เลยค่ะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "茶很好喝，谢谢你！", pinyin: "Chá hěn hǎo hē, xièxie nǐ!", th: "ชาอร่อยมากเลย ขอบคุณมากครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "不客气！喜欢就多喝一点！", pinyin: "Bú kèqi! Xǐhuan jiù duō hē yìdiǎn!", th: "ยินดีค่ะ! ถ้าชอบก็ดื่มเพิ่มได้เลยนะคะ!" },
      { sender: "ผู้เรียน", isAI: false, zh: "好的，谢谢！明天见！", pinyin: "Hǎo de, xièxie! Míngtiān jiàn!", th: "ตกลงครับ/ค่ะ ขอบคุณ พรุ่งนี้เจอกันนะ!" },
      { sender: "AI 小语", isAI: true, zh: "明天见！祝你今天开心！", pinyin: "Míngtiān jiàn! Zhù nǐ jīntiān kāixīn!", th: "พรุ่งนี้เจอกันค่ะ! ขอให้วันนี้มีความสุขนะคะ!" }
    ],
    qteAtLine: 3,
    challenge: {
      promptTh: "🎯 [QTE Challenge] เมื่อเสี่ยวอวี่ยื่นแก้วน้ำและชวนว่า '请喝茶' คำว่า '杯子' หมายถึงอะไร?",
      correct: "C",
      evidenceTh: "杯子 (bēizi) แปลว่า แก้วน้ำ / ถ้วย",
      options: [
        { value: "A", zh: "茶", pinyin: "chá", th: "ชา" },
        { value: "B", zh: "菜", pinyin: "cài", th: "อาหาร" },
        { value: "C", zh: "杯子", pinyin: "bēizi", th: "แก้วน้ำ" },
        { value: "D", zh: "饭", pinyin: "fàn", th: "ข้าว" }
      ]
    }
  },
  {
    id: "school",
    title: "🏫 3. พูดคุยชีวิตนักเรียน",
    desc: "บทสนทนาระหว่างครูกับนักเรียนในห้องเรียนจนจบการเรียนประจำวัน",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "老师，早上好！", pinyin: "Lǎoshī, zǎoshang hǎo!", th: "คุณครูครับ/ค่ะ อรุณสวัสดิ์ครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "早上好！你是学生吗？", pinyin: "Zǎoshang hǎo! Nǐ shì xuéshēng ma?", th: "อรุณสวัสดิ์ค่ะ! คุณเป็นนักเรียนใช่ไหมคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "是的，我是学生。", pinyin: "Shì de, wǒ shì xuéshēng.", th: "ใช่ครับ/ค่ะ ฉันเป็นนักเรียน" },
      { sender: "AI 小语", isAI: true, zh: "很高兴在中文课堂看到你！你喜欢学习中文吗？", pinyin: "Hěn gāoxìng zài Zhōngwén kètáng kàndào nǐ! Nǐ xǐhuan xuéxí Zhōngwén ma?", th: "ยินดีมากที่ได้พบคุณในห้องเรียนภาษาจีน! คุณชอบเรียนภาษาจีนไหมคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "我非常喜欢学习中文！", pinyin: "Wǒ fēicháng xǐhuan xuéxí Zhōngwén!", th: "ฉันชอบเรียนภาษาจีนมากเลยครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "太棒了！只要勤练习，你一定会学得很好！加油！", pinyin: "Tài bàng le! Zhǐyào qín liànxí, nǐ yídìng huì xué de hěn hǎo! Jiāyóu!", th: "เยี่ยมมากเลยค่ะ! แค่ขยันฝึกฝน คุณต้องเก่งแน่นอนค่ะ สู้ๆ นะคะ!" },
      { sender: "ผู้เรียน", isAI: false, zh: "谢谢老师！今天学到了很多，再见！", pinyin: "Xièxie lǎoshī! Jīntiān xuédào le hěn duō, zàijiàn!", th: "ขอบคุณครับ/ค่ะคุณครู! วันนี้ได้ความรู้เยอะเลย ลาก่อนครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "不客气！再见！明天见！", pinyin: "Bú kèqi! Zàijiàn! Míngtiān jiàn!", th: "ยินดีค่ะ! ลาก่อน แล้วพบกันใหม่พรุ่งนี้นะคะ!" }
    ],
    qteAtLine: 1,
    challenge: {
      promptTh: "🎯 [QTE Challenge] คุณครูถามว่า '你是学生吗？' คำว่า '学生' แปลว่าอะไร?",
      correct: "B",
      evidenceTh: "学生 (xuéshēng) แปลว่า นักเรียน",
      options: [
        { value: "A", zh: "老师", pinyin: "lǎoshī", th: "ครู" },
        { value: "B", zh: "学生", pinyin: "xuéshēng", th: "นักเรียน" },
        { value: "C", zh: "朋友", pinyin: "péngyou", th: "เพื่อน" },
        { value: "D", zh: "妹妹", pinyin: "mèimei", th: "น้องสาว" }
      ]
    }
  },
  {
    id: "pets",
    title: "🐱 4. คุยเรื่องสัตว์เลี้ยง สุนัข & แมว",
    desc: "บทสนทนาแลกเปลี่ยนเรื่องสัตว์เลี้ยงตัวโปรดจนจบบทสนทนาอย่างสมบูรณ์",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "你好！你喜欢猫还是狗？", pinyin: "Nǐ hǎo! Nǐ xǐhuan māo háishì gǒu?", th: "สวัสดีครับ/ค่ะ คุณชอบแมวหรือชอบสุนัขครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我喜欢猫，也喜欢狗！你呢？", pinyin: "Wǒ xǐhuan māo, yě xǐhuan gǒu! Nǐ ne?", th: "ฉันชอบทั้งแมวและสุนัขเลยค่ะ แล้วคุณล่ะคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "我喜欢狗！狗很可爱。", pinyin: "Wǒ xǐhuan gǒu! Gǒu hěn kě'ài.", th: "ฉันชอบสุนัขครับ/ค่ะ! สุนัขน่ารักมาก" },
      { sender: "AI 小语", isAI: true, zh: "是的，狗很可爱！你有养狗吗？", pinyin: "Shì de, gǒu hěn kě'ài! Nǐ yǒu yǎng gǒu ma?", th: "ใช่ค่ะ สุนัขน่ารักมาก! คุณเลี้ยงสุนัขไว้ไหมคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "有，我有一只小狗，它叫小白。", pinyin: "Yǒu, wǒ yǒu yì zhī xiǎogǒu, tā jiào Xiǎobái.", th: "มีครับ/ค่ะ ฉันมีสุนัขตัวหนึ่ง ชื่อเสี่ยวไป๋" },
      { sender: "AI 小语", isAI: true, zh: "“小白”这个名字真好听！它一定很聪明！", pinyin: "“Xiǎobái” zhège míngzi zhēn hǎotīng! Tā yídìng hěn cōngmíng!", th: "ชื่อ “เสี่ยวไป๋” เพราะมากเลยค่ะ! มันต้องฉลาดมากแน่ๆ!" },
      { sender: "ผู้เรียน", isAI: false, zh: "是的！谢谢你，AI小语！再见！", pinyin: "Shì de! Xièxie nǐ, AI Xiǎoyǔ! Zàijiàn!", th: "ใช่เลยครับ/ค่ะ! ขอบคุณนะ AI เสี่ยวอวี่! ลาก่อนครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "不客气！祝你和小白今天过得开心！再见！", pinyin: "Bú kèqi! Zhù nǐ hé Xiǎobái jīntiān guò de kāixīn! Zàijiàn!", th: "ยินดีค่ะ! ขอให้คุณและเสี่ยวไป๋มีความสุขในวันนี้นะคะ! ลาก่อนค่ะ!" }
    ],
    qteAtLine: 2,
    challenge: {
      promptTh: "🎯 [QTE Challenge] คำว่า '狗' (gǒu) และ '猫' (māo) แปลว่าอะไรตามลำดับ?",
      correct: "A",
      evidenceTh: "狗 (gǒu) = สุนัข, 猫 (māo) = แมว",
      options: [
        { value: "A", zh: "狗=สุนัข, 猫=แมว", pinyin: "gǒu & māo", th: "สุนัข และ แมว" },
        { value: "B", zh: "狗=แมว, 猫=สุนัข", pinyin: "māo & gǒu", th: "แมว และ สุนัข" },
        { value: "C", zh: "狗=นก, 猫=เสือ", pinyin: "niǎo & hǔ", th: "นก และ เสือ" },
        { value: "D", zh: "狗=ปลา, 猫=กระต่าย", pinyin: "yú & tù", th: "ปลา และ กระต่าย" }
      ]
    }
  },
  {
    id: "courtesy",
    title: "🙏 5. ขอโทษ & แสดงความเกรงใจ",
    desc: "การกล่าวขอโทษ การให้อภัย มารยาทต้อนรับ และคำลงท้ายอย่างอบอุ่น",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "对不起，我晚到了！", pinyin: "Duìbuqǐ, wǒ wǎn dào le!", th: "ขอโทษครับ/ค่ะ ฉันมาสาย!" },
      { sender: "AI 小语", isAI: true, zh: "没关系！请进！", pinyin: "Méi guānxi! Qǐng jìn!", th: "ไม่เป็นไรเลยค่ะ! เชิญเข้ามาด้านในเลยค่ะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "谢谢你，AI小语！", pinyin: "Xièxie nǐ, AI Xiǎoyǔ!", th: "ขอบคุณนะ AI เสี่ยวอวี่!" },
      { sender: "AI 小语", isAI: true, zh: "不客气！请坐，喝杯热茶吧。", pinyin: "Bú kèqi! Qǐng zuò, hē bēi rè chá ba.", th: "ยินดีค่ะ! เชิญนั่ง และดื่มชาอุ่นๆ สักแก้วนะคะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "好的，太谢谢你了！", pinyin: "Hǎo de, tài xièxie nǐ le!", th: "ตกลงครับ/ค่ะ ขอบคุณมากจริงๆ ครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "不用客气！没问题！准备好了我们就开始学习吧！", pinyin: "Búyòng kèqi! Méi wèntí! Zhǔnbèi hǎo le wǒmen jiù kāishǐ xuéxí ba!", th: "ไม่ต้องเกรงใจค่ะ! ไม่มีปัญหา! พร้อมแล้วพวกเราเริ่มเรียนกันเลยนะคะ!" },
      { sender: "ผู้เรียน", isAI: false, zh: "好的！我准备好了！", pinyin: "Hǎo de! Wǒ zhǔnbèi hǎo le!", th: "โอเคครับ/ค่ะ! ฉันพร้อมแล้ว!" },
      { sender: "AI 小语", isAI: true, zh: "太棒了！加油！", pinyin: "Tài bàng le! Jiāyóu!", th: "เยี่ยมเลยค่ะ! สู้ๆ นะคะ!" }
    ],
    qteAtLine: 1,
    challenge: {
      promptTh: "🎯 [QTE Challenge] เมื่อมีคนกล่าวว่า '对不起' (duìbuqǐ) คุณควรตอบว่าอย่างไร?",
      correct: "A",
      evidenceTh: "没关系 (méi guānxi) แปลว่า ไม่เป็นไร ใช้ตอบรับเมื่อมีคนขอโทษ",
      options: [
        { value: "A", zh: "没关系", pinyin: "méi guānxi", th: "ไม่เป็นไร" },
        { value: "B", zh: "不客气", pinyin: "bú kèqi", th: "ยินดีครับ" },
        { value: "C", zh: "再见", pinyin: "zàijiàn", th: "ลาก่อน" },
        { value: "D", zh: "你好", pinyin: "nǐ hǎo", th: "สวัสดี" }
      ]
    }
  },
  {
    id: "farewell",
    title: "☀️ 6. ทักทายตามเวลา & การบอกลา",
    desc: "การทักทายยามค่ำ ชื่นชมความตั้งใจ สรุปบทเรียน และการกล่าวราตรีสวัสดิ์สมบูรณ์แบบ",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "晚上好，AI小语！", pinyin: "Wǎnshang hǎo, AI Xiǎoyǔ!", th: "สวัสดีตอนค่ำครับ/ค่ะ AI เสี่ยวอวี่!" },
      { sender: "AI 小语", isAI: true, zh: "晚上好！今天学习辛苦了！", pinyin: "Wǎnshang hǎo! Jīntiān xuéxí xīnkǔ le!", th: "สวัสดีตอนค่ำค่ะ! วันนี้ตั้งใจเรียนเหนื่อยเลยนะคะ!" },
      { sender: "ผู้เรียน", isAI: false, zh: "不辛苦！今天学到了很多中文词汇！", pinyin: "Bù xīnkǔ! Jīntiān xuédào le hěn duō Zhōngwén cíhǔi!", th: "ไม่เหนื่อยเลยครับ/ค่ะ! วันนี้ได้เรียนรู้คำศัพท์ภาษาจีนเยอะมาก!" },
      { sender: "AI 小语", isAI: true, zh: "太棒了！你学得非常快，进步很大！", pinyin: "Tài bàng le! Nǐ xué de fēicháng kuài, jìnbù hěn dà!", th: "เยี่ยมยอดมากค่ะ! คุณเรียนรู้ไวมาก ก้าวหน้าขึ้นเยอะเลย!" },
      { sender: "ผู้เรียน", isAI: false, zh: "谢谢 AI小语！明天见！", pinyin: "Xièxie AI Xiǎoyǔ! Míngtiān jiàn!", th: "ขอบคุณนะ AI เสี่ยวอวี่! พรุ่งนี้เจอกันครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "明天见！祝你有个好梦，晚安！", pinyin: "Míngtiān jiàn! Zhù nǐ yǒu gè hǎo mèng, wǎn'ān!", th: "พรุ่งนี้เจอกันค่ะ! ขอให้ฝันดีนะคะ ราตรีสวัสดิ์ค่ะ!" },
      { sender: "ผู้เรียน", isAI: false, zh: "晚安！再见！", pinyin: "Wǎn'ān! Zàijiàn!", th: "ราตรีสวัสดิ์ครับ/ค่ะ! ลาก่อน!" },
      { sender: "AI 小语", isAI: true, zh: "晚安！拜拜！", pinyin: "Wǎn'ān! Bàibài!", th: "ราตรีสวัสดิ์ค่ะ! บ๊ายบาย!" }
    ],
    qteAtLine: 5,
    challenge: {
      promptTh: "🎯 [QTE Challenge] คำว่า '晚安' (wǎn'ān) มีความหมายว่าอย่างไร?",
      correct: "C",
      evidenceTh: "晚安 (wǎn'ān) แปลว่า ราตรีสวัสดิ์ (Good night)",
      options: [
        { value: "A", zh: "早上好", pinyin: "zǎoshang hǎo", th: "อรุณสวัสดิ์" },
        { value: "B", zh: "你好", pinyin: "nǐ hǎo", th: "สวัสดี" },
        { value: "C", zh: "晚安", pinyin: "wǎn'ān", th: "ราตรีสวัสดิ์" },
        { value: "D", zh: "再见", pinyin: "zàijiàn", th: "ลาก่อน" }
      ]
    }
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
  { id: 1, tones: ["bā", "bá", "bǎ", "bà"], chars: ["八", "拔", "把", "爸"] },
  { id: 2, tones: ["ē", "é", "ě", "è"], chars: ["鹅", "额", "恶", "饿"] },
  { id: 3, tones: ["dā", "dá", "dǎ", "dà"], chars: ["搭", "答", "打", "大"] },
  { id: 4, tones: ["kē", "ké", "kě", "kè"], chars: ["科", "壳", "可", "课"] },
  { id: 5, tones: ["ér", "ěr", "èr"], chars: ["儿", "耳", "二"] }
];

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
