import React from "react";
import { L01Provider, useL01 } from "./l01/L01Context.jsx";
import { L01NavHub } from "./l01/L01NavHub.jsx";
import { LearningView } from "./l01/LearningView.jsx";
import { MiniGameView } from "./l01/MiniGameView.jsx";
import { PracticeView } from "./l01/PracticeView.jsx";
function Square({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 6h12v12H6z" />
    </svg>
  );
}
import { MAIN_20_VOCAB, HAS_IMAGE, TRANSLATION_QUIZ, DIALOGUE_MATCH } from "./data/l01Data.js";

function SubjectL01Content({ onBack }) {
  const {
    subRoute,
    activeSpeechText,
    stopSpeech,
    mq1Ans, mq2Ans, mq3Ans,
    g1Ans, g2Ans, g3Match,
    toneDone, transAns, dlgMatch
  } = useL01();

  // Calculated Scores
  const mq1Questions = [1, 2, 3];
  const mq1Score = mq1Questions.filter(id => mq1Ans[id] !== undefined && mq1Ans[id].includes("เสียง")).length;
  const mq2Score = Object.keys(mq2Ans).length;
  const mq3Score = Object.keys(mq3Ans).length;

  const g1Target = { 1:"bā", 2:"máo", 3:"gǒu", 4:"chá", 5:"xué" };
  const g1Score = [1,2,3,4,5].filter(id => g1Ans[id] === g1Target[id]).length;

  const g2Target = { 1:"b", 2:"t", 3:"g", 4:"ch", 5:"h" };
  const g2Score = [1,2,3,4,5].filter(id => g2Ans[id] === g2Target[id]).length;

  const g3Score = Object.keys(g3Match).filter(k => g3Match[k] === k).length;
  const totalGameScore = g1Score + g2Score + g3Score;

  const toneScore = Object.values(toneDone).filter(Boolean).length;
  const transScore = TRANSLATION_QUIZ.filter(q => transAns[q.id] === q.answer).length;
  const dlgScore = DIALOGUE_MATCH.filter(q => dlgMatch[q.id] === q.a).length;
  const totalExerciseScore = toneScore + transScore + dlgScore;

  const grandTotalScore = totalGameScore + totalExerciseScore;

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-32 px-2 sm:px-4 text-slate-100">
      <L01NavHub
        onBack={onBack}
        mq1Score={mq1Score}
        mq2Score={mq2Score}
        mq3Score={mq3Score}
        totalGameScore={totalGameScore}
        totalExerciseScore={totalExerciseScore}
      />

      {subRoute === "learning" && (
        <LearningView mq1Score={mq1Score} mq2Score={mq2Score} mq3Score={mq3Score} />
      )}

      {subRoute === "minigame" && (
        <MiniGameView g1Score={g1Score} g2Score={g2Score} g3Score={g3Score} totalGameScore={totalGameScore} />
      )}

      {subRoute === "practice" && (
        <PracticeView
          toneScore={toneScore}
          dlgScore={dlgScore}
          transScore={transScore}
          g1Score={g1Score}
          g2Score={g2Score}
          g3Score={g3Score}
          grandTotalScore={grandTotalScore}
          maxGrandScore={30}
        />
      )}

      {activeSpeechText && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 animate-bounce">
          <button
            type="button"
            onClick={stopSpeech}
            className="px-4 py-2.5 rounded-full bg-red-600/95 text-white font-black text-xs border-2 border-amber-400 shadow-[0_0_20px_rgba(239,68,68,0.6)] flex items-center gap-2 hover:bg-red-500 transition-all backdrop-blur-md"
          >
            <Square className="h-4 w-4 fill-white" />
            <span>🛑 หยุดเล่นเสียงทันที</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function SubjectL01({ onBack }) {
  return (
    <L01Provider>
      <SubjectL01Content onBack={onBack} />
    </L01Provider>
  );
}

export default SubjectL01;
