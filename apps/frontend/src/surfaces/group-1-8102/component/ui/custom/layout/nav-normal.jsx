import React from "react";
import {
  Globe,
  Home,
  BookOpen,
  Search,
  X,
  Grid,
} from "../../icon/index.jsx";

import { surfaceHref } from "../../../../../../shared/lib/surface-url.js";

/**
 * NavNormal - Desktop Header Navigation Component (>= 1024px)
 * 
 * Features:
 * - Oriental Cyber & Imperial Red & Gold glassmorphic UI style
 * - Brand logo seal '你 华韵 G1'
 * - Tab links for Overview/Home, HSK 1, HSK 2, HSK 3 using Lucide SVG icons
 * - Search input box with clear button
 * - Central Hub return button
 * - Language switcher pill (TH / ZH / EN)
 * - Theme toggle button (Light / Dark)
 */
export function NavNormal({
  activeTab = "overview",
  setActiveTab,
  language = "th",
  setLanguage,
  searchQuery = "",
  setSearchQuery,
}) {


  const navItems = [
    {
      id: "overview",
      label: { th: "หน้าแรก", zh: "概览", en: "Overview" },
      Icon: Home,
    },
    {
      id: "hsk1",
      label: { th: "HSK 1", zh: "HSK 1", en: "HSK 1" },
      Icon: BookOpen,
    },
    {
      id: "hsk2",
      label: { th: "HSK 2", zh: "HSK 2", en: "HSK 2" },
      Icon: BookOpen,
    },
    {
      id: "hsk3",
      label: { th: "HSK 3", zh: "HSK 3", en: "HSK 3" },
      Icon: BookOpen,
    },
  ];

  const getLabel = (item) => {
    if (typeof item.label === "string") return item.label;
    return item.label[language] || item.label.th || item.label.en || item.id;
  };

  const toggleLanguage = () => {
    if (typeof setLanguage === "function") {
      if (language === "th") setLanguage("zh");
      else if (language === "zh") setLanguage("en");
      else setLanguage("th");
    }
  };

  let centralHref = "/";
  try {
    if (typeof surfaceHref === "function") {
      centralHref = surfaceHref("central", "/", { sourceGroupId: 1 });
    }
  } catch (_) {
    centralHref = "/";
  }

  const handleTabClick = (tabId) => {
    if (typeof setActiveTab === "function") {
      setActiveTab(tabId);
    }
  };

  return (
    <header className="hidden lg:flex sticky top-0 z-50 w-full max-w-full overflow-hidden border-b border-[var(--gold,rgba(212,175,55,0.3))]/30 bg-[var(--nav-bg,rgba(15,23,42,0.85))] backdrop-blur-2xl transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
      {/* Decorative Top Gold Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500/60 to-transparent pointer-events-none" />

      <div className="mx-auto flex w-full max-w-[1920px] 2xl:max-w-full items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 py-3 gap-3 lg:gap-5">
        
        {/* Left: Imperial Brand Logo Seal */}
        <a
          href={centralHref}
          className="group flex items-center gap-2.5 shrink-0 focus:outline-none"
          title="หน้าแรก - 华韵 Greetings G1"
        >
          {/* Imperial Seal Stamp Box */}
          <div className="flex h-8.5 w-8.5 items-center justify-center rounded-xl bg-gradient-to-br from-red-700 via-red-600 to-amber-600 text-white font-black shadow-[0_0_14px_rgba(220,38,38,0.35)] border border-amber-400/40 group-hover:scale-105 group-hover:shadow-[0_0_18px_rgba(245,158,11,0.5)] transition-all duration-300">
            <span className="text-sm font-black tracking-tighter">你</span>
          </div>

          <div className="flex flex-col leading-tight">
            <div className="flex items-center gap-1">
              <span className="text-sm lg:text-base font-black tracking-tight text-[var(--fg)] group-hover:text-amber-400 transition-colors">
                华韵
              </span>
              <span className="text-[9px] font-bold px-1 py-0.2 rounded border border-amber-500/40 text-amber-400 bg-amber-500/10">
                G1
              </span>
            </div>
            <span className="text-[8px] lg:text-[9px] font-medium text-[var(--muted)] tracking-widest uppercase">
              Greetings
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation Tabs */}
        <nav className="flex items-center gap-0.5 lg:gap-1 p-1 rounded-2xl bg-black/20 border border-white/5 backdrop-blur-md shrink-0">
          {navItems.map((item) => {
            const isActive =
              activeTab === item.id ||
              (item.id === "overview" && activeTab === "home");
            const Icon = item.Icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabClick(item.id)}
                className={`flex items-center gap-1.5 px-2.5 lg:px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-amber-500/25 via-red-500/15 to-amber-500/25 text-amber-300 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.25)]"
                    : "text-[var(--fg)] hover:text-amber-200 hover:bg-white/5 border border-transparent"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-amber-400" : "text-[var(--muted)]"}`} />
                <span>{getLabel(item)}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Controls */}
        <div className="flex items-center gap-1.5 lg:gap-2.5 shrink-0">

          {/* Central Portal Return Button */}
          <a
            href={centralHref}
            className="flex h-8 px-2.5 items-center justify-center gap-1 rounded-full border border-red-500/40 bg-gradient-to-r from-red-950/40 to-red-900/30 text-red-300 hover:text-white hover:border-amber-400/60 hover:bg-red-900/60 text-xs font-bold transition-all shadow-sm active:scale-95 shrink-0"
            title="กลับสู่หน้าศูนย์กลาง (Central Hub)"
          >
            <Grid className="h-3.5 w-3.5 text-red-400" />
            <span className="text-xs font-bold hidden min-[1100px]:inline">Hub</span>
          </a>

          {/* Language Switcher Pill */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex h-8 px-2 items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--control-bg)] text-[var(--fg)] hover:border-amber-400 hover:bg-[var(--card)] transition-all active:scale-95 shrink-0"
            title="สลับภาษา (TH / ZH / EN)"
          >
            <Globe className="h-3.5 w-3.5 text-amber-400" />
            <span className="uppercase text-[10px] font-black text-amber-400">{language}</span>
          </button>



        </div>

      </div>
    </header>
  );
}

export default NavNormal;
