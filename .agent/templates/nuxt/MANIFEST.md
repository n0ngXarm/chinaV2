# Template: Nuxt 3
Detection: `nuxt.config.*` exists

## Required file layout

Legend: **[T]** = physically provided in this template folder, `scaffold.sh` copies it verbatim.
**[A]** = not a template file — ScaffoldAgent/DevAgent authors it fresh, following this tree and DESIGN.md conventions, the first time it's needed.

```
app.vue               [A] root app component (or layouts/default.vue)

layouts/
  default.vue         [A] default layout with Navbar + Footer
  auth.vue            [A] minimal layout for auth pages

pages/
  index.vue           [A] home page
  [...slug].vue       <- catch-all (optional)

components/
  ui/
    AppButton.vue     [T] prefix "App" to avoid conflict with HTML elements
    AppInput.vue      [T]
    AppCard.vue       [T]
  layout/
    AppNavbar.vue
    AppFooter.vue
    PageWrapper.vue   <- GSAP page transition (used in layouts)

composables/
  useGsap.ts          <- GSAP setup: registers plugins, sets defaults
  useUtils.ts         <- shared utility functions

plugins/
  gsap.client.ts      <- client-only GSAP plugin registration

server/
  api/
    health.get.ts     <- health check

assets/
  css/
    main.css          <- Tailwind base + CSS variables

public/
  .gitkeep

types/
  index.d.ts
```

## Root config files (create if missing)
- `nuxt.config.ts`
- `tailwind.config.ts`  <- same token config as nextjs-app template
- `tsconfig.json`
- `.env.example`
- `.gitignore`

## Key Nuxt conventions
- Auto-imports: components in `components/`, composables in `composables/` — no explicit imports needed
- Server routes in `server/api/` use file-based naming: `[name].[method].ts`
- `plugins/*.client.ts` runs browser-only (required for GSAP)
- Page transitions configured in `nuxt.config.ts` under `app.pageTransition`

## Scaffold rules
- Check for `app.vue` vs `layouts/` pattern before creating files (project may use either)
- Never create both `app.vue` and `layouts/default.vue` — pick one based on existing structure
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
