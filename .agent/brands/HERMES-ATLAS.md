# HERMES-ATLAS.md
*Brand design spec for Hermes Atlas — community map of Hermes Agent (180+ tools).
Read this alongside DESIGN.md. This file overrides DESIGN.md only where explicitly stated.*

---

## Mission

Deliver implementation-ready, token-driven UI guidance optimized for consistency,
accessibility, and fast delivery across an e-commerce storefront surface.

---

## Brand identity

| Field | Value |
|---|---|
| Product | Hermes Atlas — community map of Hermes Agent (180+ tools) |
| URL | https://hermesatlas.com/ |
| Audience | Developers and technical teams |
| Surface | E-commerce storefront |
| Tone | Concise · confident · implementation-focused |

> **Extraction note:** Audience and product surface confidence is low — verify brand
> context before applying component density assumptions to new page types.

---

## Style foundations

### Visual direction

`structured · tokenized · content-first`

Typography leads hierarchy. Grid structure is always visible. Accent is used sparingly —
structural role only (borders and section lines; not filled buttons or large surfaces).

### Font stack

| Token | Value |
|---|---|
| `font.family.primary` | Space Grotesk |
| `font.family.stack` | Space Grotesk, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif |
| `font.size.base` | 16 px |
| `font.weight.base` | 400 |
| `font.lineHeight.base` | 23.2 px (1.45) |

### Typography scale

| Token | Value | Usage |
|---|---|---|
| `font.size.xs` | 10 px | Metadata, tags |
| `font.size.sm` | 11 px | Secondary info, captions |
| `font.size.md` | 12 px | Small body |
| `font.size.lg` | 13 px | Body secondary |
| `font.size.xl` | 14 px | Body primary |
| `font.size.2xl` | 15 px | Lead text |
| `font.size.3xl` | 16 px | Section headers |
| `font.size.4xl` | 20 px | Page titles |

> This scale is dense. Agents must not upsize tokens — the storefront is information-heavy
> and follows `tight` density from DESIGN.md Section 10 Step 2.

### Color palette — OKLCH-verified

*Overrides DESIGN.md Section 1 defaults. Color Guard rules from DESIGN.md Section 1b still apply.*

| Token | Hex | OKLCH (approx) | Role |
|---|---|---|---|
| `color.text.primary` | #e8e3d6 | oklch(0.91 0.01 74) | Primary text |
| `color.text.secondary` | #8a8378 | oklch(0.56 0.01 66) | Secondary / muted text |
| `color.text.tertiary` | #b8b1a0 | oklch(0.73 0.01 68) | Tertiary labels |
| `color.text.inverse` | #807a6e | oklch(0.52 0.01 64) | Inverse text |
| `color.surface.base` | #000000 | oklch(0.00 0 0) | Page background |
| `color.surface.muted` | #0e0d0b | oklch(0.08 0 50) | Muted surface |
| `color.surface.raised` | #d49a4f | oklch(0.70 0.10 60) | Raised / accent surface |
| `color.surface.strong` | #15130f | oklch(0.11 0.01 60) | Strong surface |
| `color.border.default` | #2a2620 (bottom) / #e8e3d6 (top/sides) | — | Directional border |

**Color Guard — pre-flight checks for this palette:**
- `color.text.primary` (#e8e3d6, L 0.91) on `color.surface.base` (#000000, L 0.00): L gap = 0.91 ✓ WCAG AAA
- `color.text.secondary` (#8a8378, L 0.56) on `color.surface.base`: L gap = 0.56 — verify ratio ≥ 4.5:1 before use as body text
- `color.surface.raised` (#d49a4f, L 0.70): text on this surface must have L < 0.30 — use `color.surface.base` (#000000) as text
- Accent role: `color.surface.raised` acts as the accent in this brand — structural only

### Spacing scale

| Token | Value |
|---|---|
| `space.1` | 1 px |
| `space.2` | 2 px |
| `space.3` | 3 px |
| `space.4` | 4 px |
| `space.5` | 8 px |
| `space.6` | 10 px |
| `space.7` | 11 px |
| `space.8` | 12 px |

> The upper bound of this spacing scale is 12 px. No component may introduce padding or
> gap beyond `space.8` without explicit approval. Dense spacing is a brand constraint, not
> a shortcut.

### Motion tokens

| Token | Value |
|---|---|
| `motion.duration.instant` | 120 ms |
| `motion.duration.fast` | 150 ms |
| `motion.duration.normal` | 200 ms |

All motion must use GSAP per DESIGN.md Section 4. No CSS `transition-*` on interactive elements.
GSAP durations must map to the values above — do not use DESIGN.md default durations (0.4 s) for
this brand; 200 ms is the ceiling.

---

## Design brief (DESIGN.md §10 format)

```
Type:     commerce
Density:  tight  ·  Hierarchy: structure-first  ·  Motion: functional
Patterns: tabular row, indexed list, top rail
Accent:   structural (surface.raised for borders/dividers — not filled CTA buttons)
Note:     developer audience expects information density; no decorative motion;
          accent (#d49a4f warm gold) must use dark text on raised surfaces
```

---

## Accessibility

- Target: WCAG 2.2 AA
- Keyboard-first: all interactive elements must be focusable, operable without pointer
- Focus indicator: `outline: 2px solid color.text.primary` at `outline-offset: 2px` — never hidden
- Contrast: see Color Guard table above — verify `color.text.secondary` before body text use

---

## Component density reference

| Component | Count on page | Notes |
|---|---|---|
| Links | 212 | Must use semantic `<a>` with descriptive text — no "click here" |
| Buttons | 8 | Primary: `surface.raised` fill + dark text; secondary: outline |
| Cards | 8 | Border-defined, no shadow; sharp corners (`border-radius: 0`) |
| Inputs | 5 | Full state set required: default, focus, error, disabled |
| Navigation | 2 | Top rail pattern; one primary, one secondary |

---

## Rules: Do

- Use semantic tokens from this file — not raw hex values — in every component
- Define all 7 states: default · hover · focus-visible · active · disabled · loading · error
- Specify responsive and edge-case handling for every component
- Document keyboard, pointer, and touch behavior for interactive components
- Write testable accessibility acceptance criteria

## Rules: Do not

- Do not allow low-contrast text or hidden focus indicators
- Do not introduce one-off spacing or typography exceptions outside the scale above
- Do not use ambiguous labels or non-descriptive action text
- Do not ship component guidance without explicit state rules

---

## Guideline authoring workflow

1. Restate design intent in one sentence
2. Define foundations and semantic tokens (reference this file + DESIGN.md)
3. Define component anatomy, variants, interactions, and state behavior
4. Add accessibility acceptance criteria with pass / fail checks
5. Add anti-patterns, migration notes, and edge-case handling
6. End with QA checklist

---

## Required output structure

Every component spec must include:

1. Context and goals
2. Design tokens and foundations (from this file)
3. Component-level rules — anatomy · variants · states · responsive behavior
4. Accessibility requirements with testable acceptance criteria
5. Content and tone standards with examples
6. Anti-patterns and prohibited implementations
7. QA checklist

---

## Quality gates

| Rule type | Modal word |
|---|---|
| Non-negotiable | **must** |
| Recommended | **should** |
| Accessibility | **must** + testable criterion |

Teams **must** prefer system consistency over local visual exceptions.
Any deviation from this file requires explicit approval and a CONTEXT.md update.

---

## Confirmation protocol

When DesignAgent proposes work based on this spec:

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
