import React, { useState } from "react";
import { BookOpen, ArrowLeft, Volume2, CheckCircle2, Sparkles, MessageSquare, Play, Square } from "../../../ui/icon/index.jsx";
import { LessonGameSuite } from "../../../../../../shared/features/games/LessonGameSuite.jsx";

export const lesson15Vocab = [
  { id: 1, word: "蓝", pinyin: "lán", th: "สีฟ้า, สีน้ำเงิน", en: "blue", type: "คำคุณศัพท์" },
  { id: 2, word: "段", pinyin: "duàn", th: "ช่วง, ตอน (ลักษณนาม)", en: "period or section", type: "คำลักษณนาม" },
  { id: 3, word: "附近", pinyin: "fùjìn", th: "บริเวณใกล้เคียง, แถวนี้", en: "nearby", type: "คำนาม" },
  { id: 4, word: "马路", pinyin: "mǎlù", th: "ถนน", en: "road", type: "คำนาม" },
  { id: 5, word: "平时", pinyin: "píngshí", th: "ปกติ, เวลาปกติ", en: "usually; normal times", type: "คำนาม" },
  { id: 6, word: "放学", pinyin: "fàngxué", th: "เลิกเรียน", en: "(of school) let out", type: "คำกริยา" },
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
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-12">
      
      {/* Top Back Navigation */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-bold text-[var(--gold)] hover:bg-[var(--control-hover)] transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          ย้อนกลับสู่รายการบทเรียน HSK 3
        </button>
      )}

      {/* Hero Banner */}
      <header className="relative overflow-hidden rounded-3xl border border-emerald-500/40 p-8 sm:p-12 shadow-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/25 px-4 py-1.5 text-xs font-black text-emerald-400 border border-emerald-500/40 shadow-sm">
              <BookOpen className="h-4 w-4" />
              HSK 3 - Lesson 15
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-3.5 py-1 text-xs font-black text-cyan-400 border border-cyan-500/30">
              <CheckCircle2 className="h-3.5 w-3.5" />
              พร้อมเรียน
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-black text-[var(--fg)] tracking-tight">
              15 我是半个南京人
            </h1>
            <p className="text-base sm:text-lg font-bold text-emerald-400">
              ฉันเป็นคนหนานจิงครึ่งหนึ่ง (I am basically half a Nanjing local)
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl font-medium pt-2 border-t border-emerald-500/20">
            ในบทเรียนนี้ เราจะเรียนรู้การอธิบายตำแหน่งและสภาพแวดล้อม การแนะนำสถานที่ท่องเที่ยว การใช้บุพบท "根据" (ตามที่/อ้างอิงจาก), การซ้ำคำบอกจำนวน "数词+量词+数词+量词", วลีแสดงความคิดเห็น "在……看来" และ "不一会儿"
          </p>
        </div>
      </header>
      {/* Lesson Games Section */}
      <section className="rounded-3xl border border-emerald-500/30 bg-[var(--card)] p-4 sm:p-6 shadow-[var(--soft-shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-1 pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <span className="text-2xl">🎮</span>
              เกมฝึกทักษะประจำบท (Lesson Games)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              เกมจับคู่คำศัพท์ เรียงประโยค และเติมคำในบริบท จากเนื้อหา Lesson 15
            </p>
          </div>
        </div>
        <div className="pt-4">
          <LessonGameSuite embedded defaultLesson="lesson-15" />
        </div>
      </section>


      {/* Vocabulary Collapsible Section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <details className="group">
          <summary className="flex items-center justify-between cursor-pointer list-none">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase text-emerald-400">คำศัพท์ประจำบท (Vocabulary)</span>
              <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-emerald-500" />
                คำศัพท์สำคัญประจำบท (Vocabulary - 生词 {lesson15Vocab.length} คำ)
              </h2>
              <p className="text-xs text-[var(--muted)]">
                (Key vocabulary items for Lesson 15 / คำศัพท์และพินอินประจำบทเรียน HSK 3)
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--gold)] shrink-0 ml-2">
              <span>คลิกย่อ/ขยายเนื้อหา</span>
              <span className="transition-transform group-open:rotate-180">▼</span>
            </div>
          </summary>

          <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {lesson15Vocab.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-2xl bg-[var(--control-bg)] p-3.5 border border-[var(--border)] hover:border-emerald-500/40 transition-all shadow-sm group/item"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-[var(--muted)]">{v.id}.</span>
                      <span className="text-xl font-black text-emerald-400 group-hover/item:scale-105 transition-transform">{v.word}</span>
                      <span className="text-xs font-semibold text-[var(--gold)]">({v.pinyin})</span>
                    </div>
                    <div className="text-xs text-[var(--fg)] font-medium pl-5">{v.th}</div>
                    <div className="text-[10px] text-[var(--muted)] pl-5">{v.en} • {v.type}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(v.word)}
                    className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 active:scale-95 transition-colors shrink-0"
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

      {/* Dialogue Virtual Chat Section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <MessageSquare className="h-6 w-6 text-emerald-500" />
              ห้องสนทนาโต้ตอบ Virtual Chat Room (บทสนทนาประจำบท 4 บทเรียน)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              ฝึกฟัง อ่าน และโต้ตอบบทสนทนาภาษาจีนพร้อมซับไตเติลพินอินและแปลไทย
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            HSK 3 Interactive Chat
          </span>
        </div>

        <div className="space-y-8 pt-2">
          {lesson15Dialogues.map((d, dIdx) => (
            <div key={dIdx} className="rounded-3xl border border-emerald-500/25 bg-gradient-to-b from-[var(--control-bg)] to-[var(--card)] p-5 sm:p-7 space-y-5 shadow-lg">
              
              <div className="border-b border-[var(--border)] pb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <h3 className="text-base sm:text-lg font-black text-emerald-400">{d.title}</h3>
                  </div>
                  <p className="text-xs text-[var(--muted)]">{d.sub}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handlePlayFullDialogue(dIdx)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all border shadow-sm ${
                    playingDialogueIndex === dIdx
                      ? "bg-red-500/20 text-red-400 border-red-500/40 animate-pulse"
                      : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"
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
                        <div className="w-full max-w-2xl rounded-2xl bg-gradient-to-r from-emerald-950/40 via-cyan-950/30 to-emerald-950/40 p-5 border border-emerald-500/30 shadow-md space-y-3">
                          <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
                            <span className="rounded-lg bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                              📖 {line.speaker}
                            </span>
                            <button
                              type="button"
                              onClick={() => speak(line.zh)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:underline"
                            >
                              <Volume2 className="h-3.5 w-3.5" /> ฟังเสียงบันทึก
                            </button>
                          </div>
                          <div className="text-base font-black text-[var(--fg)] leading-relaxed">{line.zh}</div>
                          <div className="text-xs font-semibold text-[var(--gold)]">{line.pinyin}</div>
                          <div className="text-xs text-[var(--muted)]">{line.th}</div>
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
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 font-black text-amber-400 border border-amber-500/40 shadow-sm text-sm">
                          {line.avatar}
                        </div>
                      )}
                      <div
                        className={`max-w-[85%] sm:max-w-[75%] space-y-1.5 rounded-3xl p-4 border shadow-sm transition-all ${
                          isLeft
                            ? "rounded-tl-none bg-amber-500/10 border-amber-500/30 text-[var(--fg)]"
                            : "rounded-tr-none bg-emerald-500/10 border-emerald-500/30 text-[var(--fg)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-1.5">
                          <span className={`text-xs font-black ${isLeft ? "text-amber-400" : "text-emerald-400"}`}>
                            {line.speaker}
                          </span>
                          <button
                            type="button"
                            onClick={() => speak(line.zh)}
                            className="flex items-center gap-1 text-[11px] font-bold text-[var(--gold)] hover:underline"
                          >
                            <Volume2 className="h-3.5 w-3.5" /> ฟังเสียง
                          </button>
                        </div>
                        <div className="text-base font-black text-[var(--fg)] leading-relaxed">{line.zh}</div>
                        <div className="text-xs font-semibold text-[var(--gold)]">{line.pinyin}</div>
                        <div className="text-xs text-[var(--muted)] pt-0.5">{line.th}</div>
                      </div>
                      {!isLeft && (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 font-black text-emerald-400 border border-emerald-500/40 shadow-sm text-sm">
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
