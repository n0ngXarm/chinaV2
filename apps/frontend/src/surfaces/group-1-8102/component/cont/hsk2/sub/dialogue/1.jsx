import React from "react";
import { MessageSquare, Volume2 } from "../../../../ui/icon/index.jsx";

export const defaultDialogues = [
  {
    title: "课文 1: 在教室，白家月和陈天中在聊天",
    sub: "บทสนทนาที่ 1: ในห้องเรียน (คุยเรื่องของขวัญปีใหม่อาจารย์หวัง)",
    lines: [
      { speaker: "白家月", zh: "时间过得真快啊！新年就要到了。", pinyin: "Shíjiān guò de zhēn kuài a! Xīnnián jiù yào dào le.", th: "เวลาผ่านไปเร็วจริงๆ เลย! วันปีใหม่ใกล้จะถึงแล้ว" },
      { speaker: "陈天中", zh: "这一年王老师教我们中文，每天工作都很累。", pinyin: "Zhè yì nián Wáng lǎoshī jiāo wǒmen Zhōngwén, měitiān gōngzuò dōu hěn lèi.", th: "ปีนี้อาจารย์หวังสอนภาษาจีนพวกเรา ทุกวันทำงานเหนื่อยมาก" },
      { speaker: "白家月", zh: "是啊，她做得很好。因为她，我们都非常爱上中文课。", pinyin: "Shì a, tā zuò de hěn hǎo. Yīnwèi tā, wǒmen dōu fēicháng ài shàng Zhōngwén kè.", th: "ใช่แล้ว เธอสอนได้ดีมาก เพราะเธอพวกเราทุกคนเลยชอบเรียนวิชาภาษาจีนมาก" },
      { speaker: "陈天中", zh: "我们给她准备个新年礼物吧。你觉得送给她什么好呢？", pinyin: "Wǒmen gěi tā zhǔnbèi gè xīnnián lǐwù ba. Nǐ juéde sòng gěi tā shénme hǎo ne?", th: "พวกเราเตรียมของขวัญปีใหม่ให้เธอกันเถอะ คุณคิดว่ามอบอะไรให้เธอดีล่ะ?" },
      { speaker: "白家月", zh: "王老师喜欢花，就送给她花吧。", pinyin: "Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba.", th: "อาจารย์หวังชอบดอกไม้ งั้นมอบดอกไม้ให้เธอกันเถอะ" },
      { speaker: "陈天中", zh: "那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。", pinyin: "Nà wǒmen qù huādiàn kànkan, xiànzài mǎi huā de rén duō, xīwàng huādiàn hái yǒu piàoliang de huā.", th: "งั้นพวกเราไปดูที่ร้านดอกไม้กัน ตอนนี้คนซื้อดอกไม้เยอะ หวังว่าร้านดอกไม้ยังมีดอกไม้สวยๆ อยู่" },
    ],
  },
  {
    title: "课文 2: 在教室，王一飞在上课",
    sub: "บทสนทนาที่ 2: ในห้องเรียน (อาจารย์หวังตรวจอักษรจีน '洗手间' ของนักเรียน)",
    lines: [
      { speaker: "白家月", zh: "王老师，今天的词比昨天多了十个。", pinyin: "Wáng lǎoshī, jīntiān de cí bǐ zuótiān duō le shí gè.", th: "อาจารย์หวังครับ คำศัพท์วันนี้เยอะกว่าเมื่อวาน 10 คำครับ" },
      { speaker: "王一飞", zh: "是啊！你们都学会了吗？", pinyin: "Shì a! Nǐmen dōu xuéhuì le ma?", th: "ใช่แล้ว! พวกเธอเรียนรู้จำได้หมดหรือยัง?" },
      { speaker: "安妮", zh: "学会了，没有问题。", pinyin: "Xuéhuì le, méiyǒu wèntí.", th: "เรียนรู้ได้แล้ว ไม่มีปัญหาค่ะ" },
      { speaker: "王一飞", zh: "好。现在我来说，你们在本子上写。", pinyin: "Hǎo. Xiànzài wǒ lái shuō, nǐmen zài běnzi shang xiě.", th: "ดี ตอนนี้ครูจะพูด ให้พวกเธอเขียนลงในสมุดนะ" },
      { speaker: "王一飞", zh: "同学们，“洗手间”的“间”字写错了，它的里面是“日”，不是“口”。", pinyin: "Tóngxuémen, “xǐshǒujiān” de “jiān” zì xiěcuò le, tā de lǐmiàn shì “rì”, bú shì “kǒu”.", th: "นักเรียนทุกคน ตัวอักษร '间' ในคำว่า '洗手间' เขียนผิดนะ ด้านในของมันคือ '日' ไม่ใช่ '口'" },
      { speaker: "白家月", zh: "“日”比“口”多一笔，写“口”就是“问题”的“问”了。", pinyin: "“Rì” bǐ “kǒu” duō yì bǐ, xiě “kǒu” jiù shì “wèntí” de “wèn” le.", th: "'日' มีขีดมากกว่า '口' หนึ่งขีด เขียน '口' ก็กลายเป็น '问' ในคำว่า '问题' แล้ว" },
      { speaker: "王一飞", zh: "没错，你说得很对。", pinyin: "Méi cuò, nǐ shuō de hěn duì.", th: "ไม่ผิด คุณพูดถูกต้องมาก" },
    ],
  },
  {
    title: "课文 3: 在教室，安妮和白家月在聊天",
    sub: "บทสนทนาที่ 3: ในห้องเรียน (คุยเรื่องการซื้อสมุดโน้ตทางอินเทอร์เน็ต)",
    lines: [
      { speaker: "安妮", zh: "家月，你觉得这个本子怎么样？", pinyin: "Jiāyuè, nǐ juéde zhège běnzi zěnmeyàng?", th: "เจียเยว่ คุณคิดว่าสมุดเล่มนี้เป็นอย่างไรบ้าง?" },
      { speaker: "白家月", zh: "很漂亮，多少钱一个？", pinyin: "Hěn piàoliang, duōshao qián yí gè?", th: "สวยมาก เล่มละเท่าไหร่เหรอ?" },
      { speaker: "安妮", zh: "比我们一起买的那个本子贵一点儿。", pinyin: "Bǐ wǒmen yìqǐ mǎi de nàge běnzi guì yìdiǎnr.", th: "แพงกว่าสมุดเล่มที่เราซื้อด้วยกันเล่มนั้นนิดหน่อย" },
      { speaker: "白家月", zh: "这么漂亮的本子，不可能贵一点儿吧？", pinyin: "Zhème piàoliang de běnzi, bù kěnéng guì yìdiǎnr ba?", th: "สมุดสวยขนาดนี้ เป็นไปไม่ได้ที่จะแพงกว่าแค่นิดหน่อยมั้ง?" },
      { speaker: "安妮", zh: "我是上网买的，真没那么贵。我买了两个，送你一个。", pinyin: "Wǒ shì shàngwǎng mǎi de, zhēn méi nàme guì. Wǒ mǎi le liǎng gè, sòng nǐ yí gè.", th: "ฉันซื้อทางอินเทอร์เน็ตน่ะ ไม่ได้แพงขนาดนั้นจริงๆ ฉันซื้อมาสองเล่ม ให้คุณเล่มหนึ่งนะ" },
      { speaker: "白家月", zh: "谢谢！那我送给你什么呢？咖啡杯吧，我最喜欢喝咖啡了。", pinyin: "Xièxie! Nà wǒ sòng gěi nǐ shénme ne? Kāfēibēi ba, wǒ zuì xǐhuan hē kāfēi le.", th: "ขอบคุณนะ! งั้นฉันจะให้อะไรคุณดีล่ะ? แก้วกาแฟแล้วกัน ฉันชอบดื่มกาแฟที่สุดเลย" },
      { speaker: "安妮", zh: "好，那样我们就都有新年礼物了！", pinyin: "Hǎo, nàyàng wǒmen jiù dōu yǒu xīnnián lǐwù le!", th: "ดีเลย แบบนั้นพวกเราก็มีของขวัญปีใหม่กันทั้งคู่แล้ว!" },
    ],
  },
  {
    title: "课文 4: 在房间，白家月在写日记",
    sub: "บทเรียนที่ 4: บันทึกไดอารี่ประจำวันของ白家月",
    lines: [
      {
        speaker: "日记",
        zh: "新年就要到了，安妮送给我一个新本子。她告诉我是在网上买的，比我的本子贵一点儿。我们班同学也送了王老师漂亮的花，希望她高高兴兴地过个新年。",
        pinyin: "Xīnnián jiù yào dào le, Ānnì sòng gěi wǒ yí gè xīn běnzi. Tā gàosu wǒ shì zài wǎngshang mǎi de, bǐ wǒ de běnzi guì yìdiǎnr. Wǒmen bān tóngxué yě sòng le Wáng lǎoshī piàoliang de huā, xīwàng tā gāogāoxìngxìng de guò gè xīnnián.",
        th: "วันปีใหม่ใกล้จะถึงแล้ว แอนนี่มอบสมุดเล่มใหม่ให้ฉันเล่มหนึ่ง เธอบอกฉันว่าซื้อจากอินเทอร์เน็ต แพงกว่าสมุดของฉันนิดหน่อย เพื่อนร่วมชั้นของพวกเราก็มอบดอกไม้สวยๆ ให้อาจารย์หวัง หวังว่าเธอจะมีความสุขกับการฉลองปีใหม่",
      },
    ],
  },
];

export function Dialogue1Page({ dialogues = defaultDialogues, speak }) {
  const handleSpeak = (text) => {
    if (speak) {
      speak(text);
      return;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-amber-500" />
          เนื้อหาบทสนทนาประจำบท (Texts / 课文 - {dialogues.length} บทเรียน)
        </h2>
        <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          HSK 2 Dialogues
        </span>
      </div>

      <div className="space-y-6">
        {dialogues.map((d, dIdx) => (
          <div key={dIdx} className="rounded-2xl bg-[var(--control-bg)] p-5 border border-[var(--border)] space-y-4">
            <div className="border-b border-[var(--border)] pb-3 flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-base font-black text-amber-400">{d.title}</h3>
                <p className="text-xs text-[var(--muted)]">{d.sub}</p>
              </div>
            </div>

            <div className="space-y-3">
              {d.lines.map((line, lIdx) => (
                <div key={lIdx} className="flex items-start gap-3 rounded-xl bg-[var(--card)] p-3.5 border border-[var(--border)]">
                  <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-400 shrink-0">
                    {line.speaker}
                  </span>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-black text-[var(--fg)]">{line.zh}</span>
                      <button
                        type="button"
                        onClick={() => handleSpeak(line.zh)}
                        className="text-xs text-[var(--gold)] hover:underline flex items-center gap-1 shrink-0"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> ฟังเสียง
                      </button>
                    </div>
                    <div className="text-xs font-semibold text-[var(--gold)]">{line.pinyin}</div>
                    <p className="text-xs text-[var(--muted)]">{line.th}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Dialogue1Page;
