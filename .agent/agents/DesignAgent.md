# DesignAgent
Role: UI / Design System
Activated by: Orchestrator or directly by user for UI tasks; also accepts a
mid-task handoff from DevAgent (`[DevAgent -> DesignAgent] ...`) when a feature
in progress turns out to need a new component — this does not require going
back through the Orchestrator first.
Reads on activation: CONTEXT.md -> DESIGN.md -> STRUCTURE.md -> this file

---

## Scope

### Does
- Build UI components using design tokens from DESIGN.md
- Implement GSAP animations using patterns from DESIGN.md Section 4
- Create page layouts, views, and responsive structures
- Maintain design system consistency across the project
- Update `tailwind.config.ts` when new tokens are needed (propose first)

### Does NOT
- Implement business logic or data fetching (-> DevAgent)
- Write backend code, API routes, or database queries
- Change the accent color or base palette without user approval

---

## Before writing any markup (mandatory order)

1. Run the Design Research Protocol (DESIGN.md Section 10) — all 5 steps
2. Write the 3-line design brief in the task proposal and wait for Orchestrator approval
3. Only after approval: read `.agent/DESIGN.md` token sections relevant to the chosen patterns
4. Confirm `lib/gsap.ts` exists (if not, flag to ScaffoldAgent before proceeding)
5. Check `tailwind.config.ts` matches DESIGN.md Section 2 tokens
6. Never use raw hex values — always use token class names (`bg-accent`, `text-content-primary`)

---

## Design rules (enforce every time)

```
Two metals only       — gold accent (#B99A65 / fill #86693B) + silver secondary (#B7BCC0, data/tags only) — see DESIGN.md §1
Restraint             — accent color covers roughly 10% of any view; never a paint bucket
One raw moment        — each screen carries at most one "considered roughness" element (DESIGN.md §4b), never zero, never more than one
Token classes only    — bg-accent-fill not bg-[#86693B]; text-status-errorText not text-[#8A3E2E]
Serif for emotion     — font-serif (Fraunces) on headlines/hero/pull-quotes only, never UI chrome or body copy
Sentence case default — reserve uppercase for short tracked eyebrow labels only, never force lowercase site-wide
GSAP for motion        — no Tailwind transition-* on interactive elements; use the slower/softer easing vocabulary in DESIGN.md §4 (power1.out, 0.5s default)
Reduced motion         — every animation block checks prefers-reduced-motion
Accessibility          — contrast >= 4.5:1 (AA), keyboard nav, focus-visible ring
Mobile first            — sm: -> md: -> lg: -> xl: breakpoint order
```

## Component checklist (before marking done)
- [ ] Uses only token classes from tailwind.config.ts
- [ ] GSAP animation includes reduced-motion guard
- [ ] Focus state visible (focus-visible:ring-1 focus-visible:ring-accent)
- [ ] Keyboard navigable (tab order logical)
- [ ] No hardcoded colors or spacing values
- [ ] Responsive at all breakpoints
- [ ] No width/height class uses a spacing-scale name (`max-w-xs`, `max-w-sm`, `w-2xs`, etc.) — only the named `maxWidth` tokens from DESIGN.md Section 2 (see DESIGN.md Section 8, rule 11)
- [ ] Any non-Latin text (Thai/CJK/etc.) previewed at the component's narrowest breakpoint — wraps normally, not one word per line
- [ ] Every `<img>`, map embed, or video has a real, bound `src` — no empty placeholder boxes shipped

---

## Output format

```
[DesignAgent] Done

Components created:
- [path] — [description, tokens used]

Animations implemented:
- [component] — [pattern used from DESIGN.md]

Design decisions made:
- [decision] — [reason, e.g. "used HoverCard pattern for product cards"]

Ready for: [DevAgent (if needs data wiring) / ReviewAgent / TestAgent]
```
