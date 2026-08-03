import React from "react";
import { L03Provider, useL03 } from "./l03/L03Context.jsx";
import { L03HubView } from "./l03/L03HubView.jsx";
import { LearningView } from "./l03/LearningView.jsx";
import { ScenarioView } from "./l03/ScenarioView.jsx";
import { PracticeView } from "./l03/PracticeView.jsx";
import { MiniGameView } from "./l03/MiniGameView.jsx";
import { Square } from "../../../ui/icon/index.jsx";

function L03SubRouter({ onBack }) {
  const { currentView, setCurrentView, activeSpeechText, stopSpeech } = useL03();

  return (
    <div className="relative">
      {currentView === "hub" && <L03HubView onBack={onBack} />}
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

export function SubjectL03({ onBack }) {
  return (
    <L03Provider>
      <L03SubRouter onBack={onBack} />
    </L03Provider>
  );
}

export default SubjectL03;
