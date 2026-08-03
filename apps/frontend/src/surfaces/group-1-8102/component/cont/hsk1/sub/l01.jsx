import React from "react";
import { L01Provider, useL01 } from "./l01/L01Context.jsx";
import { L01HubView } from "./l01/L01HubView.jsx";
import { LearningView } from "./l01/LearningView.jsx";
import { PracticeView } from "./l01/PracticeView.jsx";
import { VirtualChatRoom } from "./chat/VirtualChatRoom.jsx";
import { Square } from "../../../ui/icon/index.jsx";

function SubRouter({ onBack }) {
  const { currentView, setCurrentView, activeSpeechText, stopSpeech, speak } = useL01();

  return (
    <div className="relative">
      {currentView === "hub" && <L01HubView onBack={onBack} />}
      {currentView === "learning" && <LearningView />}
      {currentView === "chat" && (
        <VirtualChatRoom speak={speak} onBack={() => setCurrentView("hub")} />
      )}
      {currentView === "minigame" && (
        <div className="p-8 text-center rounded-3xl border border-amber-500/20 bg-[var(--card)] space-y-4">
          <h3 className="text-lg font-black text-amber-400">🎮 มินิเกมทดสอบคำศัพท์ HSK 1</h3>
          <p className="text-xs text-[var(--muted)]">กำลังอัปเดตไฟล์เกมจับคู่คำศัพท์</p>
        </div>
      )}
      {currentView === "practice" && <PracticeView />}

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

export function SubjectL01({ onBack }) {
  return (
    <L01Provider>
      <SubRouter onBack={onBack} />
    </L01Provider>
  );
}

export default SubjectL01;
