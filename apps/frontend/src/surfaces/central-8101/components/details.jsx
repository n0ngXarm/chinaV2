import { useEffect, useMemo, useRef, useState } from "react";

import {
  UNITS,
  UNIT_COUNT,
  THAI_MEANINGS,
  CREDIT_GROUPS,
  TEXT,
  getAllVocab,
  getFinalUnit,
  getUnitCopy,
} from "../../../shared/data/constants.js";
import { REPORT_CONFIG } from "../../../shared/lib/config.js";
import { COPY as SHARED_COPY } from "../../../shared/lib/copy.js";
import Icon from "../../../shared/components/ui/Icon.jsx";
import * as iconPaths from "../../../shared/components/ui/iconPaths.js";
import { speakChinese } from "../central.utils.js";
import { QuizSection, VocabCard } from "./learning.jsx";

export function ReviewDetail({ onBack, language }) {
  const text = TEXT[language];
  const [mode, setMode] = useState("review");
  const finalUnit = useMemo(() => getFinalUnit(language), [language]);

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.3em] text-vermillion">{text.reviewSubtitle}</p>
            <h1 className="font-serif text-4xl font-black">{text.reviewTitle}</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.reviewDesc}</p>
          </div>
          <div className="flex w-fit gap-2 rounded-xl bg-white/[0.04] p-1">
            <button
              onClick={() => setMode("review")}
              className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${mode === "review" ? "shadow-lg" : ""}`}
              style={{ background: mode === "review" ? "var(--accent)" : "transparent", color: mode === "review" ? "var(--fg)" : "var(--muted)" }}
            >
              <Icon paths={iconPaths.layerGroupIcon} className="mr-2" />
              {text.openReview}
            </button>
            <button
              onClick={() => setMode("quiz")}
              className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${mode === "quiz" ? "shadow-lg" : ""}`}
              style={{ background: mode === "quiz" ? "var(--gold)" : "transparent", color: mode === "quiz" ? "#080810" : "var(--muted)" }}
            >
              <Icon paths={iconPaths.trophyIcon} className="mr-2" />
              {text.finalStart}
            </button>
          </div>
        </div>

        {mode === "review" ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {getAllVocab().map((item) => (
              <VocabCard key={`review-${item.char}-${item.pinyin}`} item={item} language={language} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-lg">
            <QuizSection unit={finalUnit} onComplete={() => setMode("review")} language={language} />
          </div>
        )}
      </div>
    </div>
  );
}

export function FinalDetail({ onBack, onToast, language }) {
  const text = TEXT[language];
  const finalUnit = useMemo(() => getFinalUnit(language), [language]);

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-5xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-bold tracking-[0.3em] text-gold">{text.finalSubtitle}</p>
          <h1 className="font-serif text-4xl font-black">{text.finalTitle}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.finalDesc}</p>
        </div>
        <div className="mx-auto max-w-lg">
          <QuizSection
            unit={finalUnit}
            onComplete={(finalScore) => {
              const total = Math.min(6, finalUnit.vocab.length);
              onToast(text.unitComplete(text.finalTitle, Math.round((finalScore / total) * 100)));
            }}
            language={language}
          />
        </div>
      </div>
    </div>
  );
}

export function PracticeDetail({ onBack, onReview, onFinal, onGames, language }) {
  const text = TEXT[language];
  const cards = [
    {
      title: language === "th" ? "🎮 ชุดเกม Arcade (Lesson 15 & 17)" : "🎮 Arcade Mini-Games (L15 & L17)",
      desc: language === "th"
        ? "6 มินิเกมจับคู่ เรียงประโยค เติมคำ สปีดตอบไว จำลำดับคำ และทายคำจากคำใบ้!"
        : "6 Mini-games: Memory Match, Sentence Builder, Fill in Blank, Speed Attack, Memory Sequence, Who Am I",
      icon: iconPaths.cardsIcon,
      action: language === "th" ? "เข้าเล่นเกม" : "Play Games",
      onClick: onGames,
      disabled: false,
    },
    {
      title: text.flashcards,
      desc: language === "th"
        ? "พลิกบัตรคำศัพท์ 300+ คำ HSK 1-3 ฟังเสียงอ่านมาตรฐาน พร้อมคำแปลไทย จีน อังกฤษ"
        : "HSK 1-3 词汇 300+，翻转卡片学习，含标准发音及多语言翻译",
      icon: iconPaths.cloneIcon,
      action: text.openReview,
      onClick: onReview,
      disabled: false,
    },
    {
      title: text.finalTitle,
      desc: language === "th"
        ? "ข้อสอบรวมทุกกลุ่ม สุ่มคำถามจาก HSK 1-3 ต้องได้ 80% ถึงผ่าน เช็กคะแนนทันที"
        : "综合测试涵盖 HSK 1-3 全部内容，80% 及格线，即时评分",
      icon: iconPaths.trophyIcon,
      action: text.finalStart,
      onClick: onFinal,
      disabled: false,
    },
    {
      title: text.listeningPractice,
      desc: language === "th"
        ? "ฟังบทสนทนาจริง พัฒนาทักษะการฟังในสถานการณ์จริง เร็วๆ นี้"
        : "听中文对话，提升真实场景听力技能 -- 即将推出",
      icon: iconPaths.headphonesIcon,
      action: language === "th" ? "เร็วๆ นี้" : "即将推出",
      disabled: true,
    },
    {
      title: text.speakingPractice,
      desc: language === "th"
        ? "ฝึกออกเสียง วิเคราะห์การออกเสียง พัฒนาโทนเสียง เร็วๆ นี้"
        : "练习中文发音，分析发音准确率 -- 即将推出",
      icon: iconPaths.microphoneLinesIcon,
      action: language === "th" ? "เร็วๆ นี้" : "即将推出",
      disabled: true,
    },
  ];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><Icon paths={iconPaths.dumbbellIcon} />{text.practiceNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.practiceTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.practiceDesc}</p>
        </div>
        <div className="practice-grid">
          {cards.map((card) => (
            <button
              key={card.title}
              className="practice-card"
              onClick={card.onClick}
              disabled={card.disabled}
              aria-disabled={card.disabled || undefined}
            >
              <Icon paths={card.icon} />
              <strong>{card.title}</strong>
              <span>{card.desc}</span>
              <small>{card.action} <Icon paths={iconPaths.arrowRightIcon} /></small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DictionaryDetail({ onBack, language }) {
  const text = TEXT[language];
  const searchRef = useRef(null);
  const [query, setQuery] = useState("");
  const [spokenChar, setSpokenChar] = useState(null);
  const vocab = getAllVocab();
  const rows = vocab.filter((item) => {
    const haystack = `${item.char} ${item.pinyin} ${item.en} ${THAI_MEANINGS[item.char] ?? ""}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  const speak = (char) => {
    setSpokenChar(char);
    speakChinese(char);
    setTimeout(() => setSpokenChar(null), 600);
  };

  const clearSearch = () => {
    setQuery("");
    searchRef.current?.focus();
  };

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><Icon paths={iconPaths.bookIcon} />{text.dictionaryNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.dictionaryTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.dictionaryDesc}</p>
        </div>
        <div className="dictionary-search">
          <Icon paths={iconPaths.magnifyingGlassIcon} />
          <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.searchPlaceholder} />
          {query && (
            <button type="button" onClick={clearSearch} className="text-muted hover:text-[var(--fg)] transition-colors cursor-pointer text-sm" aria-label={language === "th" ? "ล้างคำค้นหา" : "Clear search"}>
              <Icon paths={iconPaths.xmarkIcon} />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 mb-4 text-xs text-muted">
          <Icon paths={iconPaths.eggIcon} />
          <span>
            {query
              ? (language === "th" ? `พบ ${rows.length} คำ` : `找到 ${rows.length} 个词`)
              : (language === "th" ? `รวม ${rows.length} คำ` : `共 ${rows.length} 个词`)}
          </span>
        </div>
        {rows.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
            <Icon paths={iconPaths.faceFrownIcon} className="mx-auto mb-3 block text-3xl text-muted/40" />
            <p className="text-sm text-muted">
              {language === "th" ? "ไม่พบคำที่ค้นหา ลองเปลี่ยนคำค้นดูใหม่" : "未找到匹配的词语，请换个关键词试试"}
            </p>
          </div>
        ) : (
          <div className="dictionary-grid">
            {rows.map((item) => {
              const isPlaying = spokenChar === item.char;
              return (
                <button
                  key={`${item.char}-${item.pinyin}`}
                  className="dictionary-row"
                  onClick={() => speak(item.char)}
                  aria-label={`${item.char} - ${item.pinyin} - ${item.en}`}
                >
                  <span className="font-serif text-3xl font-black">{item.char}</span>
                  <span>{item.pinyin}</span>
                  <span>{item.en}</span>
                  <span>{THAI_MEANINGS[item.char]}</span>
                  <Icon paths={iconPaths.volumeIcon} className={isPlaying ? "animate-pulse" : ""} />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function AuthModal({ mode, language, onClose, onSubmit }) {
  const text = TEXT[language];
  const [localMode, setLocalMode] = useState(mode);
  const [name, setName] = useState("");

  useEffect(() => {
    setLocalMode(mode);
  }, [mode]);

  useEffect(() => {
    if (!mode) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mode, onClose]);

  if (!mode) return null;

  const isSignup = localMode === "signup";

  const handleSubmit = (event) => {
    event.preventDefault();
    const finalName = isSignup ? (name.trim() || text.guestName) : (event.currentTarget.email.value.split('@')[0] || text.guestName);
    onSubmit({
      name: finalName,
      email: event.currentTarget.email.value,
      joinedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="auth-overlay animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="auth-modal-card animate-scale-up">
        {/* Left Side: Calligraphy & Graphic branding (Hidden on small mobile) */}
        <div className="auth-graphic-side">
          <div className="auth-graphic-pattern" />
          <div className="auth-graphic-content">
            <div className="auth-graphic-watermark">华</div>
            <div className="auth-graphic-texts">
              <span className="auth-graphic-kicker">HUAYUN CHINESE</span>
              <h3 className="auth-graphic-title">{text.learnStartQuote}</h3>
              <p className="auth-graphic-desc">{text.tagline}</p>
            </div>
            <div className="auth-graphic-footer">
              <Icon paths={iconPaths.gemIcon} className="mr-2 animate-float text-gold" />
              <span>5 Learning Groups · HSK 1-3 Vocabulary</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <form className="auth-form-side" onSubmit={handleSubmit}>
          <button type="button" className="auth-close-btn" onClick={onClose} aria-label="Close" autoFocus>
            <Icon paths={iconPaths.xmarkIcon} />
          </button>
          
          <div className="auth-form-header">
            <div className="auth-logo-badge">
              <Icon paths={isSignup ? iconPaths.userPlusIcon : iconPaths.userIcon} />
            </div>
            <h2 id="auth-modal-title">{isSignup ? text.signupTitle : text.loginTitle}</h2>
            <p className="auth-form-subtitle">{text.authDesc}</p>
          </div>

          {/* Sliding Tab Bar */}
          <div className="auth-tab-bar">
            <div className={`auth-tab-slider ${isSignup ? "translate-x-full" : "translate-x-0"}`} />
            <button
              type="button"
              onClick={() => setLocalMode("login")}
              className={`auth-tab-btn ${!isSignup ? "active" : ""}`}
            >
              {text.switchLogin}
            </button>
            <button
              type="button"
              onClick={() => setLocalMode("signup")}
              className={`auth-tab-btn ${isSignup ? "active" : ""}`}
            >
              {text.switchSignup}
            </button>
          </div>

          <div className="auth-fields-container">
            {isSignup && (
              <div className="auth-input-group">
                <label className="auth-input-label" htmlFor="learner-name">{text.nameLabel}</label>
                <div className="auth-input-wrapper">
                  <Icon paths={iconPaths.userIcon} className="auth-input-icon" />
                  <input
                    id="learner-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={text.namePlaceholder}
                    required
                  />
                </div>
              </div>
            )}

            <div className="auth-input-group">
              <label className="auth-input-label" htmlFor="learner-email">{text.emailLabel}</label>
              <div className="auth-input-wrapper">
                <Icon paths={iconPaths.envelopeIcon} className="auth-input-icon" />
                <input
                  id="learner-email"
                  name="email"
                  type="email"
                  defaultValue="learner@huayun.local"
                  placeholder={text.emailPlaceholder}
                  required
                />
              </div>
            </div>

          </div>

          <button className="auth-submit-btn" type="submit">
            <span>{isSignup ? text.switchSignup : text.switchLogin}</span>
            <Icon paths={iconPaths.arrowRightIcon} />
          </button>

          <div className="auth-footer-prompt">
            {isSignup ? (
              <>
                <span>{text.haveAccountText} </span>
                <button type="button" onClick={() => setLocalMode("login")}>
                  {text.switchLogin}
                </button>
              </>
            ) : (
              <>
                <span>{text.noAccountText} </span>
                <button type="button" onClick={() => setLocalMode("signup")}>
                  {text.switchSignup}
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export function DashboardDetail({ progress, learner, stats, onBack, onRanking, onProfile, language }) {
  const text = TEXT[language];
  const completedUnits = UNITS.filter((unit) => Number(progress[unit.id]) >= 1);

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="profile-hero">
          <div>
            <p className="board-kicker">{text.dashboard}</p>
            <h1>{text.dashboardTitle}</h1>
            <p>{text.dashboardDesc}</p>
          </div>
          <button className="profile-avatar-large" onClick={onProfile}>{(learner?.name ?? text.guestName).slice(0, 1).toUpperCase()}</button>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card wide">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span>{text.level} {stats.level}</span>
                <strong>{stats.exp} {text.exp}</strong>
              </div>
              <Icon paths={iconPaths.boltIcon} className="text-3xl text-gold" />
            </div>
            <div className="dashboard-exp"><span style={{ width: `${stats.expPercent}%` }} /></div>
          </div>
          <div className="dashboard-card">
            <Icon paths={iconPaths.fireIcon} className="dashboard-icon" />
            <span>{text.streak}</span>
            <strong>{stats.streak} {text.days}</strong>
          </div>
          <button className="dashboard-card text-left" onClick={onRanking}>
            <Icon paths={iconPaths.rankingStarIcon} className="dashboard-icon" />
            <span>{text.rank}</span>
            <strong>#{stats.rank}</strong>
          </button>
          <div className="dashboard-card">
            <Icon paths={iconPaths.circleCheckIcon} className="dashboard-icon" />
            <span>{text.completedUnits}</span>
            <strong>{stats.completed}/{UNIT_COUNT}</strong>
          </div>
          <div className="dashboard-card wide">
            <Icon paths={iconPaths.bullseyeIcon} className="dashboard-icon" />
            <span>{text.nextGoal}</span>
            <strong>{text.nextGoalText}</strong>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {UNITS.map((unit) => {
            const copy = getUnitCopy(unit, language);
            const done = completedUnits.some((completed) => completed.id === unit.id);
            return (
              <div key={unit.id} className="lesson-progress-row">
                <span style={{ background: `${unit.color}24`, color: unit.color }}>{unit.id}</span>
                <div>
                  <strong>{copy.title}</strong>
                  <small>{copy.subtitle}</small>
                </div>
                <Icon
                  paths={done ? iconPaths.checkIcon : iconPaths.lockIcon}
                  className={done ? "text-green-400" : "text-muted"}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function RankingDetail({ learner, stats, onBack, language }) {
  const text = TEXT[language];
  const rows = learner
    ? [...MOCK_RANKINGS, { name: learner.name, level: stats.level, exp: stats.exp, streak: stats.streak }].sort((a, b) => b.exp - a.exp)
    : MOCK_RANKINGS;

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-5xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><Icon paths={iconPaths.rankingStarIcon} />{text.ranking}</p>
          <h1 className="font-serif text-4xl font-black">{text.rankingTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.rankingDesc}</p>
        </div>
        <div className="ranking-table">
          {rows.map((row, index) => (
            <div key={`${row.name}-${index}`} className={row.name === learner?.name ? "active" : ""}>
              <span>#{index + 1}</span>
              <strong>{row.name}</strong>
              <div className="ranking-row-details">
                <small>{text.level} {row.level}</small>
                <small>{row.exp} {text.exp}</small>
                <small>{row.streak} {text.days}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProfileDetail({ learner, stats, onBack, onDashboard, onLogout, language }) {
  const text = TEXT[language];
  const name = learner?.name ?? text.guestName;

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-4xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="profile-card">
          <div className="profile-avatar-large">{name.slice(0, 1).toUpperCase()}</div>
          <div>
            <p className="board-kicker">{text.profile}</p>
            <h1>{name}</h1>
            <p>{text.profileDesc}</p>
          </div>
          <div className="profile-actions">
            <button onClick={onDashboard}>{text.dashboard}</button>
            <button onClick={onLogout}>{text.logout}</button>
          </div>
        </div>
        <div className="dashboard-grid mt-6">
          <div className="dashboard-card">
            <Icon paths={iconPaths.starIcon} className="dashboard-icon" />
            <span>{text.level}</span>
            <strong>{stats.level}</strong>
          </div>
          <div className="dashboard-card">
            <Icon paths={iconPaths.boltIcon} className="dashboard-icon" />
            <span>{text.exp}</span>
            <strong>{stats.exp}</strong>
          </div>
          <div className="dashboard-card">
            <Icon paths={iconPaths.fireIcon} className="dashboard-icon" />
            <span>{text.streak}</span>
            <strong>{stats.streak} {text.days}</strong>
          </div>
          <div className="dashboard-card">
            <Icon paths={iconPaths.rankingStarIcon} className="dashboard-icon" />
            <span>{text.rank}</span>
            <strong>#{stats.rank}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutDetail({ onBack, language }) {
  const text = TEXT[language];

  const featureIcons = [
    iconPaths.bookOpenReaderIcon,
    iconPaths.cardsBlankIcon,
    iconPaths.arrowTrendUpIcon,
    iconPaths.volumeHighIcon,
    iconPaths.circleHalfStrokeIcon,
    iconPaths.languageIcon,
  ];

  return (
    <div className="min-h-screen px-6 pb-28 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>

        <header className="mb-12">
          <p className="board-kicker"><Icon paths={iconPaths.circleInfoIcon} />{text.aboutNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.aboutTitle}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{text.aboutDesc}</p>
        </header>

        <section className="mb-10 rounded-lg border border-gold/20 bg-gold/[0.06] p-6">
          <h2 className="mb-3 text-lg font-bold text-gold">{text.aboutProjectTitle}</h2>
          <p className="max-w-4xl text-sm leading-relaxed text-muted">{text.aboutProjectDesc}</p>
        </section>

        <section className="mb-10">
          <p className="board-kicker mb-2"><Icon paths={iconPaths.starIcon} />{text.aboutFeatureTitle}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {text.aboutFeatures.map((feature, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Icon paths={featureIcons[i] ?? iconPaths.checkIcon} className="text-xs" />
                </span>
                <span className="text-sm leading-relaxed text-muted">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <p className="board-kicker mb-2"><Icon paths={iconPaths.bookOpenIcon} />{text.aboutBookTitle}</p>
          <p className="mb-5 max-w-4xl text-sm leading-relaxed text-muted">{text.aboutBookDesc}</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-vermillion/20 bg-vermillion/[0.06] p-5">
              <span className="mb-2 inline-block rounded bg-vermillion/15 px-2 py-0.5 text-xs font-bold text-vermillion">HSK 1</span>
              <h3 className="mb-1 text-sm font-bold">{text.aboutBookLevel1}</h3>
              <p className="text-xs leading-relaxed text-muted">{text.aboutBookLevel1Desc}</p>
            </div>
            <div className="rounded-lg border border-gold/20 bg-gold/[0.06] p-5">
              <span className="mb-2 inline-block rounded bg-gold/15 px-2 py-0.5 text-xs font-bold text-gold">HSK 2</span>
              <h3 className="mb-1 text-sm font-bold">{text.aboutBookLevel2}</h3>
              <p className="text-xs leading-relaxed text-muted">{text.aboutBookLevel2Desc}</p>
            </div>
            <div className="rounded-lg border border-teal/20 bg-teal/[0.06] p-5">
              <span className="mb-2 inline-block rounded bg-teal/15 px-2 py-0.5 text-xs font-bold text-teal">HSK 3</span>
              <h3 className="mb-1 text-sm font-bold">{text.aboutBookLevel3}</h3>
              <p className="text-xs leading-relaxed text-muted">{text.aboutBookLevel3Desc}</p>
            </div>
          </div>
        </section>

        <section className="mb-10 rounded-lg border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
            <Icon paths={iconPaths.sitemapIcon} className="text-gold" />
            {text.aboutGroupsTitle}
          </h2>
          <p className="max-w-4xl text-sm leading-relaxed text-muted">{text.aboutGroupsDesc}</p>
        </section>

        <section className="mb-10">
          <p className="board-kicker mb-2"><Icon paths={iconPaths.usersIcon} />{text.aboutTeamTitle}</p>
          <div className="grid gap-4 md:grid-cols-2">
            {CREDIT_GROUPS.map((creditGroup, index) => {
              const unit = UNITS[index];
              const copy = unit ? getUnitCopy(unit, language) : null;

              return (
                <article key={creditGroup.group} className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{creditGroup.unit}</p>
                      <h3 className="mt-1 text-lg font-bold">{copy?.title ?? creditGroup.topic}</h3>
                    </div>
                    <span className="shrink-0 rounded-full border border-gold/30 px-3 py-1 text-xs font-bold text-gold">{creditGroup.group}</span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-muted">{creditGroup.responsibility}</p>
                  <ol className="space-y-2 text-sm text-muted">
                    {creditGroup.members.map((member, memberIndex) => (
                      <li key={member} className="flex gap-2 leading-relaxed">
                        <span className="text-gold">{memberIndex + 1}.</span>
                        <span>{member}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              );
            })}
          </div>
        </section>

        <section className="rounded-lg border border-gold/20 bg-gold/[0.06] p-6">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gold">
            <Icon paths={iconPaths.lockOpenIcon} />
            {text.aboutLicenseTitle}
          </h2>
          <p className="max-w-4xl text-sm leading-relaxed text-muted">{text.aboutLicenseDesc}</p>
        </section>
      </div>
    </div>
  );
}

export function ReportDetail({ onBack, language }) {
  const text = TEXT[language];
  const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
  const fText = SHARED_COPY[language]?.report ?? SHARED_COPY.en.report;
  const [category, setCategory] = useState("bug");
  const [severity, setSeverity] = useState("medium");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [fieldErrors, setFieldErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");
  const formRef = useRef(null);
  const categoryRef = useRef(null);
  const severityRef = useRef(null);
  const descriptionRef = useRef(null);
  const stepsRef = useRef(null);

  const focusFirstInvalidField = (errors) => {
    const firstInvalidRef = [
      ["category", categoryRef],
      ["severity", severityRef],
      ["description", descriptionRef],
      ["steps", stepsRef],
    ].find(([field]) => errors[field])?.[1];

    requestAnimationFrame(() => firstInvalidRef?.current?.focus());
  };

  const validateForm = () => {
    const errors = {};
    const normalizedDescription = description.trim();
    const normalizedSteps = steps.trim();

    if (!REPORT_CONFIG.categories.includes(category)) {
      errors.category = fText.invalidPayload;
    }
    if (!REPORT_CONFIG.severities.includes(severity)) {
      errors.severity = fText.invalidPayload;
    }
    if (normalizedDescription.length < REPORT_CONFIG.descriptionMinChars) {
      errors.description = fText.descriptionTooShort;
    } else if (normalizedDescription.length > REPORT_CONFIG.descriptionMaxChars) {
      errors.description = fText.descriptionTooLong;
    }
    if (normalizedSteps.length > REPORT_CONFIG.stepsMaxChars) {
      errors.steps = fText.stepsTooLong;
    }

    const payload = JSON.stringify({
      category,
      severity,
      description: normalizedDescription,
      steps: normalizedSteps,
    });
    if (new TextEncoder().encode(payload).byteLength > REPORT_CONFIG.maxPayloadBytes) {
      errors.description = fText.payloadTooLarge;
    }

    return {
      errors,
      payload,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateForm();
    if (Object.keys(validation.errors).length > 0) {
      setFieldErrors(validation.errors);
      setStatus("idle");
      setStatusMessage("");
      focusFirstInvalidField(validation.errors);
      return;
    }

    setFieldErrors({});
    setStatusMessage("");
    setStatus("submitting");

    try {
      const response = await fetch(`${API_BASE}/api/reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: validation.payload,
      });

      if (!response.ok) {
        if (response.status === 400) setStatusMessage(fText.invalidPayload);
        else if (response.status === 413) setStatusMessage(fText.payloadTooLarge);
        else if (response.status === 429) setStatusMessage(fText.rateLimited);
        else setStatusMessage(fText.serverError);
        setStatus("error");
        return;
      }

      setStatus("success");
      setDescription("");
      setSteps("");
    } catch {
      setStatusMessage(fText.networkError);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <button onClick={onBack} className="report-action group flex cursor-pointer items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-vermillion">
            <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
          </button>
        </div>

        <header className="report-heading mb-8">
          <p className="board-kicker">
            <Icon paths={iconPaths.shieldHalvedIcon} />
            {fText.kicker}
          </p>
          <h1 className="font-serif text-4xl font-black text-[var(--fg)]">{fText.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] max-w-2xl">{fText.subtitle}</p>
        </header>

        {status === "success" ? (
          <section className="report-status report-status-success" role="status" aria-live="polite">
            <Icon paths={iconPaths.circleCheckIcon} />
            <div>
              <h2>{fText.successTitle}</h2>
              <p>{fText.successBody}</p>
              <button
                type="button"
                className="report-action report-primary-action"
                onClick={() => {
                  setStatus("idle");
                  setStatusMessage("");
                  requestAnimationFrame(() => categoryRef.current?.focus());
                }}
              >
                {fText.submitAnother}
              </button>
            </div>
          </section>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="report-form"
            aria-busy={status === "submitting"}
            noValidate
          >
            <aside className="report-privacy-note">
              <Icon paths={iconPaths.userShieldIcon} />
              <div>
                <h2>{fText.privacyTitle}</h2>
                <p>{fText.privacyBody}</p>
              </div>
            </aside>

            {status === "error" && (
              <div className="report-status report-status-error" role="alert" aria-live="assertive">
                <Icon paths={iconPaths.circleExclamationIcon} />
                <div>
                  <h2>{fText.errorTitle}</h2>
                  <p>{statusMessage}</p>
                  <button
                    type="button"
                    className="report-action report-secondary-action"
                    onClick={() => formRef.current?.requestSubmit()}
                  >
                    {fText.retry}
                  </button>
                </div>
              </div>
            )}

              <div className="report-field-grid">
                <div className="report-field">
                  <label htmlFor="report-category">
                    {fText.categoryLabel}
                  </label>
                  <select
                    ref={categoryRef}
                    id="report-category"
                    value={category}
                    onChange={(event) => {
                      setCategory(event.target.value);
                      setFieldErrors((current) => ({ ...current, category: undefined }));
                    }}
                    aria-invalid={Boolean(fieldErrors.category)}
                    aria-describedby={fieldErrors.category ? "report-category-error" : undefined}
                    disabled={status === "submitting"}
                  >
                    <option value="bug">{fText.categoryBug}</option>
                    <option value="content">{fText.categoryContent}</option>
                    <option value="design">{fText.categoryDesign}</option>
                    <option value="suggestion">{fText.categorySuggestion}</option>
                  </select>
                  {fieldErrors.category && <p id="report-category-error" className="report-field-error">{fieldErrors.category}</p>}
                </div>

                <div className="report-field">
                  <label htmlFor="report-severity">
                    {fText.severityLabel}
                  </label>
                  <select
                    ref={severityRef}
                    id="report-severity"
                    value={severity}
                    onChange={(event) => {
                      setSeverity(event.target.value);
                      setFieldErrors((current) => ({ ...current, severity: undefined }));
                    }}
                    aria-invalid={Boolean(fieldErrors.severity)}
                    aria-describedby={fieldErrors.severity ? "report-severity-error" : undefined}
                    disabled={status === "submitting"}
                  >
                    <option value="low">{fText.severityLow}</option>
                    <option value="medium">{fText.severityMedium}</option>
                    <option value="high">{fText.severityHigh}</option>
                  </select>
                  {fieldErrors.severity && <p id="report-severity-error" className="report-field-error">{fieldErrors.severity}</p>}
                </div>
              </div>

              <div className="report-field">
                <label htmlFor="report-desc">
                  {fText.descriptionLabel}
                </label>
                <textarea
                  ref={descriptionRef}
                  id="report-desc"
                  rows="6"
                  value={description}
                  onChange={(event) => {
                    setDescription(event.target.value);
                    setFieldErrors((current) => ({ ...current, description: undefined }));
                  }}
                  placeholder={fText.descriptionPlaceholder}
                  minLength={REPORT_CONFIG.descriptionMinChars}
                  maxLength={REPORT_CONFIG.descriptionMaxChars}
                  aria-invalid={Boolean(fieldErrors.description)}
                  aria-describedby={`report-desc-hint report-desc-count${fieldErrors.description ? " report-desc-error" : ""}`}
                  disabled={status === "submitting"}
                ></textarea>
                <div className="report-field-meta">
                  <span id="report-desc-hint">{fText.descriptionHint}</span>
                  <span id="report-desc-count">{description.length}/{REPORT_CONFIG.descriptionMaxChars} {fText.characterCount}</span>
                </div>
                {fieldErrors.description && <p id="report-desc-error" className="report-field-error">{fieldErrors.description}</p>}
              </div>

              <div className="report-field">
                <label htmlFor="report-steps">
                  {fText.stepsLabel}
                </label>
                <textarea
                  ref={stepsRef}
                  id="report-steps"
                  rows="5"
                  value={steps}
                  onChange={(event) => {
                    setSteps(event.target.value);
                    setFieldErrors((current) => ({ ...current, steps: undefined }));
                  }}
                  placeholder={fText.stepsPlaceholder}
                  maxLength={REPORT_CONFIG.stepsMaxChars}
                  aria-invalid={Boolean(fieldErrors.steps)}
                  aria-describedby={`report-steps-hint report-steps-count${fieldErrors.steps ? " report-steps-error" : ""}`}
                  disabled={status === "submitting"}
                ></textarea>
                <div className="report-field-meta">
                  <span id="report-steps-hint">{fText.stepsHint}</span>
                  <span id="report-steps-count">{steps.length}/{REPORT_CONFIG.stepsMaxChars} {fText.characterCount}</span>
                </div>
                {fieldErrors.steps && <p id="report-steps-error" className="report-field-error">{fieldErrors.steps}</p>}
              </div>

              <div className="report-actions">
                <button
                  type="button"
                  onClick={onBack}
                  disabled={status === "submitting"}
                  className="report-action report-secondary-action"
                >
                  {fText.cancel}
                </button>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="report-action report-primary-action"
                >
                  {status === "submitting" ? (
                    <>
                      <Icon paths={iconPaths.circleNotchIcon} className="animate-spin" />
                      {fText.submitting}
                    </>
                  ) : (
                    <>
                      <Icon paths={iconPaths.paperPlaneIcon} />
                      {fText.submit}
                    </>
                  )}
                </button>
              </div>
            </form>
        )}
      </div>
    </div>
  );
}

export function AchievementsDetail({ progress, stats, onBack, language }) {
  const text = TEXT[language];
  const badges = [
    { icon: iconPaths.seedlingIcon, title: "Starter", desc: text.completedUnits, done: stats.completed >= 1 },
    { icon: iconPaths.fireIcon, title: "Streak", desc: `${stats.streak} ${text.days}`, done: stats.streak >= 5 },
    { icon: iconPaths.starIcon, title: "Level Up", desc: `${text.level} ${stats.level}`, done: stats.level >= 2 },
    { icon: iconPaths.trophyIcon, title: "Final", desc: text.finalTitle, done: false },
    { icon: iconPaths.bookIcon, title: "Dictionary", desc: text.dictionaryTitle, done: true },
    { icon: iconPaths.medalIcon, title: "Mastery", desc: `${UNIT_COUNT}/${UNIT_COUNT}`, done: Object.values(progress).filter((value) => Number(value) >= 1).length >= UNIT_COUNT },
  ];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><Icon paths={iconPaths.medalIcon} />{text.achievements}</p>
          <h1 className="font-serif text-4xl font-black">{text.achievementsTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.achievementsDesc}</p>
        </div>
        <div className="achievement-grid">
          {badges.map((badge) => (
            <div key={badge.title} className={`achievement-card ${badge.done ? "done" : ""}`}>
              <Icon paths={badge.icon} />
              <strong>{badge.title}</strong>
              <span>{badge.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SettingsDetail({ onBack, onToggleTheme, onToggleLanguage, theme, language }) {
  const text = TEXT[language];
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem("huayun_sound") !== "off";
  });

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      localStorage.setItem("huayun_sound", next ? "on" : "off");
      return next;
    });
  };

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-4xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <Icon paths={iconPaths.arrowLeftIcon} className="transition-transform group-hover:-translate-x-1" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><Icon paths={iconPaths.gearIcon} />{text.settings}</p>
          <h1 className="font-serif text-4xl font-black">{text.settingsTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.settingsDesc}</p>
        </div>

        <div className="settings-list">
          <button onClick={onToggleLanguage}>
            <Icon paths={iconPaths.languageIcon} />
            <span className="flex-1">
              <span className="block text-sm font-semibold">
                {language === "th" ? "ภาษา" : language === "zh" ? "语言" : "Language"}
              </span>
              <span className="block text-xs font-normal text-muted mt-0.5">
                {language === "th" ? "ไทย / 中文 / English" : language === "zh" ? "ไทย / 中文 / English" : "ไทย / 中文 / English"}
              </span>
            </span>
          </button>

          <button onClick={onToggleTheme}>
            <Icon paths={iconPaths.circleHalfStrokeIcon} />
            <span className="flex-1">
              <span className="block text-sm font-semibold">
                {language === "th" ? "ธีม" : language === "zh" ? "主题" : "Theme"}
              </span>
              <span className="block text-xs font-normal text-muted mt-0.5">
                {language === "th"
                  ? (theme === "dark" ? "โหมดมืด" : "โหมดสว่าง")
                  : (theme === "dark" ? "深色模式" : "浅色模式")}
              </span>
            </span>
          </button>

          <button onClick={toggleSound} className={soundEnabled ? "" : "opacity-60"}>
            <Icon paths={soundEnabled ? iconPaths.volumeUpIcon : iconPaths.volumeXmarkIcon} />
            <span className="flex-1">
              <span className="block text-sm font-semibold">
                {language === "th" ? "เสียงอ่าน" : language === "zh" ? "语音朗读" : "Text-to-Speech"}
              </span>
              <span className="block text-xs font-normal text-muted mt-0.5">
                {soundEnabled
                  ? (language === "th" ? "เปิด" : language === "zh" ? "已启用" : "On")
                  : (language === "th" ? "ปิด" : language === "zh" ? "已关闭" : "Off")}
              </span>
            </span>
          </button>
        </div>

        <div className="settings-privacy-note mt-6">
          <Icon paths={iconPaths.shieldHalvedIcon} />
          <span>
            {language === "th"
              ? "เว็บไซต์นี้ไม่สร้างบัญชี ไม่มีการเก็บประวัติการเรียน คะแนน หรือข้อมูลส่วนตัว ทุกคนเข้าเรียนได้ทันทีโดยไม่ต้องล็อกอิน"
              : "本站不创建账号，不保存学习记录、分数或任何个人信息，所有人无需登录即可学习。"}
          </span>
        </div>
      </div>
    </div>
  );
}
