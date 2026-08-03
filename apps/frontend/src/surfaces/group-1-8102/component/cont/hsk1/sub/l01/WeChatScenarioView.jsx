import React, { useState, useRef, useEffect } from "react";
import { useL01 } from "./L01Context.jsx";
import { Volume2, ArrowRight, ArrowLeft, Sparkles, CheckCircle2, X } from "../../../../ui/icon/index.jsx";

const LETTERS = ["A", "B", "C", "D"];

function formatTime() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function WeChatAvatar({ student = false, sm = false }) {
  const box = sm ? "w-9 h-9" : "w-11 h-11";
  if (student) {
    return (
      <div className={`${box} rounded-full bg-gradient-to-br from-rose-400 to-pink-600 border-2 border-rose-300 flex items-center justify-center text-lg shrink-0 shadow-md`}>
        {"\u{1F469}\u200D\u{1F393}"}
      </div>
    );
  }
  return (
    <div className={`${box} rounded-full overflow-hidden border-2 border-cyan-300 bg-cyan-950 flex items-center justify-center shrink-0 shadow-md`}>
      <img
        src={new URL("../../doc/HSK1/lesson-01/assets/xiaoyu.png", import.meta.url).href}
        alt="AI เสี่ยวอวี่"
        className="w-full h-full object-cover"
        onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
      />
      <div className="hidden w-full h-full bg-gradient-to-br from-cyan-400 to-blue-500 items-center justify-center text-white font-black text-base">
        小语
      </div>
    </div>
  );
}

function HelperToggle({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all border ${
        active
          ? "bg-cyan-500/20 border-cyan-500 text-cyan-700 dark:text-cyan-300"
          : "bg-white dark:bg-slate-700 border-[var(--border)] text-[var(--muted)] hover:border-cyan-400"
      }`}
    >
      {label}
    </button>
  );
}

export function WeChatScenarioView({ scenario, onBack }) {
  const {
    speakRole, stopSpeech, showPinyin, setShowPinyin,
    showThai, setShowThai, showEnglish, setShowEnglish,
    playSuccessSound, playErrorSound,
  } = useL01();

  const { lines = [], quizzes = [] } = scenario;

  const items = [];
  lines.forEach((line, i) => {
    items.push({ type: "line", line, idx: i });
    quizzes.filter((q) => q.at === i).forEach((q) => items.push({ type: "quiz", quiz: q }));
  });
  const quizItemIndex = {};
  items.forEach((it, k) => { if (it.type === "quiz") quizItemIndex[it.quiz.id] = k; });

  const [revealCount, setRevealCount] = useState(1);
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [wrongQuiz, setWrongQuiz] = useState(null);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [playingIdx, setPlayingIdx] = useState(-1);
  const chatEndRef = useRef(null);
  const advanceTimerRef = useRef(null);

  const isAnswered = (q) => answers[q.id] !== undefined;
  const allAnswered = quizzes.every(isAnswered);

  const revealedItems = items.slice(0, revealCount);
  const lastItem = revealCount > 0 ? items[Math.min(revealCount, items.length) - 1] : null;
  const blocked = lastItem && lastItem.type === "quiz" && answers[lastItem.quiz.id] === undefined;
  const shownLines = revealedItems.filter((it) => it.type === "line").length;
  const completed = revealCount >= items.length && allAnswered;
  const correctCount = quizzes.filter((q) => answers[q.id] === q.answer).length;

  useEffect(() => {
    setRevealCount(1);
    setStarted(false);
    setAnswers({});
    setWrongQuiz(null);
    setAutoPlaying(false);
    setPlayingIdx(-1);
    if (advanceTimerRef.current) { clearTimeout(advanceTimerRef.current); advanceTimerRef.current = null; }
    stopSpeech();
  }, [scenario, stopSpeech]);

  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [revealCount, answers, started]);

  const playLine = (line, idx) => {
    setPlayingIdx(idx);
    speakRole(line.zh, line.speaker, null, () => setTimeout(() => setPlayingIdx(-1), 350));
  };

  const stepForward = () => {
    if (autoPlaying || completed) return;
    if (!started) { handleStart(); return; }
    if (blocked) return;
    if (revealCount >= items.length) return;
    const nextItem = items[revealCount];
    setRevealCount(revealCount + 1);
    if (nextItem && nextItem.type === "line") playLine(nextItem.line, nextItem.idx);
  };

  const handleStart = () => {
    setStarted(true);
    playLine(lines[0], 0);
  };

  const handleBubbleTap = (line, idx) => {
    if (autoPlaying) return;
    playLine(line, idx);
    if (!blocked) stepForward();
  };

  const handleAnswer = (q, selected) => {
    if (answers[q.id] !== undefined) return;
    if (selected === q.answer) {
      setAnswers((a) => ({ ...a, [q.id]: selected }));
      setWrongQuiz(null);
      playSuccessSound();
      const nextZh = q.options[selected].zh;
      let advanced = false;
      const doAdvance = () => {
        if (advanced) return;
        advanced = true;
        if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
        setRevealCount((c) => Math.min(items.length, Math.max(c, quizItemIndex[q.id] + 2)));
      };
      advanceTimerRef.current = setTimeout(doAdvance, 2500 + nextZh.length * 220);
      speakRole(nextZh, "B", null, doAdvance);
    } else {
      playErrorSound();
      setWrongQuiz(q.id);
      setTimeout(() => setWrongQuiz(null), 650);
    }
  };

  const handleAutoPlay = () => {
    if (!allAnswered) return;
    stopSpeech();
    setRevealCount(items.length);
    setAutoPlaying(true);
    let i = 0;
    const playNext = () => {
      while (i < lines.length) {
        const idx = i;
        setPlayingIdx(idx);
        speakRole(lines[idx].zh, lines[idx].speaker, null, () => {
          i += 1;
          if (i < lines.length) setTimeout(playNext, 600);
          else { setAutoPlaying(false); setPlayingIdx(-1); }
        });
        return;
      }
      setAutoPlaying(false);
      setPlayingIdx(-1);
    };
    playNext();
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center sm:p-4">
      <div className="relative w-full h-[100dvh] sm:max-w-md sm:max-h-[94dvh] sm:rounded-[1.8rem] sm:overflow-hidden bg-[#EDEDED] dark:bg-slate-900 flex flex-col shadow-[0_20px_90px_rgba(0,0,0,0.5)] border border-black/10">
        {/* header */}
        <div className="bg-[#F7F7F7] dark:bg-slate-800 border-b border-black/10 dark:border-slate-700 px-3 py-3 flex items-center gap-3 shrink-0">
          <button type="button" onClick={onBack} className="p-1.5 -ml-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[var(--fg)]">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <WeChatAvatar sm />
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-black text-[var(--fg)] truncate">AI 小语</div>
            <div className="text-xs text-[var(--muted)] truncate">{scenario.title}</div>
          </div>
          <button
            type="button"
            onClick={handleAutoPlay}
            disabled={autoPlaying || !allAnswered}
            title={!allAnswered ? "ตอบครบทุกควิซเพื่อเปิดเล่นเสียงทั้งหมด" : "เล่นเสียงบทสนทนาทั้งหมด"}
            className="p-2 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors border border-emerald-500/20 disabled:opacity-40"
          >
            <Volume2 className="h-4 w-4" />
          </button>
          <button type="button" onClick={onBack} className="p-1.5 rounded-full text-[var(--muted)] hover:bg-black/5 dark:hover:bg-white/10">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* progress bar */}
        <div className="shrink-0 flex items-center gap-2 px-3 py-1.5 bg-[#F7F7F7] dark:bg-slate-800 border-b border-black/10 dark:border-slate-700">
          <div className="flex-1 h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all"
              style={{ width: `${(shownLines / lines.length) * 100}%` }}
            />
          </div>
          <span className="text-[11px] font-bold text-[var(--muted)] shrink-0">{shownLines}/{lines.length}</span>
        </div>

        {/* messages */}
        <div
          className="wechat-scroll relative flex-1 overflow-y-auto overflow-x-hidden px-3 py-4"
          style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.055) 1.1px, rgba(0,0,0,0) 1.1px)", backgroundSize: "14px 14px" }}
        >
          {revealedItems.map((it, k) => {
            if (it.type === "quiz") {
              const q = it.quiz;
              const answered = answers[q.id] !== undefined;
              const picked = answers[q.id];
              const correct = picked === q.answer;
              const isWrong = wrongQuiz === q.id;
              return (
                <div key={q.id} className={`my-3 w-full flex justify-end ${isWrong ? "animate-pulse" : ""}`}>
                  <div className={`max-w-[88%] rounded-2xl rounded-tr-md p-3.5 shadow-sm border bg-white dark:bg-slate-800 ${
                    answered && correct
                      ? "border-emerald-500/60"
                      : answered
                        ? "border-red-500/60"
                        : "border-[var(--border)]"
                  }`}>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Sparkles className="h-4 w-4 text-amber-500" />
                      <span className="text-[11px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        ควิซสนทนา {quizzes.indexOf(q) + 1}/{quizzes.length}
                      </span>
                    </div>
                    <p className="text-[15px] font-bold leading-snug text-[var(--fg)] mb-2.5">{q.q}</p>
                    <div className="space-y-2">
                      {q.options.map((opt, qIdx) => {
                        const isCorrectOpt = qIdx === q.answer;
                        const isPicked = picked === qIdx;
                        return (
                          <button
                            key={qIdx}
                            type="button"
                            disabled={answered}
                            onClick={() => handleAnswer(q, qIdx)}
                            className={`w-full text-left px-3 py-2.5 rounded-xl text-[13px] font-bold border transition-all flex items-center gap-2 ${
                              !answered
                                ? "bg-[#FAF6EC] dark:bg-slate-700 border-[var(--border)] text-[var(--fg)] hover:border-emerald-500 hover:bg-emerald-50/60 active:scale-[0.98]"
                                : isPicked
                                  ? isCorrectOpt
                                    ? "bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-black"
                                    : "bg-red-500/15 border-red-500 text-red-700 dark:text-red-300 font-black"
                                  : "bg-white dark:bg-slate-700 border-[var(--border)] text-[var(--muted)] opacity-50"
                            }`}
                          >
                            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[11px] font-black shrink-0">
                              {LETTERS[qIdx] || (qIdx + 1)}
                            </span>
                            <span className="space-y-0.5 block">
                              <span className="block text-[14px] font-black">{opt.zh || opt.text}</span>
                              {opt.py && <span className="block text-[10px] font-semibold text-amber-600/90 dark:text-amber-300/80">{opt.py}</span>}
                              {opt.th && <span className="block text-[10px] text-[var(--muted)]">{opt.th}</span>}
                            </span>
                            {isPicked && isCorrectOpt && <CheckCircle2 className="h-4 w-4 text-emerald-500 ml-auto shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className={`mt-2.5 text-[13px] font-bold ${correct ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-300"}`}>
                        {correct ? "\u2705 ถูกต้อง! เก่งมาก - สนทนาต่อเลย →" : `\u274C ผิด! คำตอบที่ถูกคือ "${q.options[q.answer].zh || q.options[q.answer].text}"`}
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            const line = it.line;
            const isStudent = line.speaker === "B";
            const isPlaying = playingIdx === it.idx;
            return (
              <div key={`l${it.idx}`} className={`flex items-end gap-2 mb-2 ${isStudent ? "justify-end" : "justify-start"}`}>
                {!isStudent && <WeChatAvatar sm />}
                <div className={`max-w-[76%] ${isStudent ? "ml-auto text-left" : ""}`}>
                  <div
                    className={`relative px-3.5 py-2.5 text-[16px] leading-relaxed cursor-pointer select-none ${
                      isStudent
                        ? "bg-[#95EC69] dark:bg-emerald-600 text-black"
                        : "bg-white dark:bg-slate-700 text-[var(--fg)]"
                    } rounded-2xl ${isStudent ? "rounded-br-md" : "rounded-bl-md"} shadow-sm ${
                      isPlaying ? "ring-2 ring-emerald-400" : ""
                    }`}
                    onClick={() => handleBubbleTap(line, it.idx)}
                  >
                    <div className="font-black font-serif tracking-wide">{line.zh}</div>
                    {started && showPinyin && <div className="text-[12px] font-semibold text-[var(--muted)] mt-1">{line.pinyin}</div>}
                    {started && showThai && <div className="text-[12px] text-[var(--muted)] mt-0.5">{line.th}</div>}
                    {started && showEnglish && <div className="text-xs italic text-[var(--muted)] mt-0.5">{line.en}</div>}
                    <div className="absolute top-1.5 right-1.5 p-1 rounded-full text-[var(--muted)] hover:text-emerald-600 hover:bg-black/5">
                      <Volume2 className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-1 px-1">
                    <span className="text-[10px] text-[var(--muted)]">{formatTime()}</span>
                    <CheckCircle2 className="w-3 h-3 text-[#34B7F1]" />
                  </div>
                </div>
              </div>
            );
          })}

          {revealCount >= items.length && !completed && (
            <div className="mt-3 w-full flex justify-center pb-2">
              <p className="text-xs text-[var(--muted)]">อ่านครบทุกข้อความแล้ว … ยังมีควิซที่ต้องตอบเพื่อจบ</p>
            </div>
          )}

          {completed && (
            <div className="mt-3 w-full flex justify-center pb-2">
              <div className="w-full max-w-[92%] rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center space-y-3 shadow-sm">
                <div className="text-2xl">{"\u{1F3C6}"}</div>
                <p className="text-sm font-black text-emerald-700 dark:text-emerald-300">
                  จบบทสนทนานี้! ตอบควิซถูก {correctCount}/{quizzes.length} ข้อ
                </p>
                <button
                  type="button"
                  onClick={onBack}
                  className="w-full py-2.5 rounded-xl bg-white dark:bg-slate-700 text-[var(--fg)] font-black text-xs shadow-sm border border-[var(--border)] hover:bg-black/5 transition-colors"
                >
                  {"\u2190"} กลับไปเลือกสถานการณ์อื่น / บทเรียน
                </button>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* footer */}
        <div className="bg-[#F7F7F7] dark:bg-slate-800 border-t border-black/10 dark:border-slate-700 px-3 py-2.5 flex flex-col gap-2 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <HelperToggle label="Pinyin" active={showPinyin} onClick={() => setShowPinyin((v) => !v)} />
              <HelperToggle label="ไทย" active={showThai} onClick={() => setShowThai((v) => !v)} />
              <HelperToggle label="EN" active={showEnglish} onClick={() => setShowEnglish((v) => !v)} />
            </div>
            {!started && <span className="text-[11px] text-[var(--muted)]">เริ่มอ่านทีละบรรทัด</span>}
          </div>

          {!completed ? (
            <button
              type="button"
              onClick={stepForward}
              className="w-full py-3 rounded-xl bg-emerald-500 text-white font-black text-sm shadow flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-[0.99] transition-all"
            >
              {!started ? (
                <>
                  <Volume2 className="h-5 w-5" /> เริ่มบทสนทนา
                </>
              ) : blocked ? (
                "ตอบควิซสนทนาก่อนเพื่อคุยต่อ"
              ) : (
                <>
                  ต่อไป <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleAutoPlay}
              disabled={autoPlaying}
              className="w-full py-2 rounded-xl bg-white dark:bg-slate-700 text-[var(--fg)] font-bold text-sm border border-[var(--border)] flex items-center justify-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-600 transition-all disabled:opacity-40"
            >
              <Volume2 className="h-4 w-4" /> {autoPlaying ? "กำลังเล่น..." : "เล่นเสียงทั้งหมดอีกครั้ง"}
            </button>
          )}

          {!started && (
            <p className="text-center text-[11px] text-[var(--muted)]">
              แตะฟองข้อความ หรือกด "ต่อไป" เพื่ออ่านทีละข้อความ · ตอบควิซถูกก่อนถึงก้าวหน้าต่อ
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default WeChatScenarioView;