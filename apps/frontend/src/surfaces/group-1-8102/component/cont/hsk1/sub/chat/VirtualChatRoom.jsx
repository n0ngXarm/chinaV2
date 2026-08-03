import React, { useState } from "react";
import { Sparkles, Volume2, ArrowLeft, RotateCcw, CheckCircle2, MessageSquare, Play, Square } from "../../../../ui/icon/index.jsx";

export const VIRTUAL_CHAT_SCENARIOS = [
  {
    id: 1,
    title: "1. ทักทายในห้องเรียนแรก (Classroom Greeting)",
    emoji: "🙋‍♂️",
    desc: "ทักทายอาจารย์เสี่ยวอวี่และเพื่อนร่วมชั้นเรียนในคาบเรียนภาษาจีนคาบแรก",
    badge: "HSK 1 • 4 ประโยค + 1 ควิซ",
    bgColor: "from-red-500/10 via-[var(--card)] to-amber-500/10",
    borderColor: "border-red-500/30",
    messages: [
      {
        id: 1,
        speaker: "AI 小语 (ครูเสี่ยวอวี่)",
        avatar: "🤖",
        avatarBg: "from-cyan-500 to-blue-600",
        side: "left",
        zh: "同学们好！欢迎来到中文课堂。",
        pinyin: "Tóngxuémen hǎo! Huānyíng lái dào Zhōngwén kètáng.",
        th: "สวัสดีนักเรียนทุกคน! ยินดีต้อนรับสู่ห้องเรียนภาษาจีน",
      },
      {
        id: 2,
        speaker: "学生 (นักเรียน)",
        avatar: "👩‍🎓",
        avatarBg: "from-rose-500 to-pink-600",
        side: "right",
        zh: "老师好！很高兴认识您。",
        pinyin: "Lǎoshī hǎo! Hěn gāoxìng rènshi nín.",
        th: "สวัสดีครับ/ค่ะคุณครู! ยินดีที่ได้รู้จักครับ/ค่ะ",
      },
      {
        id: 3,
        type: "quiz",
        question: "❓ คำถามทดสอบ: คำว่า 同学们 (Tóngxuémen) แปลว่าอะไร?",
        options: [
          { text: "A. นักเรียนทุกคน", isCorrect: true, hint: "ถูกต้อง! 同学 แปลว่าเพื่อนนักเรียน 们 แสดงพหูพจน์" },
          { text: "B. คุณครูทุกคน", isCorrect: false, hint: "ยังไม่ถูกต้อง (คุณครูคือ 老师)" },
          { text: "C. เพื่อนร่วมงาน", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
        ],
      },
      {
        id: 4,
        speaker: "AI 小语 (ครูเสี่ยวอวี่)",
        avatar: "🤖",
        avatarBg: "from-cyan-500 to-blue-600",
        side: "left",
        zh: "我也很高兴认识大家。今天我们开始学习第一课！",
        pinyin: "Wǒ yě hěn gāoxìng rènshi dàjiā. Jīntiān wǒmen kāishǐ xuéxí dì-yī kè!",
        th: "ครูก็ยินดีที่ได้รู้จักทุกคนค่ะ วันนี้พวกเราจะเริ่มเรียนบทที่ 1 กันนะคะ!",
      },
      {
        id: 5,
        speaker: "学生 (นักเรียน)",
        avatar: "👩‍🎓",
        avatarBg: "from-rose-500 to-pink-600",
        side: "right",
        zh: "太好了！我们准备好了。",
        pinyin: "Tài hǎo le! Wǒmen zhǔnbèi hǎo le.",
        th: "ดีเลยครับ/ค่ะ! พวกเราพร้อมแล้วครับ/ค่ะ",
      },
    ],
  },
  {
    id: 2,
    title: "2. แนะนำเพื่อนใหม่ในห้อง (Introducing New Friend)",
    emoji: "🤝",
    desc: "พานักเรียนใหม่เข้ามาแนะนำตัวให้เพื่อนๆ และอาจารย์รู้จัก",
    badge: "HSK 1 • 4 ประโยค + 1 ควิซ",
    bgColor: "from-blue-500/10 via-[var(--card)] to-cyan-500/10",
    borderColor: "border-blue-500/30",
    messages: [
      {
        id: 1,
        speaker: "安妮 (แอนนี่)",
        avatar: "👩‍🦰",
        avatarBg: "from-amber-500 to-orange-600",
        side: "left",
        zh: "王老师，这是我的新朋友，她叫大卫。",
        pinyin: "Wáng lǎoshī, zhè shì wǒ de xīn péngyou, tā jiào Dàwèi.",
        th: "อาจารย์หวังคะ นี่คือเพื่อนใหม่ของหนู เขาชื่อเดวิดค่ะ",
      },
      {
        id: 2,
        type: "quiz",
        question: "❓ คำถามทดสอบ: 安妮 (Annie) พาใครมาแนะนำให้อาจารย์รู้จัก?",
        options: [
          { text: "A. เพื่อนใหม่ ชื่อ David (大卫)", isCorrect: true, hint: "ถูกต้อง! 大卫 (Dàwèi) คือเดวิด" },
          { text: "B. คุณพ่อของเธอ", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
          { text: "C. คุณครูคนใหม่", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
        ],
      },
      {
        id: 3,
        speaker: "王老师 (อาจารย์หวัง)",
        avatar: "👨‍🏫",
        avatarBg: "from-emerald-500 to-teal-600",
        side: "left",
        zh: "你好大卫！欢迎你来到我们班。",
        pinyin: "Nǐ hǎo Dàwèi! Huānyíng nǐ lái dào wǒmen bān.",
        th: "สวัสดีเดวิด! ยินดีต้อนรับสู่ห้องเรียนของพวกเรานะ",
      },
      {
        id: 4,
        speaker: "大卫 (เดวิด)",
        avatar: "👱‍♂️",
        avatarBg: "from-purple-500 to-indigo-600",
        side: "right",
        zh: "谢谢老师！请多指教。",
        pinyin: "Xièxie lǎoshī! Qǐng duō zhǐjiào.",
        th: "ขอบคุณครับคุณครู! ฝากเนื้อฝากตัวด้วยครับ",
      },
    ],
  },
  {
    id: 3,
    title: "3. พักดื่มชาคุยเรื่องของขวัญ (Tea Break & Gift Chat)",
    emoji: "☕",
    desc: "คุยกันตอนพักเบรกเรื่องจะเลือกซื้อของขวัญวันเกิดให้อาจารย์หวัง",
    badge: "HSK 2 • 4 ประโยค + 1 ควิซ",
    bgColor: "from-amber-500/10 via-[var(--card)] to-yellow-500/10",
    borderColor: "border-amber-500/30",
    messages: [
      {
        id: 1,
        speaker: "白家月 (ไป๋เจียเยว่)",
        avatar: "👧",
        avatarBg: "from-rose-500 to-red-600",
        side: "left",
        zh: "王老师喜欢花，就送给她花吧。",
        pinyin: "Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba.",
        th: "อาจารย์หวังชอบดอกไม้ งั้นพวกเราซื้อดอกไม้ส่งให้เธอกันเถอะ",
      },
      {
        id: 2,
        speaker: "陈天中 (เฉินเทียนจง)",
        avatar: "👦",
        avatarBg: "from-blue-600 to-indigo-600",
        side: "right",
        zh: "这个主意真好！我们买这一束吧。",
        pinyin: "Zhège zhǔyi zhēn hǎo! Wǒmen mǎi zhè yí shù ba.",
        th: "ความคิดนี้เจ๋งมาก! พวกเราซื้อช่อนี้กันเถอะ",
      },
      {
        id: 3,
        type: "quiz",
        question: "❓ คำถามทดสอบ: ประโยคเปรียบเทียบหรือมอบของขวัญ '送给她花' กริยาคืออะไร?",
        options: [
          { text: "A. 送 (sòng - มอบ/ให้)", isCorrect: true, hint: "ถูกต้อง! 送 (sòng) แปลว่า มอบ/มอบให้" },
          { text: "B. 买 (mǎi - ซื้อ)", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
          { text: "C. 喜欢 (xǐhuan - ชอบ)", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
        ],
      },
      {
        id: 4,
        speaker: "白家月 (ไป๋เจียเยว่)",
        avatar: "👧",
        avatarBg: "from-rose-500 to-red-600",
        side: "left",
        zh: "好的，这束花比那束好看多了！",
        pinyin: "Hǎo de, zhè shù huā bǐ nà shù hǎokàn duō le!",
        th: "ตกลงค่ะ ช่อนี้ดูสวยกว่าช่อนั้นเยอะเลย!",
      },
    ],
  },
  {
    id: 4,
    title: "4. ยืมสมุดและอุปกรณ์เรียน (Borrowing Supplies)",
    emoji: "📚",
    desc: "ขอยืมสมุดคัดศัพท์และปากกากับเพื่อนร่วมชั้นเรียน",
    badge: "HSK 2 • 4 ประโยค + 1 ควิซ",
    bgColor: "from-emerald-500/10 via-[var(--card)] to-teal-500/10",
    borderColor: "border-emerald-500/30",
    messages: [
      {
        id: 1,
        speaker: "学生 (นักเรียน)",
        avatar: "👩‍🎓",
        avatarBg: "from-purple-500 to-pink-600",
        side: "right",
        zh: "请问，我可以借你的本子吗？",
        pinyin: "Qǐngwèn, wǒ kěyǐ jiè nǐ de běnzi ma?",
        th: "ขอโทษนะ ฉันขอยืมสมุดของคุณหน่อยได้ไหม?",
      },
      {
        id: 2,
        speaker: "同桌 (เพื่อนร่วมโต๊ะ)",
        avatar: "👨‍🎓",
        avatarBg: "from-amber-500 to-yellow-600",
        side: "left",
        zh: "当然可以！拿给你，这个本子是新的。",
        pinyin: "Dāngrán kěyǐ! Ná gěi nǐ, zhège běnzi shì xīn de.",
        th: "ได้แน่นอน! ยื่นให้นะ สมุดเล่มนี้เป็นเล่มใหม่จ้า",
      },
      {
        id: 3,
        type: "quiz",
        question: "❓ คำถามทดสอบ: ประโยค '拿给你' (Ná gěi nǐ) มีโครงสร้างไวยากรณ์แบบใด?",
        options: [
          { text: "A. ประโยคที่มีกรรมสองตัว (Double-Object Sentence)", isCorrect: true, hint: "ถูกต้อง! 拿 (Verb) + 给 + 你 (Target) + Object" },
          { text: "B. ประโยคปฏิเสธ (Negative Sentence)", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
          { text: "C. ประโยคถามคำถาม (Question Sentence)", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
        ],
      },
      {
        id: 4,
        speaker: "学生 (นักเรียน)",
        avatar: "👩‍🎓",
        avatarBg: "from-purple-500 to-pink-600",
        side: "right",
        zh: "太谢谢你了！",
        pinyin: "Tài xièxie nǐ le!",
        th: "ขอบใจเธอมากเลยนะ!",
      },
    ],
  },
  {
    id: 5,
    title: "5. ขอบคุณและแสดงความเกรงใจ (Polite Expressions)",
    emoji: "🙏",
    desc: "ฝึกใช้สำนวนขอบคุณ ขอโทษ และการตอบรับอย่างสุภาพในชีวิตประจำวัน",
    badge: "HSK 1 • 4 ประโยค + 1 ควิซ",
    bgColor: "from-purple-500/10 via-[var(--card)] to-violet-500/10",
    borderColor: "border-purple-500/30",
    messages: [
      {
        id: 1,
        speaker: "AI 小语 (ครูเสี่ยวอวี่)",
        avatar: "🤖",
        avatarBg: "from-cyan-500 to-blue-600",
        side: "left",
        zh: "这是给你的作业本，写得很好！",
        pinyin: "Zhè shì gěi nǐ de zuòyèběn, xiě de hěn hǎo!",
        th: "นี่คือสมุดการบ้านของเธอนะ เขียนได้ดีมากเลย!",
      },
      {
        id: 2,
        speaker: "学生 (นักเรียน)",
        avatar: "👩‍🎓",
        avatarBg: "from-rose-500 to-pink-600",
        side: "right",
        zh: "谢谢老师！",
        pinyin: "Xièxie lǎoshī!",
        th: "ขอบคุณครับ/ค่ะคุณครู!",
      },
      {
        id: 3,
        speaker: "AI 小语 (ครูเสี่ยวอวี่)",
        avatar: "🤖",
        avatarBg: "from-cyan-500 to-blue-600",
        side: "left",
        zh: "不客气！继续努力。",
        pinyin: "Bú kèqi! Jìxù nǔlì.",
        th: "ไม่เป็นไรจ้ะ! พยายามต่อไปนะ",
      },
      {
        id: 4,
        type: "quiz",
        question: "❓ คำถามทดสอบ: เมื่อมีคนพูดว่า '谢谢' (Xièxie) เราควรตอบกลับว่าอย่างไร?",
        options: [
          { text: "A. 不客气 (Bú kèqi - ไม่เป็นไร/ด้วยความยินดี)", isCorrect: true, hint: "ถูกต้อง! 不客气 เป็นคำตอบรับความขอบคุณอย่างสุภาพ" },
          { text: "B. 对不起 (Duìbuqǐ - ขอโทษ)", isCorrect: false, hint: "ยังไม่ถูกต้อง (ใช้เมื่อต้องการขอโทษ)" },
          { text: "C. 再见 (Zàijiàn - ลาก่อน)", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
        ],
      },
    ],
  },
  {
    id: 6,
    title: "6. กล่าวลาหลังเลิกเรียน (Saying Goodbye after Class)",
    emoji: "🏫",
    desc: "ฝึกกล่าวอำลาอาจารย์และเพื่อนๆ เมื่อบทเรียนเสร็จสิ้นลง",
    badge: "HSK 1 • 4 ประโยค + 1 ควิซ",
    bgColor: "from-rose-500/10 via-[var(--card)] to-pink-500/10",
    borderColor: "border-rose-500/30",
    messages: [
      {
        id: 1,
        speaker: "AI 小语 (ครูเสี่ยวอวี่)",
        avatar: "🤖",
        avatarBg: "from-cyan-500 to-blue-600",
        side: "left",
        zh: "今天的课就到这里，下课！",
        pinyin: "Jīntiān de kè jiù dào zhèlǐ, xiàkè!",
        th: "คาบเรียนวันนี้จบลงเท่านี้ เลิกเรียนได้ค่ะ!",
      },
      {
        id: 2,
        speaker: "全体学生 (นักเรียนทุกคน)",
        avatar: "👥",
        avatarBg: "from-emerald-500 to-teal-600",
        side: "right",
        zh: "谢谢老师，老师再见！",
        pinyin: "Xièxie lǎoshī, lǎoshī zàijiàn!",
        th: "ขอบคุณครับ/ค่ะคุณครู คุณครูลาก่อนครับ/ค่ะ!",
      },
      {
        id: 3,
        type: "quiz",
        question: "❓ คำถามทดสอบ: คำว่า '再见' (Zàijiàn) มีความหมายตรงกับข้อใด?",
        options: [
          { text: "A. ลาก่อน / พบกันใหม่", isCorrect: true, hint: "ถูกต้อง! 再 (พบอีก) + 见 (พบ/เจอ)" },
          { text: "B. สวัสดีตอนเช้า", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
          { text: "C. ขอบคุณมาก", isCorrect: false, hint: "ยังไม่ถูกต้อง" },
        ],
      },
      {
        id: 4,
        speaker: "AI 小语 (ครูเสี่ยวอวี่)",
        avatar: "🤖",
        avatarBg: "from-cyan-500 to-blue-600",
        side: "left",
        zh: "同学们再见！明天见！",
        pinyin: "Tóngxuémen zàijiàn! Míngtiān jiàn!",
        th: "ลาก่อนเหล่านักเรียน! ไว้เจอกันพรุ่งนี้นะคะ!",
      },
    ],
  },
];

export function VirtualChatRoom({ scenarios = VIRTUAL_CHAT_SCENARIOS, speak, onBack }) {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [score, setScore] = useState(0);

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

  const handleAnswerQuiz = (qId, option) => {
    if (quizAnswers[qId]) return;

    setQuizAnswers({
      ...quizAnswers,
      [qId]: option,
    });

    if (option.isCorrect) {
      setScore((prev) => prev + 20);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--fg)] p-4 sm:p-8 space-y-6 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-6 pb-16">
        
        {/* Top Bar with Navigation */}
        <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-amber-500/20 px-3 py-1 text-xs font-black text-amber-500 border border-amber-500/30 flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5" />
              ห้องสนทนาโต้ตอบ 6 สถานการณ์ (Classroom Story Style)
            </span>
          </div>

          {selectedScenario ? (
            <button
              type="button"
              onClick={() => setSelectedScenario(null)}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold text-amber-400 border border-amber-500/30 hover:bg-amber-500/20 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>เลือกสถานการณ์อื่น</span>
            </button>
          ) : (
            onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 px-4 py-2 text-xs font-black text-white shadow hover:scale-105 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>เสร็จสิ้น / กลับสู่บทเรียน</span>
              </button>
            )
          )}
        </div>

        {/* Phase 1: Scenario Selector Grid */}
        {!selectedScenario ? (
          <div className="space-y-6">
            <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)] via-[var(--card)] to-amber-950/20 p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-[var(--fg)] flex items-center gap-2">
                    <Sparkles className="h-7 w-7 text-amber-400" />
                    ห้องสนทนาโต้ตอบ 6 สถานการณ์ 🎭
                  </h1>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    เลือกสถานการณ์ ➔ เรียนรู้บทสนทนาโต้ตอบ ➔ ตอบคำถามควิซระหว่างสนทนา (Classroom Story Style)
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-2xl bg-amber-500/10 px-4 py-2 border border-amber-500/20 text-center">
                  <div>
                    <div className="text-xl font-black text-amber-400">{score} คะแนน</div>
                    <div className="text-[10px] font-bold text-[var(--muted)]">คะแนนควิซสะสม</div>
                  </div>
                </div>
              </div>

              {/* Grid of 6 Scenarios */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {scenarios.map((sc) => (
                  <div
                    key={sc.id}
                    onClick={() => setSelectedScenario(sc)}
                    className={`group cursor-pointer rounded-3xl border ${sc.borderColor} bg-gradient-to-br ${sc.bgColor} p-6 space-y-4 hover:scale-[1.02] hover:shadow-xl transition-all flex flex-col justify-between`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl">{sc.emoji}</span>
                        <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                          {sc.badge}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-base font-black text-[var(--fg)] group-hover:text-amber-400 transition-colors">
                          {sc.title}
                        </h3>
                        <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
                          {sc.desc}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow group-hover:brightness-110 transition-all"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>เปิดห้องสนทนา →</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Phase 2: Active Classroom Story Chat Room */
          <div className="space-y-6 animate-fade-in">
            {/* Active Scenario Banner */}
            <div className={`rounded-3xl border ${selectedScenario.borderColor} bg-gradient-to-br ${selectedScenario.bgColor} p-6 space-y-3 shadow-lg flex flex-wrap items-center justify-between gap-4`}>
              <div className="flex items-center gap-3">
                <span className="text-4xl">{selectedScenario.emoji}</span>
                <div>
                  <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    {selectedScenario.badge}
                  </span>
                  <h2 className="text-xl font-black text-[var(--fg)] mt-0.5">
                    {selectedScenario.title}
                  </h2>
                  <p className="text-xs text-[var(--muted)]">{selectedScenario.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    selectedScenario.messages.forEach((msg) => {
                      if (msg.zh) handleSpeak(msg.zh);
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/20 px-3.5 py-2 text-xs font-bold text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-all"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>ฟังบทสนทนาทั้งหมด</span>
                </button>
              </div>
            </div>

            {/* Chat Messages Feed */}
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6 space-y-6 shadow-xl min-h-[400px]">
              {selectedScenario.messages.map((msg, idx) => {
                if (msg.type === "quiz") {
                  const answeredOption = quizAnswers[msg.id];

                  return (
                    <div
                      key={idx}
                      className="my-6 rounded-2xl border-2 border-dashed border-amber-500/40 bg-[var(--control-bg)] p-5 space-y-4 shadow-md animate-fade-in"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-amber-400 flex items-center gap-1.5">
                          <Sparkles className="h-4 w-4" />
                          ควิซระหว่างบทสนทนา (Classroom Quiz Prompt)
                        </span>
                        {answeredOption && (
                          <span
                            className={`text-xs font-bold px-3 py-0.5 rounded-full border ${
                              answeredOption.isCorrect
                                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                                : "bg-red-500/20 text-red-400 border-red-500/30"
                            }`}
                          >
                            {answeredOption.isCorrect ? "✓ ถูกต้อง +20 คะแนน!" : "✕ ตอบไม่ถูกต้อง"}
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm font-black text-[var(--fg)]">{msg.question}</h4>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {msg.options.map((opt, oIdx) => {
                          const isSelected = answeredOption === opt;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleAnswerQuiz(msg.id, opt)}
                              disabled={!!answeredOption}
                              className={`p-3 rounded-xl text-xs font-bold border transition-all text-left flex flex-col justify-between gap-2 ${
                                isSelected
                                  ? opt.isCorrect
                                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow"
                                    : "bg-red-500/20 border-red-500 text-red-300 shadow"
                                  : "bg-[var(--card)] border-[var(--border)] text-[var(--fg)] hover:border-amber-500 hover:text-amber-400"
                              }`}
                            >
                              <span>{opt.text}</span>
                              {isSelected && (
                                <span className="text-[10px] opacity-80 mt-1">{opt.hint}</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                // Standard Bubble Message
                const isLeft = msg.side === "left";
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
                  >
                    {/* Speaker Avatar */}
                    <div
                      className={`h-10 w-10 sm:h-11 sm:w-11 rounded-2xl bg-gradient-to-br ${msg.avatarBg} text-white flex items-center justify-center text-xl shrink-0 shadow border border-white/20`}
                    >
                      {msg.avatar}
                    </div>

                    {/* Bubble Content */}
                    <div className={`space-y-1 max-w-[85%] sm:max-w-[75%] ${isLeft ? "text-left" : "text-right"}`}>
                      <div className="text-[10px] font-black text-[var(--muted)] px-1">
                        {msg.speaker}
                      </div>

                      <div
                        className={`rounded-2xl p-4 space-y-1.5 shadow-sm border ${
                          isLeft
                            ? "bg-[var(--control-bg)] border-[var(--border)] text-[var(--fg)] rounded-tl-none"
                            : "bg-amber-500/15 border-amber-500/30 text-[var(--fg)] rounded-tr-none"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="font-black text-base sm:text-lg tracking-wide text-[var(--fg)]">
                            {msg.zh}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeak(msg.zh)}
                            className="p-1.5 rounded-lg text-amber-400 hover:bg-amber-500/20 transition-colors shrink-0"
                            title="ฟังเสียงประโยคนี้"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="font-semibold text-xs text-[var(--gold)]">
                          {msg.pinyin}
                        </div>
                        <div className="text-xs text-[var(--muted)]">
                          {msg.th}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default VirtualChatRoom;
