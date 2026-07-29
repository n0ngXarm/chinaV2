# DESIGN.md
*System-wide design token reference. Every agent that generates UI reads this file before writing any markup, styles, or animations. Consistency across agents comes from this file, not from assumptions.*

---

> **Surface scope — read this first**
> This file applies only to projects with a browser-rendered or WebView UI surface (Pattern A and Pattern C in ARCHITECTURE.md).
>
> - **Pattern B (Backend-only / API-only):** skip this file entirely. DesignAgent is not activated. Return to ORCHESTRATOR.md.
> - **Pattern C (Mobile):** Sections 1–3 and 5 apply (color, typography, component tokens). Section 4 (GSAP) does NOT apply — use React Native Reanimated instead, with the eased/durations vocabulary in Section 4 as the reference.
>
> If unsure which pattern applies, read ARCHITECTURE.md → Choosing a pattern before continuing.

## Core philosophy — Quiet Luxury

### Design direction (not a template — a set of principles)

These are the **design principles** that govern every project using this system.
They are not a skin to copy. They are constraints that shape creative decisions.
Every project should *feel* different while following the same structural rules.

The mood: an atelier, not a showroom. Soft light, warm neutral paper, a single
worn-gold accent used like a signature rather than a paint bucket. Nothing shouts.

**The four principles:**

```
1. RESTRAINT FIRST   Gold and silver are seasoning, not the meal. If more than
                     ~10% of any view is accent-colored, pull it back.

2. TYPOGRAPHY LEADS  A serif display face carries the emotion; a quiet sans
                     carries the reading. Color is never used to create
                     hierarchy — weight, scale, and space already do that.

3. SOFT PRECISION    Corners are barely rounded, never sharp, never bubbly.
                     Elevation comes from soft, warm-tinted shadow + a hairline
                     border together — not one or the other.

4. ONE HONEST TEXTURE Every screen may carry exactly one deliberately "raw" or
                     handmade moment (a grain wash, a torn edge, an uneven
                     rule) — everything else stays polished. The contrast is
                     what reads as luxury, not the roughness itself.
```

**What stays constant across every project:**
- Light theme only by default — warm ivory base, never stark white-on-white, never dark mode as the primary surface
- Muted, low-chroma accent (gold) + muted secondary (silver) — both desaturated, never a saturated "brand yellow" or "brand grey"
- Border radius stays small and consistent (Section 2) — never sharp `rounded-none` everywhere, never a soft `rounded-2xl` bubble
- Exactly one raw/textured moment per screen (Section 4b) — restraint is the luxury signal, not decoration density
- Typography hierarchy through a serif/sans pairing + generous space, not through color

**What changes per project:**
- Accent gold hue/depth (one value in `tailwind.config.ts`) — can shift toward rose-gold, champagne, or antique brass per brand
- Secondary silver warmth (can shift cooler/steel or warmer/pewter)
- Type scale emphasis (editorial/spacious vs. product/compact)
- Which single element on a given page carries the "raw" texture
- Serif display pairing (Fraunces is the system default; a project may swap for another humanist/optical-size serif if the brand calls for it — never swap to a geometric sans-only system, that breaks the "atelier" feel)

GSAP handles all interactive motion. No CSS transitions on interactive elements — see Section 4 for the slower, softer easing vocabulary this theme uses.

---

## 1. Color system

### 60-30-10 Rule — Applied

```
60%   DOMINANT — Backgrounds, large surfaces, page canvas
        Light: #FAF7F1 (warm paper) · Dark: #161B22 (warm charcoal)

30%   SECONDARY — Cards, nav, text, borders, section dividers
        Light fg:  #2B241C (warm espresso)   · Dark fg:  #EDE8DE (warm off-white)
        Light muted: #7C7264 (warm taupe)    · Dark muted: #9B9184 (warm taupe)
        Cards/surfaces use semi-transparent versions of bg ±tint

10%   ACCENT — Gold: CTAs, links, highlights, active states, icons
        Light: #B99A65 (muted antique gold)  · Dark: #C9AA74 (medium gold)
        Accent-fill (solid bg): Light #86693B · Dark #A88A55

~2%   ALERT / ERROR — Vermillion (muted red), reserved for fail states only
        #BD6E5C (fill) / #8A3E2E (text) — never used as primary CTA
```

### Palette — warm ivory base, muted gold, muted silver (light theme)

```
BASE  — warm ivory, never pure white, never grey-blue ................ 60%
       #FAF7F1   (base background — warm paper)
       #FFFDF9   (elevated surface, cards)
       #E7DFD0   (borders, hairline dividers)
       #F2ECDD   (hover states, subtle fills)

ACCENT — muted antique gold, the single signature color ............. 10%
       #B99A65   (accent / icons, borders, links)              <- change to rebrand
       #86693B   (accent-fill — solid button bg, WCAG AA with inverse text)
       #B99A65CC (80% opacity)
       #B99A6533 (20% opacity — tinted backgrounds)
       #B99A6514 (8% opacity — whisper highlight)

SECONDARY — muted silver, supporting data highlight / tags ........ 30%
       #B7BCC0   (secondary / quiet metallic accent)
       #B7BCC03D (24% opacity, tinted backgrounds)

TEXT
       #2B241C   (primary text — warm espresso, not pure black)
       #7C7264   (secondary / muted text — warm taupe)
       #C7BEAE   (disabled / placeholder)
       #FDFBF6   (inverse — text on accent-fill or dark surfaces)

STATUS — semantic only; vermillion is now the muted error red below
       #8FA283 / #4E6440   (success / successText)
       #BD6E5C / #8A3E2E   (error / errorText)        <- vermillion lives here
       #C6923F / #82601F   (warning / warningText)
       #93A8B8 / #4C6478   (info / infoText)
```

**Dark variant:** This project maintains both light and dark themes as an
implementation choice. The dark theme is a warm-charcoal adaptation of the
Quiet Luxury palette (not a simple inversion). Gold accent lightens from
#B99A65 → #C9AA74 to maintain contrast on dark backgrounds, and primary
text warms to #EDE8DE. All 60-30-10 ratios are preserved in both themes.
See `global.css` `:root` (dark) and `:root[data-theme="light"]` blocks.

### WCAG contrast requirements
- Body text on base background: minimum 7:1 (AAA) — `content.primary` on `base.DEFAULT` is 11.9:1
- UI labels and secondary text: minimum 4.5:1 (AA) — `content.secondary` on `base.DEFAULT` is 5.1:1
- Accent as text/icon/border on base (`#B99A65` on `#FAF7F1`): ~3.1:1 — large text and icons only (≥18px or bold ≥14px); **never** body copy
- Accent as a solid fill: always use `accent.fill` (`#86693B`), never `accent.DEFAULT`, when text sits on top of it — `accent.fill` + `content.inverse` is 5.6:1 AA

### Forbidden patterns
- Never introduce a third brand color without updating this file and CONTEXT.md
- Never use `white` or `black` as literal values — use the scale above
- Never use `accent.DEFAULT` as a button/badge fill with text on top — it fails contrast at that lightness; use `accent.fill`
- Never use color as the only differentiator for state (pair with icon, label, or shape change)
- Never let gold and silver touch directly in the same component (e.g. gold border + silver fill) — pick one metal per component

---

## 1b. Color Guard — perceptual matching rules

*This section embeds the core rules from the OKLCH color skill (jakubkrehel/oklch-skill) and the Colorize skill (pbakaus/colorize) as mandatory guardrails. Agents must read this before choosing, combining, or overriding any color.*

### OKLCH syntax reference (use for internal reasoning, not output)

```
oklch(L C H)   — L: 0–1 lightness · C: 0–~0.4 chroma · H: 0–360 hue
```

### This system's palette in OKLCH — pre-verified

| Token | Hex | OKLCH (approx) | Safe on |
|---|---|---|---|
| base.DEFAULT | #FAF7F1 | oklch(0.97 0.01 80) | — (background) |
| base.surface | #FFFDF9 | oklch(0.99 0.005 85) | — (elevated surface) |
| base.border | #E7DFD0 | oklch(0.90 0.015 75) | — (border only) |
| base.hover | #F2ECDD | oklch(0.94 0.02 80) | — (hover fill) |
| content.primary | #2B241C | oklch(0.24 0.02 60) | base, base.surface ✓ (11.9:1) |
| content.secondary | #7C7264 | oklch(0.52 0.02 65) | base ✓ (5.1:1) |
| content.disabled | #C7BEAE | oklch(0.80 0.02 70) | base ✗ (1.9:1) — intentionally low, inactive only |
| accent.DEFAULT | #B99A65 | oklch(0.68 0.07 75) | base ✓ (3.1:1 — icons/borders/large text only) |
| accent.fill | #86693B | oklch(0.48 0.07 75) | base — as bg, text must be content.inverse (5.6:1) |
| content.inverse | #FDFBF6 | oklch(0.98 0.005 85) | accent.fill bg ✓ |
| secondary.DEFAULT | #B7BCC0 | oklch(0.75 0.01 240) | base — decorative/data-highlight only, pair with content.primary text |
| status.success | #8FA283 / text #4E6440 | oklch(0.66 0.06 135) | base ✓ (text variant ~4.6:1 AA) |
| status.error | #BD6E5C / text #8A3E2E | oklch(0.60 0.10 35) | base ✓ (text variant ~4.9:1 AA) |
| status.warning | #C6923F / text #82601F | oklch(0.69 0.11 65) | base ✓ (text variant ~4.5:1 AA) — kept a wider hue gap from accent.DEFAULT (H75) than the old system to stay distinguishable |
| status.info | #93A8B8 / text #4C6478 | oklch(0.70 0.03 230) | base ✓ (text variant ~4.7:1 AA) |

### Hue compatibility rules

```
TEST 1 — Metal separation
  gold (H≈75) and silver (H≈240) are ~165° apart — intentional, they read as
  two distinct "metals" rather than a blend. Never introduce a third
  chromatic hue between them without a strong reason (breaks the "two
  metals on paper" read).

TEST 2 — Text on accent.fill
  content.inverse is the ONLY valid text color on accent.fill.
  Never place content.primary (dark) on accent.fill — insufficient contrast
  and reads muddy against a warm-brown gold.

TEST 3 — Warning vs. accent drift
  status.warning (H≈65) sits close to accent.DEFAULT (H≈75). Never place a
  warning badge directly adjacent to an accent-colored element in the same
  component — add spacing or a neutral divider between them so they don't
  read as the same color family.
```

### Forbidden color combinations in this system

```
[FAIL] accent.DEFAULT (#B99A65) as a filled button/badge background with text on top
       ~3.1:1 on base is fine for a border or icon, not for text sitting on the fill itself

[FAIL] content.disabled (#C7BEAE) as readable body text anywhere
       ~1.9:1 — intentionally non-compliant; marks inactive state only

[FAIL] secondary.DEFAULT (#B7BCC0) as interactive/link text color
       secondary is decorative/data-highlight only — use content.secondary for readable muted text

[FAIL] white (#FFFFFF) or black (#000000) as literal values
       use content.inverse / content.primary / base.surface — literal values break the token chain

[FAIL] gold and silver in the same component (e.g. accent border + secondary fill)
       pick one metal per component — see Test 1 above
```

### When adding or overriding a color (mandatory checklist)

- [ ] Convert the hex to OKLCH and confirm it sits within ~30° hue of gold (H≈75) or silver (H≈240) — anything else needs explicit sign-off, this palette is intentionally a two-metal system
- [ ] Confirm L < 0.5 if this color will carry text directly (fill + text combos)
- [ ] Run WCAG contrast ratio against its intended background — minimum 4.5:1 for text, 3:1 for icons/large text
- [ ] Add the new token to `tailwind.config.ts` under the correct semantic group
- [ ] Update the pre-verified table above with the new entry

---

## 2. Tailwind configuration

This is the single source of truth for the project's Tailwind theme. Colors use CSS custom properties with the `rgb()` / `<alpha-value>` pattern so they adapt per theme. Agents must not hardcode hex values in components — always use the token names defined here.

```typescript
// tailwind.config.js (China-v2)
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",         // bg canvas
        vermillion: "rgb(var(--color-vermillion) / <alpha-value>)", // alert/error only
        gold: "rgb(var(--color-gold) / <alpha-value>)",       // accent
        parchment: "rgb(var(--color-parchment) / <alpha-value>)", // light text
        muted: "rgb(var(--color-muted) / <alpha-value>)",     // secondary/text-muted
        accent: {
          DEFAULT: "rgb(var(--color-gold) / <alpha-value>)",  // gold — primary CTA
          fill: "rgb(var(--color-accent-fill) / <alpha-value>)", // darker gold for solid bg
        },
      },
      boxShadow: {
        gold: "0 8px 30px rgba(201, 170, 116, 0.35)",        // CTA button glow
      },
      fontFamily: {
        // Fraunces: an "optical size" serif — letterforms get subtly less
        // uniform at larger display sizes, which is where this system's one
        // permitted hint of handmade roughness lives (see Section 4b).
        serif: ["var(--font-fraunces)", "Noto Serif Thai", "Georgia", "serif"],
        sans:  ["Prompt", "var(--font-sans)", "Noto Sans Thai", "system-ui", "sans-serif"],
        mono:  ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
        xs:   ["0.8125rem", { lineHeight: "1.25rem" }],
        sm:   ["0.9375rem", { lineHeight: "1.5rem" }],
        base: ["1.0625rem", { lineHeight: "1.75rem" }],
        lg:   ["1.25rem",   { lineHeight: "1.875rem" }],
        xl:   ["1.5rem",    { lineHeight: "2rem" }],
        "2xl":["1.875rem",  { lineHeight: "2.25rem" }],
        "3xl":["2.375rem",  { lineHeight: "2.75rem",  letterSpacing: "-0.005em" }],
        "4xl":["3rem",      { lineHeight: "3.25rem",  letterSpacing: "-0.01em" }],
        "5xl":["3.75rem",   { lineHeight: "1.05",     letterSpacing: "-0.015em" }],
        "6xl":["4.5rem",    { lineHeight: "1.0",      letterSpacing: "-0.02em" }],
      },
      // Body sizes run slightly larger and airier than a typical product-UI
      // scale (base is 17px, not 16px) — luxury reads as unhurried, not dense.
      fontWeight: {
        light:    "300",
        normal:   "400",
        medium:   "500",
        semibold: "600",
        bold:     "700",
      },
      spacing: {
        "4xs": "0.125rem",
        "3xs": "0.25rem",
        "2xs": "0.375rem",
        xs:    "0.625rem",
        sm:    "1rem",
        md:    "1.5rem",
        lg:    "2.25rem",
        xl:    "3.25rem",
        "2xl": "4.5rem",
        "3xl": "6.5rem",
        "4xl": "9rem",
        "5xl": "12rem",
      },
      // Explicit, non-colliding width tokens — always use these (or
      // max-w-7xl / max-w-prose, defined natively) instead of spacing-scale
      // shaped classes like max-w-sm, which would silently resolve to this
      // project's tiny spacing value instead of a real container width.
      maxWidth: {
        none:       "none",
        prose:      "68ch",
        "prose-th": "44rem",   // Thai/CJK body copy — ch units don't map to non-Latin glyph widths
        narrow:     "26rem",
        content:    "44rem",
        wide:       "58rem",
        "7xl":      "80rem",
      },
      borderRadius: {
        none: "0",         // structural lines, dividers only
        DEFAULT: "0.25rem", // <- default for buttons, inputs, cards — a whisper of softness, never sharp, never bubbly
        full: "9999px",    // pills — tags, avatars, pill buttons
      },
      boxShadow: {
        none: "none",
        xs:   "0 1px 2px 0 rgb(43 36 28 / 0.04)",
        sm:   "0 2px 8px -2px rgb(43 36 28 / 0.06)",
        md:   "0 8px 24px -6px rgb(43 36 28 / 0.10)",
        gold: "0 0 0 1px #B99A65, 0 4px 16px -4px rgb(185 154 101 / 0.25)",  // hover state on primary actions only
      },
      transitionProperty: {
        none: "none",   // agents use GSAP, not CSS transitions, on interactive elements
      },
    },
  },
  plugins: [],
};

export default config;
```

### Class naming conventions for agents
```
Layout:    container mx-auto px-md max-w-7xl
Surface:   bg-base-surface border border-base-border shadow-xs rounded
          (soft precision = hairline border + soft shadow + rounded together — not one alone)
Text:      text-content-primary text-base font-normal
          text-content-secondary text-sm
Accent:    bg-accent-fill text-content-inverse       (solid fill — buttons, filled badges)
          border-accent text-accent                   (border/icon/text on light base only)
Secondary: text-secondary border-secondary             (data highlight / tags only, never CTAs)
State:     hover:shadow-gold hover:border-accent (only CSS hover — complex interactions use GSAP)
Focus:     focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent
Width:     max-w-content / max-w-prose / max-w-prose-th / max-w-narrow / max-w-wide / max-w-7xl
           NEVER max-w-xs / max-w-sm / max-w-md / max-w-lg / max-w-xl — these resolve to
           this project's spacing scale instead of Tailwind's real container sizes
```

---

## 3. Typography system

### Scale and usage
| Token | Size | Face | Weight | Use |
|---|---|---|---|---|
| Display | 6xl / 5xl | `font-serif` | light (300) or normal (400) | Hero headline only — let the serif breathe, never bold at this size |
| H1 | 4xl | `font-serif` | normal (400) | Page title |
| H2 | 2xl | `font-serif` | normal (400) | Section header |
| H3 | xl | `font-sans` | medium (500) | Subsection header |
| H4 | lg | `font-sans` | medium (500) | Card title, label |
| Body | base | `font-sans` | normal (400) | All running text |
| Small | sm | `font-sans` | normal (400) | Secondary info, captions |
| Micro | xs | `font-sans` | normal (400), tracked | Metadata, eyebrow labels, tags |
| Mono | sm/xs | `font-mono` | normal (400) | Price/SKU strings, code — used sparingly, this is not a technical product |

### Rules
- **The serif carries emotion, the sans carries information.** Headlines, pull quotes, and hero copy are `font-serif`; UI chrome, labels, and body text are `font-sans`. Never mix them the other way around.
- Maximum 2 font weights on any single page view (one serif weight + one sans weight)
- Never `font-light` below `text-lg` — contrast/legibility fails at small sizes
- Letter-spacing: tighten slightly at Display/H1 only (see fontSize tokens); everywhere else, default tracking or a touch of *positive* tracking on uppercase eyebrow labels (`tracking-widest uppercase text-xs`) — luxury type is airy, not condensed
- Line length for body: 60–80 characters (`max-w-prose` or `max-w-content`). For Thai/CJK copy use `max-w-prose-th` — `ch`-based width doesn't map to non-Latin glyph widths and can force one-word-per-line wrapping
- **Default case: sentence case.** Do not force lowercase system-wide (that reads as a tech/startup affectation here). Reserve uppercase for short tracked eyebrow labels only (`tracking-widest uppercase text-xs text-content-secondary`)
- Eyebrow labels replace the old "§ section marker" convention: a short uppercase tracked label, optionally underlined with a 1px `border-accent` rule beneath it — e.g. `THE COLLECTION`, `01 — PROCESS`. No forced symbol prefix; let the project's voice decide.
- Separators: `·` (middle dot) between inline metadata, `—` (em dash) for asides

---

## 4. GSAP animation system

### Installation and setup

```bash
npm install gsap
```

```typescript
// lib/gsap.ts — import from here, not directly from "gsap"
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// Global defaults — slower and softer than a typical product-UI system.
// Luxury motion takes its time; it never snaps.
gsap.defaults({
  ease:     "power1.out",
  duration: 0.5,
});

export { gsap, ScrollTrigger, useGSAP };
```

### Easing vocabulary
| Name | GSAP value | Use |
|---|---|---|
| Entrance | `power1.out` | Elements entering the viewport — gentle deceleration, no snap |
| Exit | `power1.in` | Elements leaving the viewport |
| Emphasis | `back.out(1.05)` | Confirm/success state — barely any overshoot, just a soft settle |
| Hover glide | `sine.inOut` | Hover lifts, subtle looping motion |
| Snap | `steps(1)` | Instant toggle (no tween, just set) |

### Duration scale
| Name | Value | Use |
|---|---|---|
| Instant | 0 | State toggles that must not feel animated |
| Micro | 0.2s | Icon swap, badge update |
| Fast | 0.3s | Tooltip, dropdown, hover feedback |
| Default | 0.5s | Page element entrance |
| Deliberate | 0.8s | Modal open, panel slide |
| Slow | 1.3s | Hero animation, scroll-driven reveal |

**Rule:** never exceed 1.4s for a single UI animation. Page transitions may chain up to 2.4s total. Nothing in this system uses a bouncy/elastic ease — that reads playful, not refined.

### Standard animation patterns

```typescript
// --- ENTRANCE (any element entering the DOM or viewport)
import { gsap, useGSAP } from "@/lib/gsap";
import { useRef } from "react";

function FadeUp({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(ref.current, {
      y: 16,
      opacity: 0,
      duration: 0.5,
      ease: "power1.out",
    });
  }, []);

  return <div ref={ref}>{children}</div>;
}
```

```typescript
// --- STAGGER LIST (cards, nav items, feature grids)
function StaggerList({ items }: { items: React.ReactNode[] }) {
  const containerRef = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    gsap.from(containerRef.current!.children, {
      y: 14,
      opacity: 0,
      duration: 0.45,
      stagger: 0.09,
      ease: "power1.out",
    });
  }, []);

  return (
    <ul ref={containerRef}>
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}
```

```typescript
// --- HOVER LIFT (cards, buttons — soft, not springy)
function HoverCard({ children }: { children: React.ReactNode }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = cardRef.current!;
    const enter = () => gsap.to(el, { y: -3, boxShadow: "var(--shadow-sm)", duration: 0.35, ease: "sine.inOut" });
    const leave = () => gsap.to(el, { y: 0,  boxShadow: "var(--shadow-xs)", duration: 0.35, ease: "sine.inOut" });
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  return <div ref={cardRef}>{children}</div>;
}
```

```typescript
// --- SCROLL REVEAL (section entrances, below-fold content)
import { ScrollTrigger } from "@/lib/gsap";

function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(ref.current, {
      y: 32,
      opacity: 0,
      duration: 0.8,
      ease: "power1.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
        once: true,
      },
    });
  }, []);

  return <div ref={ref}>{children}</div>;
}
```

```typescript
// --- BUTTON PRESS FEEDBACK (primary action buttons)
function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const { contextSafe } = useGSAP();

  const handleClick = contextSafe(() => {
    gsap.timeline()
      .to(btnRef.current, { scale: 0.98, duration: 0.12, ease: "power1.in" })
      .to(btnRef.current, { scale: 1,    duration: 0.35, ease: "back.out(1.05)" });
    onClick?.();
  });

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      className="bg-accent-fill text-content-inverse font-medium px-lg py-sm rounded"
    >
      {children}
    </button>
  );
}
```

### Reduced motion (mandatory)
```typescript
const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  gsap.from(ref.current, { y: 16, opacity: 0, duration: 0.5 });
} else {
  gsap.set(ref.current, { opacity: 1 });
}
```

---

## 4b. Considered roughness — the one raw moment per screen

*This section is unique to this theme. It exists so "elegant" doesn't drift into "sterile." Read it alongside Section 4 — texture and motion are both mood tools, and both are rationed the same way.*

### The rule

Each distinct screen/page may include **exactly one** deliberately raw or handmade-feeling
element. Never zero (the page reads sterile), never more than one (the page reads
distressed/grungy instead of refined). Pick whichever fits the page best:

```
GRAIN WASH       A very low-opacity paper-grain texture (3–5% opacity noise SVG)
                 behind a hero section or full-bleed image. Never behind body text.

TORN / UNEVEN    One image or panel per page uses an irregular clipped edge
EDGE             (clip-path polygon with a hand-cut feel) instead of a straight
                 rectangle — e.g. a hero portrait or featured product shot.

UNEVEN RULE      A hand-drawn-feeling horizontal rule (slightly irregular SVG
                 line, not a perfect 1px border) under one signature heading —
                 a pull quote, a hero eyebrow label, or a closing statement.

DISPLAY TYPE     Fraunces at large display sizes (5xl/6xl) already carries a
                 subtle optical irregularity in its letterforms — for a page
                 that shouldn't add any extra texture element, this alone can
                 be the "one raw moment." Do not add a second texture on top.
```

### Implementation notes
```css
/* Grain wash — apply as a pseudo-element overlay, opacity 0.04, blend-mode multiply */
.texture-grain::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,...");  /* fractal noise SVG, generate once, reuse */
  opacity: 0.04;
  mix-blend-mode: multiply;
  pointer-events: none;
}
```
```tsx
// Torn edge — clip-path utility, applied to a single hero image per page
<div className="clip-torn overflow-hidden">
  <img src={heroImage} alt={heroAlt} className="w-full h-full object-cover" />
</div>
// .clip-torn { clip-path: polygon(0 2%, 3% 0, 97% 1%, 100% 4%, 99% 96%, 96% 100%, 2% 99%, 0 97%); }
```

### What this section is NOT permission for
- Not permission to add grunge textures, scratches, or distressed filters everywhere
- Not permission to make type illegible in the name of "raw"
- Not a replacement for the accent color as the brand signature — texture supports the gold/silver system, it doesn't compete with it

---

## 5. Component token reference

Soft precision: hairline border + soft shadow + small consistent radius, together.
No sharp `rounded-none` on interactive elements. No bubbly `rounded-xl+` anywhere.

```
SURFACE / PANEL
  bg-base-surface border border-base-border shadow-xs rounded p-lg

BUTTON — Primary
  bg-accent-fill text-content-inverse font-medium px-lg py-sm rounded
  hover: shadow-gold · active: GSAP press feedback (Section 4)

BUTTON — Secondary
  border border-accent text-accent font-medium px-lg py-sm bg-transparent rounded
  hover: bg-accent-8

BUTTON — Ghost
  text-content-secondary font-medium px-md py-sm rounded
  hover: text-content-primary bg-base-hover

INPUT
  bg-base-surface border border-base-border px-md py-sm rounded
  text-content-primary placeholder:text-content-disabled
  focus: border-accent outline-none ring-1 ring-accent

TAG / BADGE
  border border-base-border text-content-secondary text-xs px-xs py-4xs rounded-full
  -- variant: border-accent text-accent (active/selected)
  -- variant: border-secondary text-content-secondary (data highlight, silver)

EYEBROW LABEL
  text-content-secondary text-xs tracking-widest uppercase
  optional: border-b border-accent pb-3xs (thin gold rule beneath)

DIVIDER (horizontal)
  border-t border-base-border

DIVIDER (vertical, inline)
  · (middle dot, text content) or border-l border-base-border h-4 inline-block

SECTION SPACING
  py-4xl between major sections
  py-2xl between subsections
  py-lg between list items in dense grids

CONTAINER
  mx-auto max-w-7xl px-md sm:px-lg

CARD GRID (default layout for listings — cards, not bare table rows)
  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg
  each card: bg-base-surface border border-base-border shadow-xs rounded p-lg
  -- for dense data tables specifically, a bordered row grid is still fine;
     this system's default listing pattern is soft cards, not gridlines

PUNCTUATION (use in content, not class names)
  · — inline separator between metadata
  — — em dash for asides, definitions, ranges
```

---

## 6. Swapping the accent color

To rebrand the entire system: change `#B99A65` (and its `accent.fill` deep variant `#86693B`) in one place (`tailwind.config.ts`) and re-derive the opacity variants. Every component using `accent-*` token classes updates automatically. Keep the accent within ~30° of its current OKLCH hue (H≈75, warm gold-brass) unless the brand explicitly calls for a different metal — shifting far outside that range (e.g. into blue or green) breaks the "two warm metals on paper" read this palette is built around.

Do not scatter hex codes into individual components. If a component has a hardcoded color that is not from the token system, that is a bug to fix immediately.

---

## 7. Companion files

**STRUCTURE.md** defines where UI files live in the project tree for each preset (P1–P4) and the naming conventions for components, hooks, and assets. Read STRUCTURE.md alongside this file when scaffolding a new feature — design tokens determine how it looks; project structure determines where it goes.

**CONTEXT.md** holds the active accent override (if the project changed from the default `#B99A65`). Always check `CONTEXT.md -> Design tokens` first; if an override is listed there, it supersedes Section 1 of this file.

---

## 8. What agents must do before writing any UI code

1. Read this file (DESIGN.md) in full
2. Confirm `tailwind.config.ts` matches Section 2 — especially `borderRadius.DEFAULT` (small, not `none`, not large)
3. Confirm `lib/gsap.ts` exists and registers plugins, and that `gsap.defaults()` uses the slower easing in Section 4 — not a snappier product-UI default
4. Use only token class names — never raw hex, never `bg-[#B99A65]`, never `rounded-xl`/`rounded-2xl`
5. Use GSAP patterns from Section 4 — never `transition-*` or `animate-*` on interactive elements
6. Default text to sentence case — reserve uppercase for short tracked eyebrow labels only (Section 3)
7. Confirm the page has exactly one "raw" texture moment (Section 4b) — flag it if zero or more than one
8. Use `accent.fill` (never `accent.DEFAULT`) whenever text sits on top of a solid accent background
9. Use `<Section>`, `<Card>`, `<MetaRow>` primitives from `components/ui/` — do not build equivalent layout from scratch
10. Serif (`font-serif`) for headlines/hero/pull-quotes only — never for UI chrome or body copy
11. Never constrain width with a spacing-scale-shaped class (`max-w-xs`, `max-w-sm`, `max-w-md`, `max-w-lg`, `max-w-xl`) — use the named `maxWidth` tokens from Section 2
12. If the page renders any non-Latin script (Thai, CJK, Arabic, etc.), preview that text at the component's narrowest breakpoint before shipping — confirm it wraps at word/character boundaries, not one word per line (use 'Prompt' font for modern Thai sans-serif)
13. Never ship a media placeholder (`<img>`, map embed, video) with an empty or unbound `src` — either wire it to real data or remove the element
14. Always implement UI Hardening utilities from `globals.css` (e.g. `truncate-2`, `truncate-3`, `text-fluid`) for robust components
15. Use hidden scrollbars but keep smooth scrolling functional by setting `scrollbar-width: none` on `body` and `::-webkit-scrollbar { display: none; }`

Deviation from this file is a MEDIUM severity issue per CONTEXT.md Error Recovery Protocol. Raise it before shipping.

---

## 9. Dynamic content rules (mandatory)

Every UI component the agent generates must be fully dynamic.
No hardcoded labels, strings, counts, or list items inside JSX.
Data flows in through props, fetch, or a data layer function — never inline.

### The rule in one line

> If it could change without a code deploy, it must not be in the component file.

### Prohibited patterns

```tsx
// [FAIL] hardcoded list
<Section eyebrow="THE COLLECTION" title="featured pieces">
  <Card>gold cuff</Card>
  <Card>silver ring</Card>
</Section>

// [FAIL] hardcoded count
<MetaRow items={[{ label: "24", value: "pieces" }]} />

// [FAIL] hardcoded section title
<h2>our collection</h2>

// [FAIL] config inside component
const ITEMS = ["one", "two", "three"]
export function List() {
  return <ul>{ITEMS.map(...)}</ul>
}
```

### Required patterns

```tsx
// [OK] data comes from props
interface SectionData {
  eyebrow: string
  title:   string
  items:   ItemData[]
}
export function DynamicSection({ eyebrow, title, items }: SectionData) {
  return (
    <Section eyebrow={eyebrow} title={title} count={items.length}>
      {items.map(item => <Card key={item.id} {...item} />)}
    </Section>
  )
}

// [OK] data comes from server fetch
export default async function Page() {
  const sections = await getSections()
  return sections.map(s => <DynamicSection key={s.id} {...s} />)
}

// [OK] data comes from query/store (client)
export function ClientList() {
  const { data, isLoading } = useItems()
  if (isLoading) return <LoadingState />
  return data.map(item => <Card key={item.id} {...item} />)
}
```

### Mandatory layer separation

```
types/[feature].ts             <- data shape (interface/type) — define first
services/[feature].service.ts  <- fetch, transform, validate — no JSX here
components/[Feature]/
  [Feature].tsx                <- renders props, no data fetching
  [Feature].query.ts           <- React Query hook or server action
  index.ts                     <- barrel export
```

### Data contracts before implementation

DevAgent must define the TypeScript interface before writing any component or service.

```tsx
// Step 1 — define the contract (types/[feature].ts)
export interface ProductItem {
  id:          string
  slug:        string
  title:       string
  description: string
  price:       number
  material:    "gold" | "silver"
  updatedAt:   string
}

export interface ProductSection {
  eyebrow: string    // "THE COLLECTION"
  title:   string
  items:   ProductItem[]
}

// Step 2 — implement service (services/product.service.ts)
export async function getProductSections(): Promise<ProductSection[]> { ... }

// Step 3 — implement component (components/Products/Products.tsx)
export function Products({ sections }: { sections: ProductSection[] }) { ... }
```

### Loading and empty states (always required)

```tsx
export function DynamicList({ items, isLoading }: Props) {
  if (isLoading) return <ListSkeleton />
  if (!items.length) return <EmptyState />
  return items.map(item => <Card key={item.id} {...item} />)
}
```

### Skeleton pattern

```tsx
// Skeleton cards — matches Card dimensions, no animation flicker
export function ListSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="border border-base-border rounded p-lg space-y-sm">
          <div className="h-4 w-2/3 bg-base-hover rounded" />
          <div className="h-3 w-full bg-base-hover rounded" />
          <div className="h-3 w-1/2 bg-base-hover rounded" />
        </div>
      ))}
    </div>
  )
}
// Note: no animate-pulse — GSAP handles skeleton animation if needed
```

---

## 10. Design Research Protocol (mandatory before any new UI)

The agent must never start building UI from memory or convention alone.
Every new page, section, or component type requires a research step first.

### Step 1 — Classify the project type

```
DATA TOOL          dashboards, analytics, admin panels, developer tools
EDITORIAL          blogs, magazines, documentation, knowledge bases
MARKETING          landing pages, product sites, conversion-focused
COMMERCE           product listings, checkout flows, catalogues
SOCIAL / COMMUNITY feeds, profiles, threads, reactions
UTILITY            forms, wizards, configuration, settings
CREATIVE PORTFOLIO art, photography, agency, design showcase
```

Note: this theme's warm, editorial, low-density feel naturally fits EDITORIAL,
MARKETING, COMMERCE (premium goods), and CREATIVE PORTFOLIO best. If a project
is genuinely a dense DATA TOOL, keep the palette and type system but relax
Section 4b (skip the raw-texture moment entirely) and tighten Density (Step 2)
— a trading dashboard should not carry hero-scale serif type.

### Step 2 — Define 3 design dimensions before writing a single class

```
DENSITY     tight / balanced / open
            tight:    py-xs row height, text-sm, data-heavy screens only
            balanced: py-sm row height, text-base, most use cases
            open:     py-lg row height, text-lg, editorial / showcase — this
                      theme's default lean is toward "open"

HIERARCHY   typography-first / structure-first / image-first
            typography-first: serif display + weight/space carry meaning (system default)
            structure-first:  grid lines, dividers lead (rare in this theme — data tools only)
            image-first:      content assets anchor layout (commerce, portfolio)

MOTION      functional / expressive / none
            functional: GSAP for state transitions only (utility, dense data)
            expressive: scroll reveals, stagger, hero animations (marketing, portfolio — system default)
            none:       static (documentation, dense data)
```

Record these three values in `.agent/CONTEXT.md` under Design tokens before starting.

### Step 3 — Identify 2–3 structural patterns relevant to this page type

```
Grid patterns:
  — asymmetric grid    wide + narrow columns (editorial, documentation) — system default
  — masonry            variable height cells (portfolio, image-heavy)
  — single-column       one reading column, max-w-prose (documentation, blog)
  — full-bleed          edge to edge, no container (marketing hero)

Listing patterns:
  — soft card grid      this system's default (Section 5)
  — split list          two-column parallel content (comparison, pricing)
  — indexed list         eyebrow-numbered entries ("01 —", "02 —")

Navigation patterns:
  — top rail            horizontal, minimal, sticky or static
  — side rail            vertical, hierarchical, persistent (docs, dashboards)
  — overlay              full-screen, triggered (mobile, immersive)
  — none                 no nav, single-purpose pages (landing, form)

Hero patterns:
  — typographic hero     large serif text, minimal imagery (editorial, agency) — system default
  — media hero            image or video dominant, optional torn-edge (Section 4b) (portfolio, commerce)
  — functional hero       CTA-first, form above fold (marketing, SaaS)
```

### Step 4 — Derive accent behavior for this context

```
ROLE            HOW IT APPEARS                          BEST FOR
primary action  accent.fill buttons, CTAs                marketing, commerce
data highlight  active row, selected state, badges       data tools, admin
structural      thin gold rule under eyebrow labels only  editorial, portfolio
minimal         focus ring only, nowhere else             documentation, forms
```

### Step 5 — Write a 3-line design brief before any code

Required. Written in the task proposal (WORKFLOW.md Stage 2). No code is written until this exists.

```
Format:
  Type:     [project category from Step 1]
  Density:  [tight / balanced / open]  ·  Hierarchy: [typography / structure / image]  ·  Motion: [functional / expressive / none]
  Patterns: [2-3 pattern names from Step 3]  ·  Accent role: [role from Step 4]  ·  Raw moment: [which Section 4b element, or "none — data tool"]
  Note:     [one sentence on what makes this project different from the system defaults]

Example — jewelry e-commerce:
  Type:     commerce
  Density:  open  ·  Hierarchy: image-first  ·  Motion: expressive
  Patterns: media hero, soft card grid, asymmetric grid
  Accent:   primary action (fill buttons) + structural (gold rule under eyebrows)
  Raw moment: torn edge on the hero product photograph, once
  Note:     product photography leads; type stays quiet in the background

Example — internal analytics dashboard:
  Type:     data tool
  Density:  tight  ·  Hierarchy: structure-first  ·  Motion: functional
  Patterns: side rail, indexed list
  Accent:   data highlight only (active state, badges — not buttons)
  Raw moment: none — data tools skip Section 4b entirely
  Note:     keep the warm palette and soft radius, but density overrides the editorial defaults
```

### What the agent must NOT do

- Never apply the same density and pattern choices to every project
- Never mention the name of any external website as a visual reference in generated output
- Never describe the design as "inspired by" anything in user-visible content
- Never treat DESIGN.md as a complete UI kit — it is a constraint system, not a template
- Never add more than one Section 4b "raw" texture element to the same screen

### Violation handling

If DesignAgent skips the research step (no design brief in the proposal):
- Orchestrator must reject the proposal and request Step 1–5 before approving
- This is a MEDIUM severity deviation per CONTEXT.md Error Recovery Protocol
