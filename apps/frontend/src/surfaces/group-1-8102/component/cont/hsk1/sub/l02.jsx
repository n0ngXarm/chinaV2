import React from "react";
import { L02Provider, useL02 } from "./l02/L02Context.jsx";
import { L02HubView } from "./l02/L02HubView.jsx";
import { LearningView } from "./l02/LearningView.jsx";
import { ScenarioView } from "./l02/ScenarioView.jsx";
import { PracticeView } from "./l02/PracticeView.jsx";
import { MiniGameView } from "./l02/MiniGameView.jsx";
import { Square } from "../../../ui/icon/index.jsx";

function L02SubRouter({ onBack }) {
  const { currentView, setCurrentView, activeSpeechText, stopSpeech } = useL02();

  return (
    <div className="relative">
      {currentView === "hub" && <L02HubView onBack={onBack} />}
      {currentView === "learning" && <LearningView />}
      {currentView === "scenario" && <ScenarioView />}
      {currentView === "practice" && <PracticeView />}
      {currentView === "minigame" && <MiniGameView />}

      {/* Floating Stop Speech Button */}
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

export function SubjectL02({ onBack }) {
  return (
    <L02Provider>
      <L02SubRouter onBack={onBack} />
    </L02Provider>
  );
}

export default SubjectL02;
