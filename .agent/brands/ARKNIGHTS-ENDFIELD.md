# ARKNIGHTS-ENDFIELD.md
*Brand design spec for Arknights: Endfield e-commerce storefront.
Read this alongside DESIGN.md. This file overrides DESIGN.md only where explicitly stated.*

> **Low sample warning:** fewer than 30 visible elements were extracted from the source site.
> This spec is based on limited data. Typography scale has been refined manually.
> Audience and product surface inference confidence is low — verify before assuming
> e-commerce component patterns apply to all page types.

---

## Mission

Deliver implementation-ready, token-driven UI guidance optimized for consistency,
accessibility, and fast delivery for Arknights: Endfield's storefront — a gaming brand
with a distinct dark, technical aesthetic.

---

## Brand identity

| Field | Value |
|---|---|
| Product | Arknights: Endfield |
| URL | https://endfield.gryphline.com/en-us#home |
| Audience | Online shoppers and consumers (gaming) |
| Surface | E-commerce storefront |
| Tone | Concise · confident · implementation-focused |

---

## Style foundations

### Visual direction

`clean · functional · implementation-oriented`

Dark base with neutral greys. Minimal chroma — this is close to a monochromatic system.
Sharp edges. Typography at very small scale — the brand uses a custom typeface (`SansMedium`)
with limited size variation. Motion is minimal and fast.

### Font stack

| Token | Value |
|---|---|
| `font.family.primary` | SansMedium |
| `font.family.stack` | SansMedium (no fallback specified — must define system fallback) |
| `font.size.base` | 13.57 px |
| `font.weight.base` | 400 |
| `font.lineHeight.base` | 13.57 px (1.0 — no leading) |

> **Font fallback gap:** the source spec only names `SansMedium` with no system fallback.
> Before implementation, define a fallback stack. Suggested: `SansMedium, system-ui, sans-serif`.
> The 1.0 line-height is extremely tight and must be validated at all breakpoints.

### Typography scale

| Token | Value | Usage |
|---|---|---|
| `font.size.xs` | 7.76 px | Micro labels |
| `font.size.sm` | 13.57 px | Body / primary |

> **Scale gap:** only two type sizes were extracted. This is insufficient for a full storefront.
> DesignAgent must manually define intermediate sizes (10 px, 11 px, 12 px) using the brand's
> visual style as a guide before implementing any component beyond the most basic.

### Color palette — OKLCH-verified

*Near-monochromatic dark brand with neutral greys and white text.*

| Token | Hex | OKLCH (approx) | Role |
|---|---|---|---|
| `color.text.primary` | #eeeeee | oklch(0.94 0 0) | Primary text |
| `color.text.secondary` | #000000 | oklch(0.00 0 0) | Text on light/white surfaces |
| `color.text.tertiary` | #666666 | oklch(0.44 0 0) | Tertiary / muted labels |
| `color.surface.base` | #383838 | oklch(0.28 0 0) | Page background |
| `color.surface.raised` | #888888 | oklch(0.59 0 0) | Raised surfaces / mid-tone |
| `color.surface.strong` | #ffffff | oklch(1.00 0 0) | Strong surface / white |

**Color Guard — pre-flight checks for this palette:**
- `color.text.primary` (#eeeeee, L 0.94) on `color.surface.base` (#383838, L 0.28): L gap = 0.66 ✓ WCAG AA
- `color.text.tertiary` (#666666, L 0.44) on `color.surface.base` (#383838, L 0.28): L gap = 0.16 ✗ — this combination fails WCAG; use only for truly non-essential decorative text
- `color.text.secondary` (#000000, L 0.00) on `color.surface.raised` (#888888, L 0.59): L gap = 0.59 — verify contrast ≥ 4.5:1 before body use
- `color.text.secondary` (#000000, L 0.00) on `color.surface.strong` (#ffffff, L 1.00): L gap = 1.00 ✓ AAA

**⚠ Forbidden in this palette:**
- `color.text.tertiary` (#666666) on `color.surface.base` (#383838) as readable text — fails contrast
- Any C > 0.05 without explicit approval — this is a near-achromatic brand; introducing chroma would be a brand violation

### Spacing scale

| Token | Value |
|---|---|
| `space.1` | 11.63 px |

> **Scale gap:** only one spacing value was extracted. DesignAgent must manually derive
> a scale (multiples and fractions of 11.63 px) before implementing multi-component layouts.
> Suggested: `space.0.5 = 5.8 px`, `space.1 = 11.63 px`, `space.2 = 23.26 px`, `space.3 = 34.89 px`.

### Radius and motion tokens

| Token | Value |
|---|---|
| `radius.xs` | 2 px |
| `motion.duration.instant` | 200 ms |

> `radius.xs` (2 px) is an exception to DESIGN.md's no-radius rule. Use only for this brand.
> No other radius values are defined or permitted. Document in CONTEXT.md.
>
> Motion is limited to 200 ms (instant). No slow or deliberate animations — this brand has
> a single motion token. All GSAP animations must use `duration ≤ 0.20` for this project.

---

## Design brief (DESIGN.md §10 format)

```
Type:     commerce
Density:  tight  ·  Hierarchy: structure-first  ·  Motion: functional
Patterns: tabular row, indexed list, top rail
Accent:   minimal (near-monochromatic; no chromatic accent; white and mid-grey only)
Note:     extremely limited source data — manual spec completion required before implementation;
          color.text.tertiary fails contrast on base and must not carry meaningful content
```

---

## Accessibility

- Target: WCAG 2.2 AA
- Keyboard-first: all interactive elements must be focusable
- Focus indicator: `2px solid color.text.primary` (#eeeeee) on `surface.base` — must be visible
- **Contrast flag:** `color.text.tertiary` (#666666) on `surface.base` (#383838) fails WCAG AA — do not use for readable text
- Font fallback: `SansMedium` must have a system fallback defined before shipping

---

## Component density reference

| Component | Count on page | Notes |
|---|---|---|
| Buttons | 35 | Single type extracted — full variant set must be designed from brand aesthetic |

> Low component variety in source data. DesignAgent must propose full component coverage
> (cards, inputs, navigation, links) before beginning implementation. Raise as a proposal
> — do not invent patterns that contradict the brand's visual minimalism.

---

## Rules: Do

- Use semantic tokens from this file in every component
- Define all 7 states for every component: default · hover · focus-visible · active · disabled · loading · error
- Complete the spacing scale manually before implementing layout components
- Define a font fallback stack before shipping
- Write testable accessibility acceptance criteria

## Rules: Do not

- Do not use `color.text.tertiary` on `color.surface.base` for any readable content
- Do not introduce chromatic colors (C > 0.05) without explicit approval
- Do not apply radius values other than `radius.xs` (2 px) and `rounded-full`
- Do not ship with a single-token spacing scale — derive the full scale first
- Do not ship with `SansMedium` alone — define system fallbacks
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
- color.text.tertiary on surface.base: [flag — confirm not used for readable text]

### Spec gaps resolved before building
- [ ] Font fallback defined
- [ ] Spacing scale derived
- [ ] Typography scale intermediate sizes defined

### Governance
- Hard constraints: [status]
- Quality gates: [list]

Type yes to proceed, or state what to change.
```

**Do not create any file before receiving an explicit yes.**
