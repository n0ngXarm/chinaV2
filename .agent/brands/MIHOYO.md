# MIHOYO.md
*Brand design spec for miHoYo e-commerce storefront.
Read this alongside DESIGN.md. This file overrides DESIGN.md only where explicitly stated.*

---

## Mission

Deliver implementation-ready, token-driven UI guidance optimized for consistency,
accessibility, and fast delivery for miHoYo's online storefront serving online shoppers
and consumers.

---

## Brand identity

| Field | Value |
|---|---|
| Product | miHoYo |
| URL | https://www.mihoyo.com/en/ |
| Audience | Online shoppers and consumers |
| Surface | E-commerce storefront |
| Tone | Concise · confident · implementation-focused |

---

## Style foundations

### Visual direction

`clean · functional · implementation-oriented`

Structure-first. Typography weight and scale carry hierarchy. No decorative motion.
Light surface base — this brand is the only case in this system that uses a light-mode palette.

### Font stack

| Token | Value |
|---|---|
| `font.family.primary` | Microsoft YaHei |
| `font.family.stack` | Microsoft YaHei, 微软雅黑, MicrosoftJhengHei, PingFang, MingLiu, sans-serif |
| `font.size.base` | 15.51 px |
| `font.weight.base` | 400 |
| `font.lineHeight.base` | normal |

> **CJK note:** `max-w-prose` (65ch) is unreliable for CJK scripts. Use `max-w-prose-th`
> (42 rem) from DESIGN.md Section 2 as the column constraint for Chinese/Japanese/Korean
> body text. Preview at the narrowest breakpoint before shipping.

### Typography scale

| Token | Value | Usage |
|---|---|---|
| `font.size.xs` | 7.76 px | Micro labels (use sparingly — below 8 px is risky at AA) |
| `font.size.sm` | 9.05 px | Secondary labels |
| `font.size.md` | 10.34 px | Small body |
| `font.size.lg` | 10.99 px | Body secondary |
| `font.size.xl` | 12.93 px | Body primary |
| `font.size.2xl` | 14 px | Lead / subheading |
| `font.size.3xl` | 15.51 px | Section headers |
| `font.size.4xl` | 18.1 px | Page titles |

> **Accessibility flag:** `font.size.xs` (7.76 px) and `font.size.sm` (9.05 px) are below
> the WCAG recommended minimum of 9 px for small text. These sizes must only be used
> for decorative or non-essential labels. Any meaningful text at these sizes must pass
> a manual legibility check before shipping.

### Color palette — OKLCH-verified

*This is a light-surface brand. DESIGN.md Section 1b Color Guard thresholds reverse:
foreground must have L < 0.45 on light backgrounds (L > 0.6).*

| Token | Hex | OKLCH (approx) | Role |
|---|---|---|---|
| `color.text.primary` | #3d424d | oklch(0.32 0.02 258) | Primary text on light surface |
| `color.text.tertiary` | #676b73 | oklch(0.46 0.01 255) | Tertiary / muted labels |
| `color.text.inverse` | #ffffff | oklch(1.00 0 0) | Text on dark surfaces |
| `color.surface.base` | #000000 | oklch(0.00 0 0) | Dark base (navigation / overlays) |
| `color.surface.raised` | #f0f3fc | oklch(0.97 0.02 258) | Light raised surface (main bg) |
| `color.surface.strong` | #3d3d3d | oklch(0.29 0 0) | Strong surface (dark panels) |

**Color Guard — pre-flight checks for this palette:**
- `color.text.primary` (#3d424d, L 0.32) on `color.surface.raised` (#f0f3fc, L 0.97): L gap = 0.65 ✓ WCAG AA
- `color.text.tertiary` (#676b73, L 0.46) on `color.surface.raised`: L gap = 0.51 — verify contrast ratio ≥ 4.5:1; borderline, confirm before body text use
- `color.text.inverse` (#ffffff, L 1.00) on `color.surface.base` (#000000, L 0.00): L gap = 1.00 ✓ AAA
- `color.text.inverse` (#ffffff, L 1.00) on `color.surface.strong` (#3d3d3d, L 0.29): L gap = 0.71 ✓ AA

### Spacing scale

| Token | Value |
|---|---|
| `space.1` | 2 px |
| `space.2` | 5 px |
| `space.3` | 6.46 px |
| `space.4` | 8 px |
| `space.5` | 8.4 px |
| `space.6` | 9.05 px |
| `space.7` | 9.69 px |
| `space.8` | 12.93 px |

### Radius and motion tokens

| Token | Value |
|---|---|
| `radius.xs` | 3.88 px |
| `motion.duration.instant` | 300 ms |
| `motion.duration.fast` | 400 ms |
| `motion.duration.normal` | 500 ms |
| `motion.duration.slow` | 700 ms |
| `motion.duration.slower` | 800 ms |
| `motion.duration.step6` | 1500 ms |

> **GSAP mapping:** these durations override DESIGN.md Section 4 defaults for this brand.
> `motion.duration.normal` at 500 ms is significantly slower than the system default (0.4 s).
> Use `motion.duration.instant` (300 ms) as the practical baseline for hover/state feedback.
> `motion.duration.step6` (1500 ms) is for branded animation sequences only — not UI state changes.

---

## Design brief (DESIGN.md §10 format)

```
Type:     commerce
Density:  balanced  ·  Hierarchy: structure-first  ·  Motion: functional
Patterns: card-free list, fixed-column grid, top rail
Accent:   minimal (focus ring only on light surface; surface.base for navigation chrome)
Note:     light-surface brand; CJK font stack requires max-w-prose-th for body columns;
          sub-9px type sizes require manual legibility sign-off
```

---

## Accessibility

- Target: WCAG 2.2 AA
- Keyboard-first: all interactive elements must be focusable
- Focus indicator: must be visible on both light (`surface.raised`) and dark (`surface.base`) backgrounds
- Contrast: `color.text.tertiary` is borderline on `surface.raised` — verify ratio before use as body text
- CJK text: always use `max-w-prose-th` (42 rem) for body copy columns; never `max-w-prose` (65ch)

---

## Component density reference

| Component | Count on page | Notes |
|---|---|---|
| Cards | 76 | Fixed-column grid; border-defined; `radius.xs` (3.88 px) — this brand uses the system's rare radius exception |
| Links | 15 | Must be descriptive; no "click here" |
| Navigation | 8 | Multi-level; top rail pattern; verify focus order |

> This brand uses `radius.xs` (3.88 px). This is an explicit override of DESIGN.md's
> "no border-radius except rounded-full" rule — approved for this brand only.
> Document this exception in CONTEXT.md if implementing.

---

## Rules: Do

- Use semantic tokens from this file in every component
- Define all 7 states: default · hover · focus-visible · active · disabled · loading · error
- Specify responsive and edge-case handling — especially overflow for CJK text
- Document keyboard, pointer, and touch behavior
- Write testable accessibility acceptance criteria

## Rules: Do not

- Do not allow low-contrast text or hidden focus indicators on either surface type
- Do not use `max-w-prose` (65ch) for CJK body text
- Do not apply `font.size.xs` or `font.size.sm` to meaningful readable content without sign-off
- Do not introduce radius values other than `radius.xs` and `rounded-full`
- Do not ship component guidance without explicit state rules

---

## Quality gates

| Rule type | Modal word |
|---|---|
| Non-negotiable | **must** |
| Recommended | **should** |
| Accessibility | **must** + testable criterion |

Teams **must** prefer system consistency over local visual exceptions.

---

## Confirmation protocol

```
## Ready to build — please confirm

### Will create / modify
- [component] — [purpose]

### Color Guard check
- [token pairings used] — [pass / flag]

### Governance
- Hard constraints: [status]
- Quality gates: [list]

Type yes to proceed, or state what to change.
```

**Do not create any file before receiving an explicit yes.**
