import React from "react";
import { useL03 } from "./L03Context.jsx";
import { ArrowLeft, Sparkles, Volume2 } from "../../../../ui/icon/index.jsx";

export function L03HubView({ onBack }) {
  const { setCurrentView, setLearningTab, speak } = useL03();

  const menuItems = [
    {
      id: "pinyin",
      title: "1. พินอินม้วนลิ้น (zh, ch, sh, r) & แตะฟัน (z, c, s)",
      desc: "ฝึกพยัญชนะม้วนลิ้น, สระกึ่งเสียดแทรก i [ʅ/ɿ] และกฎลดรูป uei/uen",
      icon: "👅",
      color: "from-rose-600/20 to-red-600/20 border-rose-500/30 text-rose-400",
      action: () => { setLearningTab("pinyin"); setCurrentView("learning"); }
    },
    {
      id: "vocab",
      title: "2. คำศัพท์ประจำบทเรียน (Vocabulary)",
      desc: "ฝึกอ่าน 12 คำศัพท์หลัก เช่น 人, 坐, 菜, 书, 手机, 医生, 春 ฯลฯ",
      icon: "📚",
      color: "from-blue-600/20 to-indigo-600/20 border-blue-500/30 text-blue-400",
      action: () => { setLearningTab("vocab"); setCurrentView("learning"); }
    },
    {
      id: "grammar",
      title: "3. ไวยากรณ์บอกสัญชาติ & การเป็นเจ้าของ",
      desc: "โครงสร้าง 我是中国人 และการใช้ 的 (de) หรือละ de",
      icon: "💡",
      color: "from-amber-600/20 to-orange-600/20 border-amber-500/30 text-amber-400",
      action: () => { setLearningTab("grammar"); setCurrentView("learning"); }
    },
    {
      id: "scenarios",
      title: "4. สถานการณ์จำลอง 4 ฉาก (Interactive Scenarios)",
      desc: "บอกสัญชาติในร้านกาแฟ, แนะนำแฟนสาว, ถามเรื่องอาจารย์ และโทรเรื่องงาน",
      icon: "🎭",
      color: "from-emerald-600/20 to-teal-600/20 border-emerald-500/30 text-emerald-400",
      action: () => { setCurrentView("scenario"); }
    },
    {
      id: "practice",
      title: "5. แบบฝึกหัดทบทวน (Exercises & Pure Art)",
      desc: "ฟังพยัญชนะม้วนลิ้น, เติมวรรณยุกต์ และเลือกประโยคจากภาพสถานการณ์",
      icon: "✏️",
      color: "from-purple-600/20 to-pink-600/20 border-purple-500/30 text-purple-400",
      action: () => { setCurrentView("practice"); }
    },
    {
      id: "minigame",
      title: "6. มินิเกม Retroflex Tongue Challenge",
      desc: "เกมทดสอบสายตาและหูในการจับคู่พยัญชนะม้วนลิ้น vs ลิ้นแตะฟัน",
      icon: "🎮",
      color: "from-cyan-600/20 to-teal-600/20 border-cyan-500/30 text-cyan-400",
      action: () => { setCurrentView("minigame"); }
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-950/60 via-red-900/40 to-slate-900 p-6 sm:p-8 border border-rose-500/30 shadow-2xl backdrop-blur-md">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 text-xs font-semibold backdrop-blur-md transition-all flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับหน้าหลัก HSK 1</span>
          </button>
          
          <div className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-300 text-xs font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HSK 1 - Lesson 03</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-rose-300">
              我是中国人 (I'm Chinese)
            </h1>
            <button
              type="button"
              onClick={() => speak("我是中国人")}
              className="p-2 rounded-full bg-rose-500/30 hover:bg-rose-500/50 text-rose-200 transition-all"
              title="ฟังเสียง"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-rose-200/80 max-w-2xl leading-relaxed">
            ฝึกออกเสียงพยัญชนะม้วนลิ้น zh, ch, sh, r และแตะฟัน z, c, s, เรียนรู้การบอกสัญชาติ การใช้ 的 (de) และบทสนทนาโต้ตอบสุดเข้มข้น!
          </p>
        </div>
      </div>

      {/* Grid Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={item.action}
            className={`group cursor-pointer rounded-2xl p-5 bg-gradient-to-br ${item.color} border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl flex flex-col justify-between space-y-4`}
          >
            <div className="flex items-start justify-between">
              <span className="text-3xl p-2 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform">
                {item.icon}
              </span>
              <span className="text-xs font-bold text-[var(--muted)] group-hover:text-[var(--fg)] transition-colors">
                เข้าสู่บทเรียน ➔
              </span>
            </div>

            <div>
              <h3 className="text-base font-black text-[var(--fg)] group-hover:text-rose-600 transition-colors mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
