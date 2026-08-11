import React, { useState } from "react";
import {
  Home,
  BookOpen,
  Grid,
  Globe,
  Search,
  X,
} from "../../icon/index.jsx";

import { surfaceHref } from "../../../../../../shared/lib/surface-url.js";

export function NavBottom({
  activeTab,
  setActiveTab,
  language = "th",
  setLanguage,
  searchQuery = "",
  setSearchQuery,
}) {

  const [showSearch, setShowSearch] = useState(false);

  const centralHref = surfaceHref("central", "/", { sourceGroupId: 1 });

  const navItems = [
    {
      id: "overview",
      label: { th: "หน้าแรก", zh: "首页", en: "Home" },
      icon: Home,
    },
    {
      id: "hsk1",
      label: { th: "HSK 1", zh: "HSK 1", en: "HSK 1" },
      icon: BookOpen,
    },
    {
      id: "hsk2",
      label: { th: "HSK 2", zh: "HSK 2", en: "HSK 2" },
      icon: BookOpen,
    },
    {
      id: "hsk3",
      label: { th: "HSK 3", zh: "HSK 3", en: "HSK 3" },
      icon: BookOpen,
    },
  ];

  const searchPlaceholders = {
    th: "ค้นหาบทเรียน...",
    zh: "搜索课程...",
    en: "Search lessons...",
  };

  const toggleLanguage = () => {
    if (typeof setLanguage !== "function") return;
    if (language === "th") setLanguage("zh");
    else if (language === "zh") setLanguage("en");
    else setLanguage("th");
  };

  const handleTabClick = (tabId) => {
    if (typeof setActiveTab === "function") {
      setActiveTab(tabId);
    }
  };

  return (
    <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[94vw] max-w-[calc(100vw-1rem)] sm:max-w-md lg:hidden pointer-events-auto transition-all duration-300">
      {/* Main Floating Rounded Bottom Navigation Bar */}
      <div className="flex items-center justify-between rounded-full border border-[var(--gold)]/40 bg-[var(--card)]/90 backdrop-blur-2xl px-1.5 sm:px-2.5 py-1.5 shadow-2xl shadow-red-950/25 transition-all duration-300 w-full overflow-x-auto no-scrollbar">
        
        {/* Primary Tabs (Home & HSK 1-3) */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabClick(item.id)}
                className={`relative flex flex-col items-center justify-center rounded-full px-1.5 sm:px-2.5 py-1 transition-all duration-300 active:scale-95 ${
                  isActive
                    ? "bg-gradient-to-r from-red-600 to-amber-600 text-white font-bold shadow-lg shadow-red-600/40 scale-105"
                    : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--control-hover)] font-medium"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-white animate-pulse" : ""}`} />
                <span className="text-[9px] mt-0.5 tracking-tight font-sans whitespace-nowrap hidden min-[360px]:inline">
                  {item.label[language] || item.label.th}
                </span>

                {/* Subtle active glow pill under the active tab */}
                {isActive && (
                  <span className="absolute -bottom-1 h-1 w-3 rounded-full bg-amber-400 blur-[2px]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Vertical Divider */}
        <div className="h-6 w-px bg-[var(--gold)]/30 mx-0.5 opacity-60 shrink-0" />

        {/* Quick Controls: Central, Language, Theme */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Central Portal Link Button */}
          <a
            href={centralHref}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:border-red-500/50 transition-all active:scale-95"
            title="กลับสู่หน้าศูนย์กลาง (Central Hub)"
            aria-label="Central Hub"
          >
            <Grid className="h-3.5 w-3.5" />
          </a>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex h-8 px-2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--control-bg)] text-[var(--fg)] hover:border-[var(--gold)] text-[10px] font-black uppercase transition-all active:scale-95"
            title="สลับภาษา (TH/ZH/EN)"
            aria-label="Language Switcher"
          >
            <Globe className="h-3 w-3 mr-0.5 text-[var(--gold)]" />
            <span>{language}</span>
          </button>


        </div>

      </div>
    </nav>
  );
}

export default NavBottom;
