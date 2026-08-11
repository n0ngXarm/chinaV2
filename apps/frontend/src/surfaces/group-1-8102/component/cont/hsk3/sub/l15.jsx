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
  Award,
  Shield,
  Users,
  ArrowRight,
  ChevronRight,
  User,
} from "../../../ui/icon/index.jsx";
import { LessonGameSuite } from "../../../../../../shared/features/games/LessonGameSuite.jsx";

import patternImg from "../../../ui/assets/pattern.png";

// Custom SVG Icons (Strictly avoiding all emojis)
function ChevronDown({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function MapPin({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function Building({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0h4m-4 0H9m4 0v10m-4 0v-5a1 1 0 011-1h2a1 1 0 011 1v5" />
    </svg>
  );
}

function Compass({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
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

function Headphones({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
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

export const lesson15Vocab = [
  { id: 1, word: "半个", pinyin: "bàn gè", th: "ครึ่งหนึ่ง", en: "period or section", type: "คำลักษณนาม" },
  { id: 2, word: "段", pinyin: "duàn", th: "ช่วง, ตอน (ลักษณนาม)", en: "section/part", type: "คำลักษณนาม" },
  { id: 3, word: "附近", pinyin: "fùjìn", th: "บริเวณใกล้เคียง, แถวนี้", en: "nearby", type: "คำนาม" },
  { id: 4, word: "马路", pinyin: "mǎlù", th: "ถนน", en: "road", type: "คำนาม" },
  { id: 5, word: "平时", pinyin: "píngshí", th: "ปกติ, เวลาปกติ", en: "normally; usually", type: "คำนาม" },
  { id: 6, word: "放学", pinyin: "fàngxué", th: "เลิกเรียน", en: "finish school", type: "คำกริยา" },
  { id: 7, word: "游戏", pinyin: "yóuxì", th: "เกม, การเล่นสนุก", en: "game", type: "คำนาม" },
  { id: 8, word: "老人", pinyin: "lǎorén", th: "คนแก่, ผู้สูงอายุ", en: "elderly people", type: "คำนาม" },
  { id: 9, word: "根据", pinyin: "gēnjù", th: "ตามที่, อ้างอิงจาก / ขึ้นอยู่กับ", en: "according to; depend on", type: "คำบุพบท/คำกริยา" },
  { id: 10, word: "了解", pinyin: "liǎojiě", th: "เข้าใจ, รู้รายละเอียด", en: "understand; know", type: "คำกริยา" },
  { id: 11, word: "可是", pinyin: "kěshì", th: "แต่", en: "but; yet", type: "คำสันธาน" },
  { id: 12, word: "以上", pinyin: "yǐshàng", th: "ขึ้นไป, มากกว่า", en: "more than; over", type: "คำนาม" },
  { id: 13, word: "有名", pinyin: "yǒumíng", th: "มีชื่อเสียง", en: "famous; well-known", type: "คำคุณศัพท์" },
  { id: 14, word: "景点", pinyin: "jǐngdiǎn", th: "สถานที่ท่องเที่ยว", en: "scenic spot", type: "คำนาม" },
  { id: 15, word: "游客", pinyin: "yóukè", th: "นักท่องเที่ยว", en: "tourist", type: "คำนาม" },
  { id: 16, word: "外地", pinyin: "wàidì", th: "ต่างถิ่น, ต่างเมือง", en: "other place", type: "คำนาม" },
  { id: 17, word: "聊", pinyin: "liáo", th: "คุย, พูดคุย", en: "chat", type: "คำกริยา" },
  { id: 18, word: "河", pinyin: "hé", th: "แม่น้ำ", en: "river", type: "คำนาม" },
  { id: 19, word: "关系", pinyin: "guānxi", th: "ความสัมพันธ์", en: "relationship", type: "คำนาม" },
  { id: 20, word: "养", pinyin: "yǎng", th: "เลี้ยง, เลี้ยงดู", en: "raise; keep", type: "คำกริยา" },
  { id: 21, word: "西北", pinyin: "xīběi", th: "ตะวันตกเฉียงเหนือ", en: "northwest", type: "คำนาม" },
  { id: 22, word: "经过", pinyin: "jīngguò", th: "ผ่าน / เรื่องราว", en: "pass by; process", type: "คำกริยา/คำนาม" },
  { id: 23, word: "草地", pinyin: "cǎodì", th: "ทุ่งหญ้า", en: "meadow", type: "คำนาม" },
  { id: 24, word: "遇见", pinyin: "yùjiàn", th: "พบ, เจอ", en: "meet", type: "คำกริยา" },
];

export const lesson15Dialogues = [
  {
    title: "课文 1: 在办公室里，王一雪和杨同乐在聊天儿",
    sub: "บทสนทนาที่ 1: ในห้องทำงาน (คุยเรื่องการย้ายไปอยู่หมู่บ้านหลันเทียน)",
    scenarioTag: "Blue Sky Apartments (蓝天小区)",
    bannerImage: bannerApartmentsImg,
    lines: [
      { speaker: "杨同乐", role: "left", avatar: "杨", zh: "您搬到蓝天小区一段时间了，觉得怎么样？", pinyin: "Nín bān dào Lántiān xiǎoqū yí duàn shíjiān le, juéde zěnmeyàng?", th: "คุณย้ายมาอยู่หมู่บ้านหลันเทียนได้สักพักแล้ว รู้สึกอย่างไรบ้างครับ?" },
      { speaker: "王一雪", role: "right", avatar: "王", zh: "小区环境挺好的，附近买东西也很方便，过马路就是超市。", pinyin: "Xiǎoqū huánjìng tǐng hǎo de, fùjìn mǎi dōngxi yě hěn fāngbiàn, guò mǎlù jiù shì chāoshì.", th: "สภาพแวดล้อมในหมู่บ้านดีมาก แถวนี้ซื้อของสะดวก ข้ามถนนไปก็เป็นซูเปอร์มาร์เก็ตแล้ว" },
      { speaker: "杨同乐", role: "left", avatar: "杨", zh: "平时孩子们在哪儿玩？", pinyin: "Píngshí háizimen zài nǎr wán?", th: "ปกติพวกเด็กๆ เล่นกันที่ไหนครับ?" },
      { speaker: "王一雪", role: "right", avatar: "王", zh: "小区里有很多树，孩子们放学后就在树下做游戏。你想买房子吗？", pinyin: "Xiǎoqū lǐ yǒu hěn duō shù, háizimen fàngxué hòu jiù zài shù xià zuò yóuxì. Nǐ xiǎng mǎi fángzi ma?", th: "ในหมู่บ้านมีต้นไม้เยอะ หลังเลิกเรียนพวกเด็กๆ ก็เล่นเกมกันใต้ต้นไม้ คุณอยากซื้อบ้านเหรอ?" },
      { speaker: "杨同乐", role: "left", avatar: "杨", zh: "是。我想买个大房子，让我爸妈过来跟我一起住。", pinyin: "Shì. Wǒ xiǎng mǎi gè dà fángzi, ràng wǒ bàmā guòlái gēn wǒ yìqǐ zhù.", th: "ใช่ครับ ผมอยากซื้อบ้านหลังใหญ่ ให้พ่อแม่ย้ายมาอยู่ด้วยกัน" },
      { speaker: "王一雪", role: "right", avatar: "王", zh: "蓝天小区的老人挺多的，这几年小区根据他们的需要，有了很多变化。", pinyin: "Lántiān xiǎoqū de lǎorén tǐng duō de, zhè jǐ nián xiǎoqū gēnjù tāmen de xūyào, yǒu le hěn duō biànhuà.", th: "ผู้สูงอายุในหมู่บ้านหลันเทียนค่อนข้างเยอะ หลายปีมานี้หมู่บ้านมีการเปลี่ยนแปลงหลายอย่างตามความต้องการของพวกเขา" },
      { speaker: "杨同乐", role: "left", avatar: "杨", zh: "真不错！过几天我去蓝天小区看看。", pinyin: "Zhēn búcuò! Guò jǐ tiān wǒ qù Lántiān xiǎoqū kànkan.", th: "ดีจริงๆ เลยครับ! อีกไม่กี่วันผมจะไปดูที่หมู่บ้านหลันเทียนนะครับ" },
    ],
  },
  {
    title: "课文 2: 在办公室里，王一雪和杨同乐在聊天儿",
    sub: "บทสนทนาที่ 2: ในห้องทำงาน (แนะนำการไปท่องเที่ยวที่เมืองหนานจิง)",
    scenarioTag: "Nanjing Historic City & Tourism (南京旅游)",
    bannerImage: bannerNanjingImg,
    lines: [
      { speaker: "王一雪", role: "left", avatar: "王", zh: "假期我想去南京旅游，但是我不太了解那里。", pinyin: "Jiàqī wǒ xiǎng qù Nánjīng lǚyóu, dànshì wǒ bú tài liǎojiě nàli.", th: "วันหยุดฉันอยากไปเที่ยวหนานจิง แต่ฉันไม่ค่อยรู้เรื่องที่นั่นเท่าไหร่" },
      { speaker: "杨同乐", role: "right", avatar: "杨", zh: "我虽然不是南京人，可是我是在南京上的大学，可以说是半个南京人。", pinyin: "Wǒ suīrán bú shì Nánjīng rén, kěshì wǒ shì zài Nánjīng shàng de dàxué, kěyǐ shuō shì bàn gè Nánjīng rén.", th: "ถึงผมจะไม่ใช่คนหนานจิง แต่ผมเรียนมหาลัยที่หนานจิง เรียกได้ว่าเป็นคนหนานจิงครึ่งหนึ่งเลยครับ" },
      { speaker: "王一雪", role: "left", avatar: "王", zh: "太好了！你快给我介绍一下南京吧。", pinyin: "Tài hǎo le! Nǐ kuài gěi wǒ jièshào yíxià Nánjīng ba.", th: "ดีจังเลย! คุณรีบแนะนำหนานจิงให้ฉันหน่อยสิ" },
      { speaker: "杨同乐", role: "right", avatar: "杨", zh: "南京有两千年以上的历史，有老城、老街，还有很多有名的景点，每年去旅游的游客特别多。", pinyin: "Nánjīng yǒu liǎng qiān nián yǐshàng de lìshǐ, yǒu lǎochéng, lǎojiē, hái yǒu hěn duō yǒumíng de jǐngdiǎn, měi nián qù lǚyóu de yóukè tèbié duō.", th: "หนานจิงมีประวัติศาสตร์ยาวนานกว่าสองพันปี มีเมืองเก่า ถนนเก่า แล้วยังมีสถานที่ท่องเที่ยวที่มีชื่อเสียงมากมาย แต่ละปีนักท่องเที่ยวไปเที่ยวเยอะมากครับ" },
      { speaker: "王一雪", role: "left", avatar: "王", zh: "除了这些以外，你再告诉我一些外地人不知道的地方。", pinyin: "Chúle zhèxiē yǐwài, nǐ zài gàosu wǒ yìxiē wàidìrén bù zhīdào de dìfang.", th: "นอกจากสถานที่เหล่านี้แล้ว คุณช่วยบอกสถานที่ที่คนต่างถิ่นไม่ค่อยรู้ให้ฉันอีกหน่อยสิ" },
      { speaker: "杨同乐", role: "right", avatar: "杨", zh: "那太多了，我得一点儿一点儿给您讲。", pinyin: "Nà tài duō le, wǒ děi yìdiǎnr yìdiǎnr gěi nín jiǎng.", th: "แบบนั้นเยอะมากเลยครับ ผมต้องค่อยๆ เล่าให้คุณฟังทีละนิดทีละหน่อย" },
      { speaker: "王一雪", role: "left", avatar: "王", zh: "行，下班后我请你吃晚饭，咱们边吃边聊。", pinyin: "Xíng, xiàbān hòu wǒ qǐng nǐ chī wǎnfàn, zánmen biān chī biān liáo.", th: "ได้เลย หลังเลิกงานฉันเลี้ยงข้าวเย็นคุณ พวกเราทานไปคุยไปนะ" },
    ],
  },
  {
    title: "课文 3: 在家里，王一雪和刘小明在聊天儿",
    sub: "บทสนทนาที่ 3: ที่บ้าน (คุยเรื่องความสำคัญของแม่น้ำฮวงโห / แม่น้ำเหลือง)",
    scenarioTag: "Huang He / Yellow River History (黄河文化)",
    bannerImage: bannerRiverImg,
    lines: [
      { speaker: "王一雪", role: "left", avatar: "王", zh: "小明，中国有一条大河，它的名字跟颜色有关系，你知道是什么河吗？", pinyin: "Xiǎomíng, Zhōngguó yǒu yì tiáo dà hé, tā de míngzi gēn yánsè yǒu guānxi, nǐ zhīdào shì shénme hé ma?", th: "เสี่ยวหมิง ประเทศจีนมีแม่น้ำสายใหญ่สายหนึ่ง ชื่อของมันมีความสัมพันธ์กับสี คุณรู้ไหมว่าคือแม่น้ำอะไร?" },
      { speaker: "刘小明", role: "right", avatar: "刘", zh: "我知道，是黄河！", pinyin: "Wǒ zhīdào, shì Huáng Hé!", th: "ผมรู้ครับ แม่น้ำฮวงโห (แม่น้ำเหลือง) ครับ!" },
      { speaker: "王一雪", role: "left", avatar: "王", zh: "你说对了。我再问问你，你知道它为什么叫黄河吗？", pinyin: "Nǐ shuō duì le. Wǒ zài wènwen nǐ, nǐ zhīdào tā wèi shénme jiào Huáng Hé ma?", th: "คุณพูดถูกต้องแล้ว ครูถามคุณอีกหน่อย คุณรู้ไหมว่าทำไมมันถึงชื่อแม่น้ำฮวงโห?" },
      { speaker: "刘小明", role: "right", avatar: "刘", zh: "因为河水看起来是黄色的，所以叫这个名字。黄河是中国最长的河吗？", pinyin: "Yīnwèi héshuǐ kànqǐlái shì huángsè de, suǒyǐ jiào zhège míngzi. Huáng Hé shì Zhōngguó zuì cháng de hé ma?", th: "เพราะน้ำในแม่น้ำดูเป็นสีเหลือง ก็เลยชื่อนี้ครับ แม่น้ำฮวงโหเป็นแม่น้ำที่ยาวที่สุดในจีนไหมครับ?" },
      { speaker: "王一雪", role: "left", avatar: "王", zh: "不是。黄河虽然不是最长的河，但是在历史上很重要。", pinyin: "Bú shì. Huáng Hé suīrán bú shì zuì cháng de hé, dànshì zài lìshǐ shang hěn zhòngyào.", th: "ไม่ใช่ แม่น้ำฮวงโหถึงแม้จะไม่ใช่แม่น้ำที่ยาวที่สุด แต่มีความสำคัญในประวัติศาสตร์มาก" },
      { speaker: "刘小明", role: "right", avatar: "刘", zh: "这个我知道。很久以前，很多中国人都住在黄河边上。", pinyin: "Zhège wǒ zhīdào. Hěn jiǔ yǐqián, hěn duō Zhōngguórén dōu zhù zài Huáng Hé biān shang.", th: "เรื่องนี้ผมรู้ครับ นานมาแล้ว คนจีนจำนวนมากอาศัยอยู่ริมแม่น้ำฮวงโห" },
      { speaker: "王一雪", role: "left", avatar: "王", zh: "对。在我们中国人看来，黄河像妈妈一样，养了我们几千年。", pinyin: "Duì. Zài wǒmen Zhōngguórén kànlái, Huáng Hé xiàng māma yíyàng, yǎng le wǒmen jǐ qiān nián.", th: "ถูกต้อง ในมุมมองของคนจีนพวกเรา แม่น้ำฮวงโหเหมือนกับแม่ ฟูมฟักเลี้ยงดูพวกเรามาหลายพันปี" },
    ],
  },
  {
    title: "课文 4: 在家里，王一雪在写日记",
    sub: "บทเรียนที่ 4: บันทึกไดอารี่เรื่องความทรงจำริมแม่น้ำทางทิศตะวันตกเฉียงเหนือของปักกิ่ง",
    scenarioTag: "Childhood River Memories (西北边的小河)",
    bannerImage: bannerLanternImg,
    lines: [
      {
        speaker: "日记内容",
        role: "center",
        avatar: "记",
        zh: "我小时候住在北京的西北边，有一条非常有名的河经过那里。我家就住在河边。那里有高高的大树和绿绿的草地。春天，河边的花都开了，看起来特别漂亮。还记得小时候，一到夏天我就去河里游泳。长大以后，遇到什么不开心的事情，我就去河边的树下坐着，听听鸟叫，看看河水，跟碰见的朋友聊聊天儿，难过的事情不一会儿就忘了。那是我最喜欢的地方。",
        pinyin: "Wǒ xiǎoshíhou zhù zài Běijīng de xīběibiān, yǒu yì tiáo fēicháng yǒumíng de hé jīngguò nàli. Wǒ jiā jiù zhù zài hébiān. Nàli yǒu gāogāo de dàshù hé lǜlǜ de cǎodì. Chūntiān, hébiān de huā dōu kāi le, kànqǐlái tèbié piàoliang. Hái jìde xiǎoshíhou, yí dào xiàtiān wǒ jiù qù hélǐ yóuyǒng. Zhǎngdà yǐhòu, yùdào shénme bù kāixīn de shìqing, wǒ jiù qù hébiān de shù xià zuòzhe, tīngting niǎojiào, kànkan héshuǐ, gēn pèngjiàn de péngyou liáoliao tiānr, nánguò de shìqing bù yíhuìr jiù wàng le. Nà shì wǒ zuì xǐhuan de dìfang.",
        th: "ตอนเด็กๆ ฉันอาศัยอยู่ทางทิศตะวันตกเฉียงเหนือของปักกิ่ง มีแม่น้ำที่มีชื่อเสียงสายหนึ่งไหลผ่านที่นั่น บ้านของฉันก็อยู่ริมแม่น้ำ ที่นั่นมีต้นไม้ต้นสูงๆ และทุ่งหญ้าเขียวขจี ในฤดูใบไม้ผลิ ดอกไม้ริมแม่น้ำบานสะพรั่ง ดูสวยงามเป็นพิเศษ ยังจำได้ว่าตอนเด็กๆ พอถึงฤดูร้อนฉันก็ไปว่ายน้ำในแม่น้ำ พอโตขึ้น หากเจอเรื่องไม่สบายใจ ฉันก็ไปนั่งใต้ต้นไม้ริมแม่น้ำ ฟังเสียงนกซ้อง มองดูน้ำในแม่น้ำ คุยกับเพื่อนที่บังเอิญเจอ เรื่องเศร้าใจไม่นานก็ลืมไปแล้ว นั่นคือสถานที่ที่ฉันชอบที่สุด",
      },
    ],
  },
];

import {
  blueSkyAptImg,
  nanjingCityImg,
  yellowRiverImg,
  studyAbroadImg,
  daughterImg,
  coverHsk1L1Img,
  bannerApartmentsImg,
  bannerNanjingImg,
  bannerRiverImg,
  bannerLanternImg,
} from "../../../ui/assets/photos/index.js";

export const lesson15Quiz = [
  {
    id: 1,
    question_zh: "杨同乐 想在蓝天小区买房子的主要原因是什么？",
    question_th: "หยางถงเล่อ (杨同乐) อยากซื้อบ้านในหมู่บ้านหลันเทียนเพราะเหตุผลใด?",
    image: blueSkyAptImg,
    options: [
      {
        text_zh: "想买个大房子，让父母过来一起住",
        text_th: "อยากซื้อบ้านหลังใหญ่ เพื่อให้พ่อแม่ย้ายมาอยู่ด้วยกัน",
        image: blueSkyAptImg,
        correct: true,
      },
      {
        text_zh: "想在小区附近开一家超市",
        text_th: "อยากเปิดซูเปอร์มาร์เก็ตแถวหมู่บ้าน",
        image: nanjingCityImg,
        correct: false,
      },
      {
        text_zh: "为了让孩子们在树下做游戏",
        text_th: "เพื่อให้พวกเด็กๆ เล่นเกมใต้ต้นไม้เท่านั้น",
        image: yellowRiverImg,
        correct: false,
      },
    ],
    explanation: "ในบทสนทนาที่ 1 หยางถงเล่อบอกว่า: '我想买个大房子，让我爸妈过来跟我一起住。' (ผมอยากซื้อบ้านหลังใหญ่ ให้พ่อแม่ย้ายมาอยู่ด้วยกัน)"
  },
  {
    id: 2,
    question_zh: "为什么 杨同乐 说自己是“半个南京人”？",
    question_th: "ทำไม หยางถงเล่อ ถึงกล่าวว่าตนเองเป็น 'คนหนานจิงครึ่งหนึ่ง'?",
    image: nanjingCityImg,
    options: [
      {
        text_zh: "他虽然不是南京人，但在南京上了大学",
        text_th: "ถึงไม่ใช่คนหนานจิงโดยกำเนิด แต่เรียนจบมหาลัยที่หนานจิง",
        image: studyAbroadImg,
        correct: true,
      },
      {
        text_zh: "因为他每年都去南京旅游很多次",
        text_th: "เพราะเขาไปท่องเที่ยวเมืองหนานจิงปีละหลายครั้ง",
        image: nanjingCityImg,
        correct: false,
      },
      {
        text_zh: "他的母亲是著名的南京导游",
        text_th: "เพราะคุณแม่ของเขาเป็นมัคคุเทศก์ชื่อดังแห่งเมืองหนานจิง",
        image: coverHsk1L1Img,
        correct: false,
      },
    ],
    explanation: "ในบทสนทนาที่ 2 หยางถงเล่อบอกว่า: '我虽然不是南京人，可是我是在南京上的大学，可以说是半个南京人。'"
  },
  {
    id: 3,
    question_zh: "根据课文3，在中国人看来，黄河像什么？",
    question_th: "ตามบทเรียนที่ 3 ในมุมมองของคนจีน แม่น้ำฮวงโห (黄河) เปรียบเหมือนอะไร?",
    image: yellowRiverImg,
    options: [
      {
        text_zh: "像妈妈一样，养育了中国人几千年",
        text_th: "เหมือนกับแม่ ที่เลี้ยงดูอุ้มชูคนจีนมาหลายพันปี",
        image: daughterImg,
        correct: true,
      },
      {
        text_zh: "像一条最长的黄色的龙",
        text_th: "เหมือนมังกรสีเหลืองที่ยาวที่สุดในประเทศจีน",
        image: yellowRiverImg,
        correct: false,
      },
      {
        text_zh: "像一个很有名的大老城",
        text_th: "เหมือนเมืองเก่าโบราณที่มีชื่อเสียงขนานใหญ่",
        image: nanjingCityImg,
        correct: false,
      },
    ],
    explanation: "ในบทสนทนาที่ 3 หวางอี้เสวี่ยกล่าวว่า: '在黄河边上……黄河像妈妈一样，养了我们几千年。'"
  }
];

export function ScenarioQuizL15() {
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
          <p className="text-xs text-[var(--muted)] font-medium">ทดสอบความเข้าใจจากสถานการณ์และรูปภาพประกอบประจำบทเรียน Lesson 15</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {lesson15Quiz.map((q, idx) => {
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
                    ข้อที่ {idx + 1} จาก {lesson15Quiz.length}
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

export function SubjectL15({ onBack }) {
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
    const dialogue = lesson15Dialogues[dIndex];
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
      {/* Top Navigation */}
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
          style={{ backgroundImage: `url(${bannerNanjingImg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-amber-950/80" />
        <div className="absolute -right-12 -bottom-12 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/25 px-4 py-1.5 text-xs font-black text-amber-400 border border-amber-500/40 shadow-sm backdrop-blur-md">
              <BookOpen className="h-4 w-4" />
              HSK 3 • Lesson 15
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
              <CheckCircle2 className="h-3.5 w-3.5" />
              บทเรียนฉบับเต็ม (Full Content)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-3.5 py-1 text-xs font-black text-cyan-300 border border-cyan-400/40">
              <MapPin className="h-3.5 w-3.5" />
              Nanjing City & Environment
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-4 flex-wrap">
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white drop-shadow-md">
                15 我是半个南京人
              </h1>
              <button
                type="button"
                onClick={() => speak("我是半个南京人")}
                className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 active:scale-95 transition-all border border-amber-500/40 shadow-md backdrop-blur-md"
                title="ฟังเสียงหัวข้อบทเรียน"
              >
                <Volume2 className="h-6 w-6" />
              </button>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-amber-300">
              ฉันเป็นคนหนานจิงครึ่งหนึ่ง (I am basically half a Nanjing local)
            </p>
          </div>

          <p className="text-xs sm:text-sm text-amber-100/80 leading-relaxed max-w-2xl font-medium pt-3 border-t border-amber-500/20">
            ในบทเรียนนี้ เราจะเรียนรู้การอธิบายตำแหน่งและสภาพแวดล้อม การแนะนำสถานที่ท่องเที่ยว การใช้บุพบท "根据" (ตามที่/อ้างอิงจาก), การซ้ำคำบอกจำนวน "数词+量词+数词+量词", วลีแสดงความคิดเห็น "在……看来" และ "不一会儿"
          </p>
        </div>
      </header>

      {/* Overview Progress & Stats Cards */}
      <section className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-amber-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">คำศัพท์ประจำบท</span>
            <div className="text-2xl font-black text-amber-700 dark:text-amber-400">{lesson15Vocab.length} คำ</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Vocabulary & Pinyin</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">บทสนทนาโต้ตอบ</span>
            <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400">{lesson15Dialogues.length} ฉาก</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Interactive Dialogues</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <MessageSquare className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-sky-500/30 bg-[var(--card)]/80 backdrop-blur-md p-5 shadow-sm space-y-2 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[var(--muted)]">แบบทดสอบสถานการณ์</span>
            <div className="text-2xl font-black text-sky-700 dark:text-sky-400">3 ข้อ</div>
            <p className="text-[11px] text-[var(--muted)] font-medium">Scenario Quiz</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <Sparkles className="h-6 w-6" />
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

      {/* Lesson Game Suite Section */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)]/90 via-[var(--card)]/80 to-amber-950/20 backdrop-blur-md overflow-hidden shadow-xl">
        <LessonGameSuite embedded defaultLesson="lesson-15" />
      </section>

      {/* Vocabulary Section */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)]/90 via-[var(--card)]/80 to-amber-950/20 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <details className="group" open>
          <summary className="flex items-center justify-between cursor-pointer list-none select-none">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">Vocabulary • 生词</span>
              <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2.5">
                <BookOpen className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                คำศัพท์สำคัญประจำบท (Vocabulary {lesson15Vocab.length} คำ)
              </h2>
              <p className="text-xs text-[var(--muted)] font-medium">
                คลิกคำศัพท์เพื่อฟังเสียงออกเสียงภาษาจีนมาตรฐาน
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300 shrink-0 ml-2 rounded-xl bg-[var(--control-bg)] px-3 py-1.5 border border-[var(--border)] group-hover:border-amber-500/50 transition-colors">
              <span>ย่อ/ขยายคำศัพท์</span>
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180 text-amber-600 dark:text-amber-300" />
            </div>
          </summary>

          <div className="mt-6 pt-6 border-t border-[var(--border)] space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5">
              {lesson15Vocab.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-2xl bg-[var(--control-bg)] p-4 border border-[var(--border)] hover:border-amber-500/50 hover:bg-amber-500/5 transition-all shadow-md group/item"
                >
                  <div className="space-y-1 pr-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-[var(--muted)]">{v.id}.</span>
                      <span className="text-xl font-black text-amber-700 dark:text-amber-300 group-hover/item:scale-105 transition-transform inline-block">
                        {v.word}
                      </span>
                      <span className="text-xs font-bold text-amber-700 dark:text-amber-300">({v.pinyin})</span>
                    </div>
                    <div className="text-xs text-[var(--fg)] font-semibold pl-5">{v.th}</div>
                    <div className="text-[10px] text-[var(--muted)] pl-5 flex items-center gap-1.5">
                      <span>{v.en}</span>
                      <span>•</span>
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/20 font-bold">
                        {v.type}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(v.word)}
                    className="p-2.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25 active:scale-95 transition-all shrink-0 border border-amber-500/20 shadow-sm"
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
        <ScenarioQuizL15 />
      </section>

      {/* Dialogue Virtual Chat Section */}
      <section className="relative z-10 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)]/90 via-[var(--card)]/80 to-amber-950/20 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">Interactive Dialogues • 课文</span>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2.5 mt-0.5">
              <MessageSquare className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              ห้องสนทนาโต้ตอบ Virtual Chat Room (4 บทสนทนา)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1 font-medium">
              ฝึกฟัง อ่าน และโต้ตอบบทสนทนาภาษาจีนพร้อมซับไตเติลพินอินและแปลไทย
            </p>
          </div>
          <span className="text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 px-3.5 py-1.5 rounded-full border border-amber-500/20 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            HSK 3 Interactive Dialogues
          </span>
        </div>

        <div className="space-y-8 pt-2">
          {lesson15Dialogues.map((d, dIdx) => (
            <div
              key={dIdx}
              className="rounded-3xl border border-amber-500/30 bg-[var(--card)]/90 p-5 sm:p-7 space-y-5 shadow-2xl backdrop-blur-md overflow-hidden relative"
            >
              {/* Scenario Header with Unsplash Image */}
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

              <div className="border-b border-[var(--border)] pb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
                    <h3 className="text-base sm:text-lg font-black text-amber-700 dark:text-amber-300">{d.title}</h3>
                  </div>
                  <p className="text-xs text-[var(--muted)] font-semibold pl-4">{d.sub}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handlePlayFullDialogue(dIdx)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all border shadow-md ${
                    playingDialogueIndex === dIdx
                      ? "bg-rose-500/20 text-rose-500 border-rose-400/50 animate-pulse"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/25"
                  }`}
                >
                  {playingDialogueIndex === dIdx ? (
                    <>
                      <Square className="h-4 w-4" />
                      <span>หยุดเล่นเสียง</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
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
                        <div className="w-full max-w-3xl rounded-3xl bg-gradient-to-r from-amber-500/10 via-[var(--card)] to-amber-500/10 p-6 border border-amber-500/30 shadow-xl space-y-4">
                          <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300 border border-amber-500/20">
                              <FileText className="h-3.5 w-3.5" />
                              {line.speaker}
                            </span>
                            <button
                              type="button"
                              onClick={() => speak(line.zh)}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 hover:text-amber-600 transition-colors"
                            >
                              <Volume2 className="h-4 w-4" /> ฟังเสียงบันทึก
                            </button>
                          </div>
                          <div className="text-base sm:text-lg font-black text-[var(--fg)] leading-relaxed tracking-wide">
                            {line.zh}
                          </div>
                          <div className="text-xs font-bold text-amber-700 dark:text-amber-300">{line.pinyin}</div>
                          <div className="text-xs sm:text-sm text-[var(--muted)] font-medium border-t border-amber-500/10 pt-2">
                            {line.th}
                          </div>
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
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 font-black text-amber-700 dark:text-amber-300 border border-amber-500/20 shadow-md text-sm">
                          {line.avatar}
                        </div>
                      )}
                      <div
                        className={`max-w-[88%] sm:max-w-[78%] space-y-2 rounded-3xl p-4.5 border shadow-md transition-all ${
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
                        <div className="text-base sm:text-lg font-black text-[var(--fg)] leading-relaxed">
                          {line.zh}
                        </div>
                        <div className="text-xs font-bold text-amber-700 dark:text-amber-300">{line.pinyin}</div>
                        <div className="text-xs text-[var(--muted)] font-medium pt-0.5 border-t border-[var(--border)]">{line.th}</div>
                      </div>
                      {!isLeft && (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 font-black text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shadow-md text-sm">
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

export default SubjectL15;

