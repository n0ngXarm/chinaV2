import { useEffect, useMemo, useState } from "react";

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
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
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
              <i className="fas fa-layer-group mr-2" aria-hidden="true" />
              {text.openReview}
            </button>
            <button
              onClick={() => setMode("quiz")}
              className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${mode === "quiz" ? "shadow-lg" : ""}`}
              style={{ background: mode === "quiz" ? "var(--gold)" : "transparent", color: mode === "quiz" ? "#080810" : "var(--muted)" }}
            >
              <i className="fas fa-trophy mr-2" aria-hidden="true" />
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
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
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

export function PracticeDetail({ onBack, onReview, onFinal, language }) {
  const text = TEXT[language];
  const cards = [
    { title: text.flashcards, desc: text.reviewDesc, icon: "fa-clone", action: text.openReview, onClick: onReview },
    { title: text.finalTitle, desc: text.finalDesc, icon: "fa-trophy", action: text.finalStart, onClick: onFinal },
    { title: text.listeningPractice, desc: text.comingSoon, icon: "fa-headphones", action: text.comingSoon, disabled: true },
    { title: text.speakingPractice, desc: text.comingSoon, icon: "fa-microphone-lines", action: text.comingSoon, disabled: true },
  ];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-dumbbell" aria-hidden="true" />{text.practiceNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.practiceTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.practiceDesc}</p>
        </div>
        <div className="practice-grid">
          {cards.map((card) => (
            <button key={card.title} className="practice-card" onClick={card.onClick} disabled={card.disabled} aria-disabled={card.disabled || undefined}>
              <i className={`fas ${card.icon}`} aria-hidden="true" />
              <strong>{card.title}</strong>
              <span>{card.desc}</span>
              <small>{card.action} <i className="fas fa-arrow-right" aria-hidden="true" /></small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DictionaryDetail({ onBack, language }) {
  const text = TEXT[language];
  const [query, setQuery] = useState("");
  const vocab = getAllVocab();
  const rows = vocab.filter((item) => {
    const haystack = `${item.char} ${item.pinyin} ${item.en} ${THAI_MEANINGS[item.char] ?? ""}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-book" aria-hidden="true" />{text.dictionaryNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.dictionaryTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.dictionaryDesc}</p>
        </div>
        <label className="dictionary-search">
          <i className="fas fa-magnifying-glass" aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.searchPlaceholder} />
        </label>
        <div className="dictionary-grid">
          {rows.map((item) => (
            <button key={`${item.char}-${item.pinyin}`} className="dictionary-row" onClick={() => speakChinese(item.char)}>
              <span className="font-serif text-3xl font-black">{item.char}</span>
              <div className="dictionary-row-details">
                <span>{item.pinyin}</span>
                <span>{item.en}</span>
                <span>{THAI_MEANINGS[item.char]}</span>
              </div>
              <i className="fas fa-volume-up" aria-hidden="true" />
            </button>
          ))}
        </div>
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
              <i className="fas fa-gem text-gold mr-2 animate-float" />
              <span>5 Learning Groups · HSK 1-3 Vocabulary</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <form className="auth-form-side" onSubmit={handleSubmit}>
          <button type="button" className="auth-close-btn" onClick={onClose} aria-label="Close" autoFocus>
            <i className="fas fa-xmark" aria-hidden="true" />
          </button>
          
          <div className="auth-form-header">
            <div className="auth-logo-badge">
              <i className={`fas ${isSignup ? "fa-user-plus" : "fa-user"}`} aria-hidden="true" />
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
                  <i className="fas fa-user auth-input-icon" />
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
                <i className="fas fa-envelope auth-input-icon" />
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
            <i className="fas fa-arrow-right" />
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
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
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
              <i className="fas fa-bolt text-3xl text-gold" aria-hidden="true" />
            </div>
            <div className="dashboard-exp"><span style={{ width: `${stats.expPercent}%` }} /></div>
          </div>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-fire" aria-hidden="true" />
            <span>{text.streak}</span>
            <strong>{stats.streak} {text.days}</strong>
          </div>
          <button className="dashboard-card text-left" onClick={onRanking}>
            <i className="dashboard-icon fas fa-ranking-star" aria-hidden="true" />
            <span>{text.rank}</span>
            <strong>#{stats.rank}</strong>
          </button>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-circle-check" aria-hidden="true" />
            <span>{text.completedUnits}</span>
            <strong>{stats.completed}/{UNIT_COUNT}</strong>
          </div>
          <div className="dashboard-card wide">
            <i className="dashboard-icon fas fa-bullseye" aria-hidden="true" />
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
                <i className={`fas ${done ? "fa-check text-green-400" : "fa-lock text-muted"}`} aria-hidden="true" />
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
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-ranking-star" aria-hidden="true" />{text.ranking}</p>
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
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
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
            <i className="dashboard-icon fas fa-star" aria-hidden="true" />
            <span>{text.level}</span>
            <strong>{stats.level}</strong>
          </div>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-bolt" aria-hidden="true" />
            <span>{text.exp}</span>
            <strong>{stats.exp}</strong>
          </div>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-fire" aria-hidden="true" />
            <span>{text.streak}</span>
            <strong>{stats.streak} {text.days}</strong>
          </div>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-ranking-star" aria-hidden="true" />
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

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>

        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-circle-info" aria-hidden="true" />{text.aboutNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.aboutTitle}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{text.aboutDesc}</p>
        </div>

        <section className="mb-8 rounded-lg border border-gold/20 bg-gold/[0.06] p-5">
          <h2 className="mb-3 text-lg font-bold text-gold">{text.aboutProjectTitle}</h2>
          <p className="max-w-4xl text-sm leading-relaxed text-muted">{text.aboutProjectDesc}</p>
        </section>

        <section>
          <div className="mb-5">
            <p className="board-kicker"><i className="fas fa-users" aria-hidden="true" />{text.aboutTeamTitle}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {CREDIT_GROUPS.map((creditGroup, index) => {
              const unit = UNITS[index];
              const copy = unit ? getUnitCopy(unit, language) : null;

              return (
                <article key={creditGroup.group} className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{creditGroup.unit}</p>
                      <h2 className="mt-1 text-lg font-bold">{copy?.title ?? creditGroup.topic}</h2>
                    </div>
                    <span className="rounded-full border border-gold/30 px-3 py-1 text-xs font-bold text-gold">{creditGroup.group}</span>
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
      </div>
    </div>
  );
}

export function AchievementsDetail({ progress, stats, onBack, language }) {
  const text = TEXT[language];
  const badges = [
    { icon: "fa-seedling", title: "Starter", desc: text.completedUnits, done: stats.completed >= 1 },
    { icon: "fa-fire", title: "Streak", desc: `${stats.streak} ${text.days}`, done: stats.streak >= 5 },
    { icon: "fa-star", title: "Level Up", desc: `${text.level} ${stats.level}`, done: stats.level >= 2 },
    { icon: "fa-trophy", title: "Final", desc: text.finalTitle, done: false },
    { icon: "fa-book", title: "Dictionary", desc: text.dictionaryTitle, done: true },
    { icon: "fa-medal", title: "Mastery", desc: `${UNIT_COUNT}/${UNIT_COUNT}`, done: Object.values(progress).filter((value) => Number(value) >= 1).length >= UNIT_COUNT },
  ];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-medal" aria-hidden="true" />{text.achievements}</p>
          <h1 className="font-serif text-4xl font-black">{text.achievementsTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.achievementsDesc}</p>
        </div>
        <div className="achievement-grid">
          {badges.map((badge) => (
            <div key={badge.title} className={`achievement-card ${badge.done ? "done" : ""}`}>
              <i className={`fas ${badge.icon}`} aria-hidden="true" />
              <strong>{badge.title}</strong>
              <span>{badge.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SettingsDetail({ onBack, onToggleTheme, onToggleLanguage, language }) {
  const text = TEXT[language];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-4xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-gear" aria-hidden="true" />{text.settings}</p>
          <h1 className="font-serif text-4xl font-black">{text.settingsTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.settingsDesc}</p>
        </div>
        <div className="settings-list">
          <button onClick={onToggleLanguage}>
            <i className="fas fa-language" aria-hidden="true" />
            <span>{language === "zh" ? text.switchToThai : text.switchToChinese}</span>
          </button>
          <button onClick={onToggleTheme}>
            <i className="fas fa-circle-half-stroke" aria-hidden="true" />
            <span>{text.darkMode} / {text.lightMode}</span>
          </button>
          <button>
            <i className="fas fa-volume-up" aria-hidden="true" />
            <span>{text.sound}: {text.comingSoon}</span>
          </button>
          <div className="settings-privacy-note"><i className="fas fa-shield-halved" aria-hidden="true" /><span>{language === "th" ? "เว็บไซต์ไม่สร้างบัญชี ไม่เก็บโปรไฟล์ เลเวล หรือประวัติการเรียน" : "本站不创建账号，也不保存个人资料、等级或学习记录。"}</span></div>
        </div>
      </div>
    </div>
  );
}


