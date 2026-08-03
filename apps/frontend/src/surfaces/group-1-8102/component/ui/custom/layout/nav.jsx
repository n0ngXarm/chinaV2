import React, { useState } from "react";
import {
  Sun,
  Moon,
  Globe,
  Home,
  BookOpen,
  Swords,
  Menu,
  X,
  Search,
  Grid,
} from "../../icon/index.jsx";
import { useTheme } from "../../../../../../shared/hooks/useTheme.js";
import { surfaceHref } from "../../../../../../shared/lib/surface-url.js";

export function Nav({
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  searchQuery,
  setSearchQuery,
  onToggleSidebar,
}) {
  const { theme, toggleTheme } = useTheme();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const navItems = [
    {
      id: "overview",
      label: { th: "หน้าแรก", zh: "概览", en: "Overview" },
      renderIcon: () => <Home className="h-3.5 w-3.5" />,
    },
    {
      id: "hsk1",
      label: { th: "HSK 1", zh: "HSK 1", en: "HSK 1" },
    },
    {
      id: "hsk2",
      label: { th: "HSK 2", zh: "HSK 2", en: "HSK 2" },
    },
    {
      id: "hsk3",
      label: { th: "HSK 3", zh: "HSK 3", en: "HSK 3" },
    },
  ];

  const toggleLanguage = () => {
    if (language === "th") setLanguage("zh");
    else if (language === "zh") setLanguage("en");
    else setLanguage("th");
  };

  const centralHref = surfaceHref("central", "/", { sourceGroupId: 1, theme });

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-2xl transition-all duration-300">
      {/* Main Top Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2 sm:px-6 lg:px-8 gap-2">
        
        {/* Left: Sidebar Toggle & Brand Seal */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--control-bg)] text-[var(--fg)] hover:border-[var(--gold)] hover:bg-[var(--card)] active:scale-95 transition-all shadow-sm"
            aria-label="ย่อ/ขยายแถบข้าง (Sidebar Toggle)"
            title="ย่อ/ขยายแถบข้าง (Sidebar)"
          >
            <Menu className="h-5 w-5" />
          </button>

          <a href={centralHref} className="group flex items-center gap-2">
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-amber-600 font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <span className="text-xs sm:text-sm font-black">你</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-xs sm:text-sm font-black tracking-tight text-[var(--fg)]">
                  华韵
                </span>
                <span className="text-[10px] font-semibold text-[var(--muted)]">
                  G1
                </span>
              </div>
              <span className="text-[9px] text-[var(--muted)] tracking-wider uppercase hidden md:block">
                Greetings
              </span>
            </div>
          </a>
        </div>



        {/* Right: Controls & Search */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          
          {/* Desktop Search Input */}
          <div className="relative hidden md:block w-32 lg:w-44">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหา..."
              className="w-full rounded-full border border-[var(--border)] bg-[var(--control-bg)] pl-8 pr-7 py-1 text-xs text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--gold)] focus:bg-[var(--card)] focus:outline-none transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--fg)]"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          {/* Mobile Search Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className={`flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] transition-all ${
              mobileSearchOpen || searchQuery
                ? "bg-[var(--gold)] text-black border-[var(--gold)]"
                : "bg-[var(--control-bg)] text-[var(--fg)] hover:bg-[var(--card)]"
            }`}
            aria-label="Toggle search input"
            title="ค้นหาบทเรียน"
          >
            <Search className="h-3.5 w-3.5" />
          </button>

          {/* Central Portal Return Button */}
          <a
            href={centralHref}
            className="flex h-8 px-2 sm:px-2.5 items-center justify-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/20 text-xs font-bold transition-all shadow-sm active:scale-95"
            title="กลับสู่หน้าศูนย์กลาง (Central Hub)"
          >
            <Grid className="h-3.5 w-3.5" />
            <span className="text-[10px] font-black hidden sm:inline">Central</span>
          </a>

          {/* Language Switcher Button */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex h-8 px-2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--control-bg)] text-[var(--fg)] hover:border-[var(--gold)] hover:bg-[var(--card)] transition-all active:scale-95"
            title="สลับภาษา (TH/ZH/EN)"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--muted)] mr-0.5" />
            <span className="uppercase text-[10px] font-black">{language}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--control-bg)] text-[var(--fg)] hover:border-[var(--gold)] hover:bg-[var(--card)] transition-all active:scale-95"
            aria-label="Toggle Theme"
            title="เปลี่ยนธีม Light / Dark"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-amber-500" />
            )}
          </button>
        </div>

      </div>



      {/* Expandable Mobile Search Input */}
      {mobileSearchOpen && (
        <div className="block md:hidden border-t border-[var(--border)] bg-[var(--card)] px-4 py-2">
          <div className="relative flex items-center">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted)]" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="พิมพ์คำค้นหาบทเรียน / ไวยากรณ์..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--control-bg)] pl-9 pr-8 py-2 text-xs text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--gold)] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] p-1 hover:text-[var(--fg)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMobileSearchOpen(false)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] p-1 hover:text-[var(--fg)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
