import React, { useState } from "react";
import { MessageSquare, Volume2, Sparkles, User, Play, Square, ArrowLeft } from "../../../../ui/icon/index.jsx";

export const defaultDialogues = [
  {
    title: "课文 1: 在教室，白家月和陈天中在聊天",
    sub: "บทสนทนาที่ 1: ในห้องเรียน (คุยเรื่องของขวัญปีใหม่อาจารย์หวัง)",
    lines: [
      { speaker: "白家月", role: "left", avatar: "白", zh: "时间过得真快啊！新年就要到了。", pinyin: "Shíjiān guò de zhēn kuài a! Xīnnián jiù yào dào le.", th: "เวลาผ่านไปเร็วจริงๆ เลย! วันปีใหม่ใกล้จะถึงแล้ว" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "这一年王老师教我们中文，每天工作都很累。", pinyin: "Zhè yì nián Wáng lǎoshī jiāo wǒmen Zhōngwén, měitiān gōngzuò dōu hěn lèi.", th: "ปีนี้อาจารย์หวังสอนภาษาจีนพวกเรา ทุกวันทำงานเหนื่อยมาก" },
      { speaker: "白家月", role: "left", avatar: "白", zh: "是啊，她做得很好。เพราะเธอพวกเราทุกคนเลยชอบเรียนวิชาภาษาจีนมาก", pinyin: "Shì a, tā zuò de hěn hǎo. Yīnwèi tā, wǒmen dōu fēicháng ài shàng Zhōngwén kè.", th: "ใช่แล้ว เธอสอนได้ดีมาก เพราะเธอพวกเราทุกคนเลยชอบเรียนวิชาภาษาจีนมาก" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "我们给她准备个新年礼物吧。你觉得送给她什么好呢？", pinyin: "Wǒmen gěi tā zhǔnbèi gè xīnnián lǐwù ba. Nǐ juéde sòng gěi tā shénme hǎo ne?", th: "พวกเราเตรียมของขวัญปีใหม่ให้เธอกันเถอะ คุณคิดว่ามอบอะไรให้เธอดีล่ะ?" },
      { speaker: "白家月", role: "left", avatar: "白", zh: "王老师喜欢花，就送给她花吧。", pinyin: "Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba.", th: "อาจารย์หวังชอบดอกไม้ งั้นมอบดอกไม้ให้เธอกันเถอะ" },
      { speaker: "陈天中", role: "right", avatar: "陈", zh: "那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。", pinyin: "Nà wǒmen qù huādiàn kànkan, xiànzài mǎi huā de rén duō, xīwàng huādiàn hái yǒu piàoliang de huā.", th: "งั้นพวกเราไปดูที่ร้านดอกไม้กัน ตอนนี้คนซื้อดอกไม้เยอะ หวังว่าร้านดอกไม้ยังมีดอกไม้สวยๆ อยู่" },
    ],
  },
  {
    title: "课文 2: 在教室，王一飞在上课",
    sub: "บทสนทนาที่ 2: ในห้องเรียน (อาจารย์หวังตรวจอักษรจีน '洗手间' ของนักเรียน)",
    lines: [
      { speaker: "白家月", role: "left", avatar: "白", zh: "王老师，今天的词比昨天多了十个。", pinyin: "Wáng lǎoshī, jīntiān de cí bǐ zuótiān duō le shí gè.", th: "อาจารย์หวังครับ คำศัพท์วันนี้เยอะกว่าเมื่อวาน 10 คำครับ" },
      { speaker: "王一飞", role: "right", avatar: "王", zh: "是啊！你们都学会了吗？", pinyin: "Shì a! Nǐmen dōu xuéhuì le ma?", th: "ใช่แล้ว! พวกเธอเรียนรู้จำได้หมดหรือยัง?" },
      { speaker: "安妮", role: "left", avatar: "安", zh: "学会了，没有问题。", pinyin: "Xuéhuì le, méiyǒu wèntí.", th: "เรียนรู้ได้แล้ว ไม่มีปัญหาค่ะ" },
      { speaker: "王一飞", role: "right", avatar: "王", zh: "好。现在我来说，你们在本子上写。", pinyin: "Hǎo. Xiànzài wǒ lái shuō, nǐmen zài běnzi shang xiě.", th: "ดี ตอนนี้ครูจะพูด ให้พวกเธอเขียนลงในสมุดนะ" },
      { speaker: "王一飞", role: "right", avatar: "王", zh: "同学们，“洗手间”的“间”字写错了，它的里面是“日”，不是“口”。", pinyin: "Tóngxuémen, “xǐshǒujiān” de “jiān” zì xiěcuò le, tā de lǐmiàn shì “rì”, bú shì “kǒu”.", th: "นักเรียนทุกคน ตัวอักษร '间' ในคำว่า '洗手间' เขียนผิดนะ ด้านในของมันคือ '日' ไม่ใช่ '口'" },
      { speaker: "白家月", role: "left", avatar: "白", zh: "“日”比“口”多一笔，写“口”就是“问题”的“问”了。", pinyin: "“Rì” bǐ “kǒu” duō yì bǐ, xiě “kǒu” jiù shì “wèntí” de “wèn” le.", th: "'日' มีขีดมากกว่า '口' หนึ่งขีด เขียน '口' ก็กลายเป็น '问' ในคำว่า '问题' แล้ว" },
      { speaker: "王一飞", role: "right", avatar: "王", zh: "没错，你说得很对。", pinyin: "Méi cuò, nǐ shuō de hěn duì.", th: "ไม่ผิด คุณพูดถูกต้องมาก" },
    ],
  },
  {
    title: "课文 3: 在教室，安妮和白家月在聊天",
    sub: "บทสนทนาที่ 3: ในห้องเรียน (คุยเรื่องการซื้อสมุดโน้ตทางอินเทอร์เน็ต)",
    lines: [
      { speaker: "安妮", role: "left", avatar: "安", zh: "家月，你觉得这个本子怎么样？", pinyin: "Jiāyuè, nǐ juéde zhège běnzi zěnmeyàng?", th: "เจียเยว่ คุณคิดว่าสมุดเล่มนี้เป็นอย่างไรบ้าง?" },
      { speaker: "白家月", role: "right", avatar: "白", zh: "很漂亮，多少钱一个？", pinyin: "Hěn piàoliang, duōshao qián yí gè?", th: "สวยมาก เล่มละเท่าไหร่เหรอ?" },
      { speaker: "安妮", role: "left", avatar: "安", zh: "比我们一起买的那个本子贵一点儿。", pinyin: "Bǐ wǒmen yìqǐ mǎi de nàge běnzi guì yìdiǎnr.", th: "แพงกว่าสมุดเล่มที่เราซื้อด้วยกันเล่มนั้นนิดหน่อย" },
      { speaker: "白家月", role: "right", avatar: "白", zh: "这么漂亮的本子，不可能贵一点儿吧？", pinyin: "Zhème piàoliang de běnzi, bù kěnéng guì yìdiǎnr ba?", th: "สมุดสวยขนาดนี้ เป็นไปไม่ได้ที่จะแพงกว่าแค่นิดหน่อยมั้ง?" },
      { speaker: "安妮", role: "left", avatar: "安", zh: "我是上网买的，真没那么贵。我买了两个，送你一个。", pinyin: "Wǒ shì shàngwǎng mǎi de, zhēn méi nàme guì. Wǒ mǎi le liǎng gè, sòng nǐ yí gè.", th: "ฉันซื้อทางอินเทอร์เน็ตน่ะ ไม่ได้แพงขนาดนั้นจริงๆ ฉันซื้อมาสองเล่ม ให้คุณเล่มหนึ่งนะ" },
      { speaker: "白家月", role: "right", avatar: "白", zh: "谢谢！那我送给你什么呢？咖啡杯吧，我最喜欢喝咖啡了。", pinyin: "Xièxie! Nà wǒ sòng gěi nǐ shénme ne? Kāfēibēi ba, wǒ zuì xǐhuan hē kāfēi le.", th: "ขอบคุณนะ! งั้นฉันจะให้อะไรคุณดีล่ะ? แก้วกาแฟแล้วกัน ฉันชอบดื่มกาแฟที่สุดเลย" },
      { speaker: "安妮", role: "left", avatar: "安", zh: "好，那样我们就都有新年礼物了！", pinyin: "Hǎo, nàyàng wǒmen jiù dōu yǒu xīnnián lǐwù le!", th: "ดีเลย แบบนั้นพวกเราก็มีของขวัญปีใหม่กันทั้งคู่แล้ว!" },
    ],
  },
  {
    title: "课文 4: 在房间，白家月在写日记",
    sub: "บทเรียนที่ 4: บันทึกไดอารี่ประจำวันของ白家月",
    lines: [
      {
        speaker: "日记",
        role: "center",
        avatar: "记",
        zh: "新年就要到了，安妮送给我一个新本子。她告诉我是在网上买的，比我的本子贵一点儿。我们班同学也送了王老师漂亮的花，希望她高高兴兴地过个新年。",
        pinyin: "Xīnnián jiù yào dào le, Ānnì sòng gěi wǒ yí gè xīn běnzi. Tā gàosu wǒ shì zài wǎngshang mǎi de, bǐ wǒ de běnzi guì yìdiǎnr. Wǒmen bān tóngxué yě sòng le Wáng lǎoshī piàoliang de huā, xīwàng tā gāogāoxìngxìng de guò gè xīnnián.",
        th: "วันปีใหม่ใกล้จะถึงแล้ว แอนนี่มอบสมุดเล่มใหม่ให้ฉันเล่มหนึ่ง เธอบอกฉันว่าซื้อจากอินเทอร์เน็ต แพงกว่าสมุดของฉันนิดหน่อย เพื่อนร่วมชั้นของพวกเราก็มอบดอกไม้สวยๆ ให้อาจารย์หวัง หวังว่าเธอจะมีความสุขกับการฉลองปีใหม่",
      },
    ],
  },
];

export function Dialogue1Page({ dialogues = defaultDialogues, speak, onBack, onOpenWarmup1, onOpenChat1 }) {
  const [playingDialogueIndex, setPlayingDialogueIndex] = useState(null);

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

  const handlePlayFullDialogue = (dIndex) => {
    const dialogue = dialogues[dIndex];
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
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--fg)] p-4 sm:p-8 space-y-6 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-6 pb-12">
        
        {/* Top Control Bar with Back Button */}
        <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-amber-500/20 px-3 py-1 text-xs font-black text-amber-500 border border-amber-500/30">
              HSK 2 • Virtual Chat Room
            </span>
          </div>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 px-4 py-2 text-xs font-black text-white shadow hover:scale-105 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>เสร็จสิ้น / กลับสู่บทเรียน</span>
            </button>
          )}
        </div>

        {/* Section Title Header */}
        <div className="rounded-3xl border border-amber-500/30 bg-[var(--card)] p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <h2 className="text-2xl font-black text-[var(--fg)] flex items-center gap-2">
                <MessageSquare className="h-7 w-7 text-amber-500" />
                ห้องสนทนาโต้ตอบ Virtual Chat Room
              </h2>
              <p className="text-xs text-[var(--muted)] mt-1">
                จำลองบทสนทนา 4 บทเรียน โต้ตอบภาษาจีนพร้อมเสียงพากย์รายประโยคและซับไตเติล
              </p>
            </div>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Interactive Dialogue
            </span>
          </div>

          {/* Dialogues list in Virtual Chat UI Style */}
          <div className="space-y-8 pt-4">
            {dialogues.map((d, dIdx) => (
              <div key={dIdx} className="rounded-3xl border border-amber-500/25 bg-gradient-to-b from-[var(--control-bg)] to-[var(--card)] p-5 sm:p-7 space-y-5 shadow-lg">
                
                {/* Chat Room Top Bar */}
                <div className="border-b border-[var(--border)] pb-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <h3 className="text-base sm:text-lg font-black text-amber-400">{d.title}</h3>
                    </div>
                    <p className="text-xs text-[var(--muted)]">{d.sub}</p>
                  </div>

                  {/* Play All Button */}
                  <button
                    type="button"
                    onClick={() => handlePlayFullDialogue(dIdx)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all border shadow-sm ${
                      playingDialogueIndex === dIdx
                        ? "bg-red-500/20 text-red-400 border-red-500/40 animate-pulse"
                        : "bg-amber-500/15 text-amber-400 border-amber-500/30 hover:bg-amber-500/25"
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

                {/* Virtual Chat Messages Body */}
                <div className="space-y-4 pt-2">
                  {d.lines.map((line, lIdx) => {
                    const isLeft = line.role === "left";
                    const isCenter = line.role === "center";

                    if (isCenter) {
                      return (
                        <div key={lIdx} className="my-4 flex flex-col items-center justify-center space-y-2">
                          <div className="w-full max-w-2xl rounded-2xl bg-gradient-to-r from-purple-950/40 via-amber-950/30 to-purple-950/40 p-5 border border-purple-500/30 shadow-md space-y-3">
                            <div className="flex items-center justify-between border-b border-purple-500/20 pb-2">
                              <span className="rounded-lg bg-purple-500/20 px-3 py-1 text-xs font-bold text-purple-300 border border-purple-500/30">
                                📖 {line.speaker}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleSpeak(line.zh)}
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
                        {/* Avatar for Left Speaker */}
                        {isLeft && (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 font-black text-amber-400 border border-amber-500/40 shadow-sm text-sm">
                            {line.avatar || line.speaker.charAt(0)}
                          </div>
                        )}

                        {/* Chat Bubble Container */}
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
                              onClick={() => handleSpeak(line.zh)}
                              className="flex items-center gap-1 text-[11px] font-bold text-[var(--gold)] hover:underline"
                            >
                              <Volume2 className="h-3.5 w-3.5" /> ฟังเสียง
                            </button>
                          </div>

                          <div className="text-base font-black text-[var(--fg)] leading-relaxed">
                            {line.zh}
                          </div>
                          <div className="text-xs font-semibold text-[var(--gold)]">
                            {line.pinyin}
                          </div>
                          <div className="text-xs text-[var(--muted)] pt-0.5">
                            {line.th}
                          </div>
                        </div>

                        {/* Avatar for Right Speaker */}
                        {!isLeft && (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 font-black text-emerald-400 border border-emerald-500/40 shadow-sm text-sm">
                            {line.avatar || line.speaker.charAt(0)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dialogue1Page;
