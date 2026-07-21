# CLAUDE-COMMUNITY.md
*Brand design spec for Claude Community — claude.com/community marketing site.
Read this alongside DESIGN.md. This file overrides DESIGN.md only where explicitly stated.*

---

## Mission

Deliver implementation-ready, token-driven UI guidance optimized for consistency,
accessibility, and fast delivery for Claude Community — a marketing site targeting
buyers, teams, and decision-makers.

---

## Brand identity

| Field | Value |
|---|---|
| Product | Community (Claude Community) |
| URL | https://claude.com/community |
| Audience | Buyers, teams, and decision-makers |
| Surface | Marketing site |
| Tone | Concise · confident · implementation-focused |

---

## Style foundations

### Visual direction

`clean · functional · implementation-oriented`

Dark base marketing surface. Large typography scale — this site uses display-scale headings
at 50 px. Dense link and button count requires careful state coverage. Open density with
expressive motion.

### Font stack

| Token | Value |
|---|---|
| `font.family.primary` | Anthropic Sans |
| `font.family.stack` | Anthropic Sans, Arial, sans-serif |
| `font.size.base` | 19.92 px |
| `font.weight.base` | 400 |
| `font.lineHeight.base` | 31.87 px (1.6) |

### Typography scale

| Token | Value | Usage |
|---|---|---|
| `font.size.xs` | 12 px | Metadata, tags |
| `font.size.sm` | 15 px | Secondary info, captions |
| `font.size.md` | 17 px | Small body |
| `font.size.lg` | 18.76 px | Body secondary |
| `font.size.xl` | 19.92 px | Body primary (base) |
| `font.size.2xl` | 22.76 px | Lead / subheading |
| `font.size.3xl` | 24.6 px | Section headers |
| `font.size.4xl` | 50.57 px | Display / hero title |

> The jump from `font.size.3xl` (24.6 px) to `font.size.4xl` (50.57 px) is significant.
> Intermediate heading levels (H2, H3) must use `font.size.3xl` and `font.size.2xl` —
> never scale linearly toward `font.size.4xl` for content headings.
> `font.size.4xl` is hero display only.

### Color palette — OKLCH-verified

*Dark base marketing brand aligned with Anthropic visual identity.*

| Token | Hex | OKLCH (approx) | Role |
|---|---|---|---|
| `color.text.primary` | #faf9f5 | oklch(0.98 0.01 88) | Primary text |
| `color.text.secondary` | #87867f | oklch(0.57 0.01 75) | Secondary / muted |
| `color.text.tertiary` | #9c9a92 | oklch(0.64 0.01 75) | Tertiary labels |
| `color.text.inverse` | #b0aea5 | oklch(0.72 0.01 74) | Inverse text |
| `color.surface.base` | #000000 | oklch(0.00 0 0) | Page background |
| `color.surface.muted` | #141413 | oklch(0.10 0.01 60) | Muted surface |
| `color.surface.raised` | #1f1e1d | oklch(0.15 0.01 60) | Raised surface (cards) |

**Color Guard — pre-flight checks for this palette:**
- `color.text.primary` (#faf9f5, L 0.98) on `surface.base` (#000000, L 0.00): L gap = 0.98 ✓ AAA
- `color.text.secondary` (#87867f, L 0.57) on `surface.base`: L gap = 0.57 — verify ≥ 4.5:1; borderline for body text
- `color.text.tertiary` (#9c9a92, L 0.64) on `surface.base`: L gap = 0.64 — check ratio; use only for non-critical labels
- `color.text.secondary` on `surface.raised` (#1f1e1d, L 0.15): L gap = 0.42 — likely fails; verify before use
- `color.text.inverse` (#b0aea5, L 0.72) on `surface.base`: this is a lighter grey on black — ✓ sufficient for large text

**⚠ Rule for text-on-surface.raised:**
Text on `surface.raised` (#1f1e1d) must use `color.text.primary` (#faf9f5) only.
`color.text.secondary` and `color.text.tertiary` must be verified against `surface.raised`
before use as readable text — they may fail contrast on this raised surface.

### Spacing scale

| Token | Value |
|---|---|
| `space.1` | 1.6 px |
| `space.2` | 4 px |
| `space.3` | 4.69 px |
| `space.4` | 8 px |
| `space.5` | 9.6 px |
| `space.6` | 12 px |
| `space.7` | 16 px |
| `space.8` | 16.8 px |

### Radius and motion tokens

| Token | Value |
|---|---|
| `radius.xs` | 6 px |
| `radius.sm` | 7.5 px |
| `radius.md` | 8 px |
| `radius.lg` | 8.5 px |
| `radius.xl` | 12 px |
| `radius.2xl` | 23.37 px |
| `motion.duration.instant` | 150 ms |
| `motion.duration.fast` | 300 ms |

> **Radius exception:** this brand uses a full radius scale — a significant override of
> DESIGN.md's "no border-radius except rounded-full" principle. This is an approved brand
> exception. Document in CONTEXT.md. Never apply these radius values to other projects.
>
> **Motion:** `motion.duration.instant` (150 ms) maps to DESIGN.md's "Fast" (0.25 s)
> and `motion.duration.fast` (300 ms) maps to "Deliberate" (0.6 s). Both are shorter than
> the system defaults — use these brand-specific values in all GSAP calls for this project.

---

## Design brief (DESIGN.md §10 format)

```
Type:     marketing
Density:  open  ·  Hierarchy: typography-first  ·  Motion: expressive
Patterns: typographic hero, asymmetric grid, card-free list
Accent:   minimal (no chromatic accent defined in palette — use text.primary for CTAs)
Note:     highest component density in the brand set (234 links + 220 buttons);
          full 7-state coverage is non-negotiable; radius scale overrides system default;
          color.text.secondary borderline on raised surface — verify before body use
```

---

## Accessibility

- Target: WCAG 2.2 AA
- Keyboard-first: 220 buttons and 234 links — every single one must be keyboard-operable
- Focus indicator: `outline: 2px solid color.text.primary` (#faf9f5) at `outline-offset: 2px` — never hidden
- **Contrast check required:** `color.text.secondary` and `color.text.tertiary` must be verified against `surface.raised` before use as body text
- Navigation: 15 navigation elements — test full keyboard tab order across all nav items

---

## Component density reference

| Component | Count on page | Notes |
|---|---|---|
| Links | 234 | Highest density in brand set — every link must have descriptive accessible text |
| Buttons | 220 | Full 7-state set is mandatory; no exceptions |
| Lists | 49 | Semantic `<ul>` / `<ol>` required |
| Cards | 19 | Use `radius.xl` (12 px) for card containers |
| Navigation | 15 | Multiple nav regions — use `<nav aria-label="">` to differentiate |
| Inputs | 5 | Full state set including error and loading |

> With 454 interactive elements (links + buttons), this is the most interaction-dense
> brand in the set. State coverage is the highest-risk area — do not ship without
> verifying all 7 states on every interactive element type.

---

## Rules: Do

- Use semantic tokens from this file in every component
- Define all 7 states: default · hover · focus-visible · active · disabled · loading · error
- Specify responsive behavior — hero section at 50.57 px must reflow gracefully on mobile
- Document keyboard, pointer, and touch behavior for every interactive component
- Write testable accessibility acceptance criteria

## Rules: Do not

- Do not allow low-contrast text or hidden focus indicators
- Do not apply `color.text.secondary` or `color.text.tertiary` on `surface.raised` without contrast verification
- Do not use `font.size.4xl` (50.57 px) for anything below hero / display level
- Do not introduce spacing or typography exceptions outside this scale
- Do not ship component guidance without explicit state rules for all 7 states
- Do not use radius values from this brand in other projects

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
- color.text.secondary on surface.raised: [verify ratio before confirming]

### Governance
- Hard constraints: [status]
- Quality gates: [list]

Type yes to proceed, or state what to change.
```

**Do not create any file before receiving an explicit yes.**
