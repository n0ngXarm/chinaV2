#!/usr/bin/env bash
# scaffold.sh — detect framework, create missing files, never overwrite existing ones
# Run from project root: bash scaffold.sh
# Or let the agent run it: "scaffold the project structure"

set -euo pipefail

AGENT_DIR=".agent"
TEMPLATE_DIR="$AGENT_DIR/templates"
DRY_RUN=false
[[ "${1:-}" == "--dry-run" ]] && DRY_RUN=true

# ── colors ─────────────────────────────────────────────────
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
GRAY='\033[0;90m'
RESET='\033[0m'

log_create() { echo -e "${GREEN}[CREATE]${RESET} $1"; }
log_skip()   { echo -e "${GRAY}[EXISTS]${RESET} $1"; }
log_info()   { echo -e "${BLUE}[INFO]  ${RESET} $1"; }
log_warn()   { echo -e "${YELLOW}[WARN]  ${RESET} $1"; }

# ── safe copy: only if destination does not exist ───────────
safe_copy() {
  local src="$1"
  local dst="$2"
  if [[ -f "$dst" ]]; then
    log_skip "$dst"
    return
  fi
  if [[ ! -f "$src" ]]; then
    log_warn "Template missing: $src"
    return
  fi
  if [[ "$DRY_RUN" == true ]]; then
    log_create "$dst (dry-run)"
    return
  fi
  mkdir -p "$(dirname "$dst")"
  cp "$src" "$dst"
  log_create "$dst"
}

# ── safe mkdir ──────────────────────────────────────────────
safe_mkdir() {
  local dir="$1"
  if [[ -d "$dir" ]]; then
    log_skip "$dir/"
    return
  fi
  if [[ "$DRY_RUN" == true ]]; then
    log_create "$dir/ (dry-run)"
    return
  fi
  mkdir -p "$dir"
  log_create "$dir/"
}

# ── framework detection ─────────────────────────────────────
detect_framework() {
  local fw="unknown"

  # PHP / Ruby (check before JS to avoid false positives)
  if [[ -f "artisan" ]] && grep -q "laravel/framework" composer.json 2>/dev/null; then
    fw="laravel"
  elif [[ -f "Gemfile" ]] && grep -q "^gem .rails" Gemfile 2>/dev/null; then
    fw="rails"
  elif [[ -f "manage.py" ]] && { grep -qi "django" requirements.txt 2>/dev/null ||
       grep -qi "django" pyproject.toml 2>/dev/null; }; then
    fw="django"
  # JavaScript / TypeScript
  elif [[ -f "svelte.config.js" || -f "svelte.config.ts" ]]; then
    fw="sveltekit"
  elif [[ -f "nuxt.config.js" || -f "nuxt.config.ts" ]]; then
    fw="nuxt"
  elif [[ -f "astro.config.mjs" || -f "astro.config.ts" || -f "astro.config.js" ]]; then
    fw="astro"
  elif [[ -f "remix.config.js" || -f "remix.config.ts" ]]; then
    fw="remix"
  elif grep -q '"@remix-run' package.json 2>/dev/null; then
    fw="remix"
  elif [[ -f "next.config.js" || -f "next.config.ts" || -f "next.config.mjs" ]]; then
    # T3 stack detection: has tRPC server directory
    if [[ -d "src/server/api" ]] || grep -q '"@trpc/server"' package.json 2>/dev/null; then
      fw="t3-stack"
    elif [[ -d "pages" ]]; then
      fw="nextjs-pages"
    else
      fw="nextjs-app"
    fi
  elif [[ -f "vite.config.js" || -f "vite.config.ts" ]]; then
    if grep -q '"react"' package.json 2>/dev/null; then
      fw="vite-react"
    elif grep -q '"express"\|"hono"' package.json 2>/dev/null; then
      fw="express-hono"
    fi
  elif grep -q '"express"\|"hono"' package.json 2>/dev/null; then
    fw="express-hono"
  fi

  echo "$fw"
}

# ── scaffold functions per framework ────────────────────────
scaffold_nextjs_app() {
  local tpl="$TEMPLATE_DIR/nextjs-app"
  log_info "Scaffolding Next.js App Router structure"

  safe_mkdir "app"
  safe_mkdir "app/(auth)/login"
  safe_mkdir "app/(auth)/register"
  safe_mkdir "app/(app)/dashboard"
  safe_mkdir "components/ui"
  safe_mkdir "components/layout"
  safe_mkdir "lib"
  safe_mkdir "hooks"
  safe_mkdir "types"
  safe_mkdir "public"
  safe_mkdir "services"

  safe_copy "$tpl/app/layout.tsx"           "app/layout.tsx"
  safe_copy "$tpl/app/globals.css"          "app/globals.css"
  safe_copy "$tpl/lib/gsap.ts"             "lib/gsap.ts"
  safe_copy "$tpl/lib/utils.ts"            "lib/utils.ts"
  safe_copy "$tpl/lib/config.ts"           "lib/config.ts"
  safe_copy "$tpl/lib/copy.ts"             "lib/copy.ts"
  safe_copy "$tpl/components/ui/Button.tsx" "components/ui/Button.tsx"
  safe_copy "$tpl/components/ui/Card.tsx"   "components/ui/Card.tsx"
  safe_copy "$tpl/components/ui/Input.tsx"  "components/ui/Input.tsx"
  safe_copy "$tpl/components/ui/Section.tsx" "components/ui/Section.tsx"
  safe_copy "$tpl/components/ui/index.ts"   "components/ui/index.ts"
  safe_copy "$tpl/components/layout/PageWrapper.tsx" "components/layout/PageWrapper.tsx"
  safe_copy "$tpl/tailwind.config.ts"      "tailwind.config.ts"

  # Stubs — create empty if missing
  for stub in \
    "app/page.tsx" \
    "app/loading.tsx" \
    "app/error.tsx" \
    "app/not-found.tsx" \
    "app/(auth)/layout.tsx" \
    "app/(auth)/login/page.tsx" \
    "app/(auth)/register/page.tsx" \
    "app/(app)/layout.tsx" \
    "app/(app)/dashboard/page.tsx" \
    "components/layout/Navbar.tsx" \
    "components/layout/Footer.tsx" \
    "components/layout/index.ts" \
    "types/index.ts" \
    "lib/validations/.gitkeep" \
    "public/.gitkeep" \
    ".env.example" \
    ".gitignore"
  do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (empty stub)"
    else
      log_skip "$stub"
    fi
  done
}

scaffold_nextjs_pages() {
  local tpl="$TEMPLATE_DIR/nextjs-app"        # reuse shared components — same "@/" alias, safe
  local pages_tpl="$TEMPLATE_DIR/nextjs-pages"
  log_info "Scaffolding Next.js Pages Router structure"

  safe_mkdir "pages/api"
  safe_mkdir "components/ui"
  safe_mkdir "components/layout"
  safe_mkdir "lib"
  safe_mkdir "hooks"
  safe_mkdir "types"
  safe_mkdir "public"
  safe_mkdir "styles"

  safe_copy "$pages_tpl/lib/gsap.ts"          "lib/gsap.ts"     # Pages Router's own copy (identical content, kept local)
  safe_copy "$tpl/lib/utils.ts"             "lib/utils.ts"
  safe_copy "$tpl/components/ui/Button.tsx"  "components/ui/Button.tsx"
  safe_copy "$tpl/components/ui/Card.tsx"    "components/ui/Card.tsx"
  safe_copy "$tpl/components/ui/Input.tsx"   "components/ui/Input.tsx"
  safe_copy "$tpl/components/ui/index.ts"    "components/ui/index.ts"
  safe_copy "$pages_tpl/pages/_app.tsx"      "pages/_app.tsx"   # Pages Router equivalent of app/layout.tsx — includes PageWrapper inline
  safe_copy "$tpl/tailwind.config.ts"       "tailwind.config.ts"

  for stub in \
    "pages/_document.tsx" \
    "pages/index.tsx" \
    "pages/404.tsx" \
    "pages/500.tsx" \
    "pages/api/health.ts" \
    "components/layout/Navbar.tsx" \
    "components/layout/Footer.tsx" \
    "styles/globals.css" \
    "types/index.ts" \
    "public/.gitkeep" \
    ".env.example" \
    ".gitignore"
  do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (empty stub)"
    else
      log_skip "$stub"
    fi
  done
}

scaffold_nuxt() {
  log_info "Scaffolding Nuxt 3 structure"
  local nuxt_tpl="$TEMPLATE_DIR/nuxt"

  safe_mkdir "layouts"
  safe_mkdir "pages"
  safe_mkdir "components/ui"
  safe_mkdir "components/layout"
  safe_mkdir "composables"
  safe_mkdir "plugins"
  safe_mkdir "server/api"
  safe_mkdir "assets/css"
  safe_mkdir "public"
  safe_mkdir "types"

  safe_copy "$TEMPLATE_DIR/nextjs-app/tailwind.config.ts" "tailwind.config.ts"   # framework-agnostic, safe to share
  safe_copy "$nuxt_tpl/components/ui/AppButton.vue"         "components/ui/AppButton.vue"
  safe_copy "$nuxt_tpl/components/ui/AppInput.vue"          "components/ui/AppInput.vue"
  safe_copy "$nuxt_tpl/components/ui/AppCard.vue"           "components/ui/AppCard.vue"
  safe_copy "$nuxt_tpl/components/layout/PageWrapper.vue"   "components/layout/PageWrapper.vue"
  safe_copy "$nuxt_tpl/composables/useGsap.ts"               "composables/useGsap.ts"
  safe_copy "$nuxt_tpl/plugins/gsap.client.ts"                "plugins/gsap.client.ts"

  for stub in \
    "app.vue" \
    "layouts/default.vue" \
    "layouts/auth.vue" \
    "pages/index.vue" \
    "pages/[...slug].vue" \
    "components/layout/AppNavbar.vue" \
    "components/layout/AppFooter.vue" \
    "server/api/health.get.ts" \
    "assets/css/main.css" \
    "types/index.d.ts" \
    "public/.gitkeep" \
    ".env.example" \
    ".gitignore"
  do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (empty stub)"
    else
      log_skip "$stub"
    fi
  done
}

scaffold_remix() {
  log_info "Scaffolding Remix structure"
  # Own template dir, NOT nextjs-app — Remix uses a "~/" import alias and an
  # SSR-guarded initGsap() pattern that differ from Next.js's "@/" + browser-
  # only gsap.ts. Copying from nextjs-app here previously shipped a Button/
  # Card/Input with a broken "@/lib/gsap" import into every Remix project.
  local tpl="$TEMPLATE_DIR/remix/app"

  safe_mkdir "app/routes"
  safe_mkdir "app/components/ui"
  safe_mkdir "app/components/layout"
  safe_mkdir "app/lib"
  safe_mkdir "app/types"
  safe_mkdir "public"

  safe_copy "$tpl/lib/gsap.ts"                        "app/lib/gsap.ts"
  safe_copy "$tpl/lib/utils.ts"                       "app/lib/utils.ts"
  safe_copy "$tpl/components/ui/Button.tsx"           "app/components/ui/Button.tsx"
  safe_copy "$tpl/components/ui/Card.tsx"             "app/components/ui/Card.tsx"
  safe_copy "$tpl/components/ui/Input.tsx"            "app/components/ui/Input.tsx"
  safe_copy "$tpl/components/ui/index.ts"             "app/components/ui/index.ts"
  safe_copy "$tpl/components/layout/PageWrapper.tsx"  "app/components/layout/PageWrapper.tsx"
  safe_copy "$TEMPLATE_DIR/nextjs-app/tailwind.config.ts" "tailwind.config.ts"   # framework-agnostic, safe to share

  for stub in \
    "app/root.tsx" \
    "app/entry.client.tsx" \
    "app/entry.server.tsx" \
    "app/globals.css" \
    "app/routes/_index.tsx" \
    "app/routes/_auth.tsx" \
    "app/routes/_auth.login.tsx" \
    "app/routes/_auth.register.tsx" \
    "app/routes/_app.tsx" \
    "app/routes/_app.dashboard.tsx" \
    "app/components/layout/Navbar.tsx" \
    "app/components/layout/Footer.tsx" \
    "app/lib/session.server.ts" \
    "app/types/index.ts" \
    "public/.gitkeep" \
    ".env.example" \
    ".gitignore"
  do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (empty stub)"
    else
      log_skip "$stub"
    fi
  done
}

scaffold_sveltekit() {
  log_info "Scaffolding SvelteKit structure"
  local svelte_tpl="$TEMPLATE_DIR/sveltekit/src/lib"

  safe_mkdir "src/routes/(auth)/login"
  safe_mkdir "src/routes/(auth)/register"
  safe_mkdir "src/routes/(app)/dashboard"
  safe_mkdir "src/lib/components/ui"
  safe_mkdir "src/lib/components/layout"
  safe_mkdir "src/params"
  safe_mkdir "static"

  safe_copy "$TEMPLATE_DIR/nextjs-app/tailwind.config.ts" "tailwind.config.ts"   # framework-agnostic, safe to share
  safe_copy "$svelte_tpl/components/ui/Button.svelte"          "src/lib/components/ui/Button.svelte"
  safe_copy "$svelte_tpl/components/ui/Input.svelte"           "src/lib/components/ui/Input.svelte"
  safe_copy "$svelte_tpl/components/ui/Card.svelte"            "src/lib/components/ui/Card.svelte"
  safe_copy "$svelte_tpl/components/ui/index.ts"               "src/lib/components/ui/index.ts"
  safe_copy "$svelte_tpl/components/layout/PageWrapper.svelte" "src/lib/components/layout/PageWrapper.svelte"
  safe_copy "$svelte_tpl/gsap.ts"                                "src/lib/gsap.ts"
  safe_copy "$svelte_tpl/utils.ts"                               "src/lib/utils.ts"

  for stub in \
    "src/app.html" \
    "src/app.css" \
    "src/app.d.ts" \
    "src/routes/+layout.svelte" \
    "src/routes/+page.svelte" \
    "src/routes/+error.svelte" \
    "src/routes/(auth)/+layout.svelte" \
    "src/routes/(auth)/login/+page.svelte" \
    "src/routes/(auth)/register/+page.svelte" \
    "src/routes/(app)/+layout.svelte" \
    "src/routes/(app)/dashboard/+page.svelte" \
    "src/lib/components/layout/Navbar.svelte" \
    "src/lib/components/layout/Footer.svelte" \
    "static/.gitkeep" \
    ".env.example" \
    ".gitignore"
  do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (empty stub)"
    else
      log_skip "$stub"
    fi
  done
}

scaffold_vite_react() {
  log_info "Scaffolding Vite + React structure"
  # Own template dir — vite-react's gsap.ts has no SSR guard (browser-only
  # build, unlike Next.js/Remix), so it must not be overwritten by a shared copy.
  local tpl="$TEMPLATE_DIR/vite-react/src"

  safe_mkdir "src/pages"
  safe_mkdir "src/components/ui"
  safe_mkdir "src/components/layout"
  safe_mkdir "src/lib"
  safe_mkdir "src/hooks"
  safe_mkdir "src/services"
  safe_mkdir "src/types"
  safe_mkdir "public"

  safe_copy "$tpl/lib/gsap.ts"                        "src/lib/gsap.ts"
  safe_copy "$tpl/lib/utils.ts"                       "src/lib/utils.ts"
  safe_copy "$tpl/components/ui/Button.tsx"           "src/components/ui/Button.tsx"
  safe_copy "$tpl/components/ui/Card.tsx"             "src/components/ui/Card.tsx"
  safe_copy "$tpl/components/ui/Input.tsx"            "src/components/ui/Input.tsx"
  safe_copy "$tpl/components/ui/index.ts"             "src/components/ui/index.ts"
  safe_copy "$tpl/components/layout/PageWrapper.tsx"  "src/components/layout/PageWrapper.tsx"
  safe_copy "$TEMPLATE_DIR/nextjs-app/tailwind.config.ts" "tailwind.config.ts"   # framework-agnostic, safe to share

  for stub in \
    "src/main.tsx" \
    "src/App.tsx" \
    "src/index.css" \
    "src/pages/Home.tsx" \
    "src/pages/NotFound.tsx" \
    "src/components/layout/Navbar.tsx" \
    "src/components/layout/Footer.tsx" \
    "src/lib/queryClient.ts" \
    "src/types/index.ts" \
    "public/.gitkeep" \
    ".env.example" \
    ".gitignore"
  do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (empty stub)"
    else
      log_skip "$stub"
    fi
  done
}

scaffold_t3_stack() {
  local tpl="$TEMPLATE_DIR/nextjs-app"
  log_info "Scaffolding T3 Stack structure"
  safe_mkdir "src/app"
  safe_mkdir "src/app/(auth)/login"
  safe_mkdir "src/app/(auth)/register"
  safe_mkdir "src/app/(app)/dashboard"
  safe_mkdir "src/components/ui"
  safe_mkdir "src/components/layout"
  safe_mkdir "src/server/api/routers"
  safe_mkdir "src/trpc"
  safe_mkdir "src/lib"
  safe_mkdir "src/types"
  safe_mkdir "public"
  safe_copy "$tpl/lib/gsap.ts" "src/lib/gsap.ts"
  safe_copy "$tpl/lib/utils.ts" "src/lib/utils.ts"
  safe_copy "$tpl/lib/config.ts" "src/lib/config.ts"
  safe_copy "$tpl/lib/copy.ts" "src/lib/copy.ts"
  # T3 is Next.js App Router underneath and shares nextjs-app's "@/" alias —
  # safe to reuse directly (unlike Remix/Vite, which have their own gsap.ts).
  safe_copy "$TEMPLATE_DIR/t3-stack/src/components/ui/Button.tsx" "src/components/ui/Button.tsx"
  safe_copy "$TEMPLATE_DIR/t3-stack/src/components/ui/Card.tsx"   "src/components/ui/Card.tsx"
  safe_copy "$TEMPLATE_DIR/t3-stack/src/components/ui/Input.tsx"  "src/components/ui/Input.tsx"
  safe_copy "$TEMPLATE_DIR/t3-stack/src/components/ui/index.ts"   "src/components/ui/index.ts"
  safe_copy "$TEMPLATE_DIR/t3-stack/src/components/layout/PageWrapper.tsx" "src/components/layout/PageWrapper.tsx"
  safe_copy "$tpl/tailwind.config.ts" "tailwind.config.ts"
  for stub in "src/app/layout.tsx" "src/app/page.tsx" "src/app/globals.css" \
    "src/server/api/routers/_app.ts" "src/server/api/root.ts" "src/server/api/trpc.ts" \
    "src/server/auth.ts" "src/server/db.ts" \
    "src/trpc/react.tsx" "src/trpc/server.ts" \
    "src/types/index.ts" "public/.gitkeep" ".env.example" ".gitignore"; do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (stub)"
    else log_skip "$stub"; fi
  done
}

scaffold_astro() {
  local tpl="$TEMPLATE_DIR/nextjs-app"
  local astro_tpl="$TEMPLATE_DIR/astro/src"
  log_info "Scaffolding Astro structure"
  safe_mkdir "src/pages"
  safe_mkdir "src/layouts"
  safe_mkdir "src/components/ui"
  safe_mkdir "src/components/layout"
  safe_mkdir "src/lib"
  safe_mkdir "src/types"
  safe_mkdir "src/styles"
  safe_mkdir "public"
  safe_copy "$astro_tpl/lib/gsap.ts" "src/lib/gsap.ts"     # Astro's guard differs from nextjs-app's — keep its own
  safe_copy "$astro_tpl/lib/utils.ts" "src/lib/utils.ts"
  safe_copy "$tpl/lib/config.ts" "src/lib/config.ts"
  safe_copy "$tpl/lib/copy.ts" "src/lib/copy.ts"
  safe_copy "$astro_tpl/components/ui/Button.astro" "src/components/ui/Button.astro"
  safe_copy "$astro_tpl/components/ui/Card.astro"   "src/components/ui/Card.astro"
  safe_copy "$astro_tpl/layouts/Page.astro"          "src/layouts/Page.astro"
  safe_copy "$tpl/tailwind.config.ts" "tailwind.config.ts"
  for stub in "src/pages/index.astro" "src/pages/404.astro" \
    "src/layouts/Base.astro" \
    "src/styles/global.css" "src/types/index.ts" \
    "public/.gitkeep" ".env.example" ".gitignore"; do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (stub)"
    else log_skip "$stub"; fi
  done
}

scaffold_express_hono() {
  local tpl="$TEMPLATE_DIR/nextjs-app"
  log_info "Scaffolding Express/Hono API structure"
  safe_mkdir "src/routes"
  safe_mkdir "src/controllers"
  safe_mkdir "src/services"
  safe_mkdir "src/middleware"
  safe_mkdir "src/lib"
  safe_mkdir "src/types"
  safe_mkdir "src/validations"
  safe_mkdir "tests/unit/services"
  safe_mkdir "tests/integration/routes"
  safe_copy "$tpl/lib/config.ts" "src/lib/config.ts"
  safe_copy "$tpl/lib/copy.ts" "src/lib/copy.ts"
  for stub in "src/index.ts" "src/routes/index.ts" \
    "src/middleware/auth.ts" "src/middleware/validate.ts" \
    "src/middleware/errorHandler.ts" "src/middleware/requestLogger.ts" \
    "src/lib/db.ts" "src/lib/logger.ts" "src/lib/jwt.ts" \
    "src/types/index.ts" ".env.example" ".gitignore"; do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (stub)"
    else log_skip "$stub"; fi
  done
}

scaffold_laravel() {
  log_info "Scaffolding Laravel structure"
  safe_mkdir "app/Http/Controllers/Api" "app/Http/Requests"
  safe_mkdir "app/Services" "app/Policies"
  safe_mkdir "tests/Unit/Services" "tests/Feature/Http"
  for stub in "app/Http/Controllers/Api/.gitkeep" \
    "app/Services/.gitkeep" "app/Policies/.gitkeep"; do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub"
    else log_skip "$stub"; fi
  done
  log_info "Run: php artisan make:controller Api/[Feature]Controller --api"
}

scaffold_django() {
  log_info "Scaffolding Django structure"
  safe_mkdir "apps" "config" "templates" "static"
  safe_mkdir "config/requirements"
  for stub in "config/__init__.py" "config/wsgi.py" "config/asgi.py" \
    "config/requirements/base.txt" "config/requirements/development.txt" \
    "config/requirements/production.txt" \
    ".env.example" ".gitignore"; do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (stub)"
    else log_skip "$stub"; fi
  done
  log_info "Run: python manage.py startapp [feature] then move to apps/"
  log_warn "IMPORTANT: Create custom User model in apps/users/ before first migration"
}

scaffold_rails() {
  log_info "Scaffolding Rails structure (API mode)"
  safe_mkdir "app/controllers/api/v1" "app/services" "app/policies" "app/serializers"
  safe_mkdir "spec/models" "spec/requests/api/v1" "spec/services" "spec/factories"
  for stub in "app/controllers/api/v1/base_controller.rb" \
    ".env.example" ".gitignore"; do
    if [[ ! -f "$stub" ]]; then
      [[ "$DRY_RUN" == false ]] && { mkdir -p "$(dirname "$stub")"; touch "$stub"; }
      log_create "$stub (stub)"
    else log_skip "$stub"; fi
  done
  log_info "Run: rails generate model [Feature] and rails db:migrate"
  log_warn "IMPORTANT: Use custom User model — do not use default Devise setup without reviewing first"
}


# ── main ────────────────────────────────────────────────────
main() {
  echo ""
  echo "  agent-system scaffold"
  echo "  ─────────────────────────────────────"
  [[ "$DRY_RUN" == true ]] && echo "  DRY RUN — no files will be written"
  echo ""

  if [[ ! -f "package.json" ]]; then
    log_warn "No package.json found. Run from project root."
    exit 1
  fi

  local fw
  fw=$(detect_framework)
  log_info "Detected framework: $fw"
  echo ""

  case "$fw" in
    nextjs-app)    scaffold_nextjs_app ;;
    nextjs-pages)  scaffold_nextjs_pages ;;
    t3-stack)      scaffold_t3_stack ;;
    nuxt)          scaffold_nuxt ;;
    astro)         scaffold_astro ;;
    remix)         scaffold_remix ;;
    sveltekit)     scaffold_sveltekit ;;
    vite-react)    scaffold_vite_react ;;
    express-hono)  scaffold_express_hono ;;
    laravel)       scaffold_laravel ;;
    django)        scaffold_django ;;
    rails)         scaffold_rails ;;
    *)
      log_warn "Framework not detected automatically."
      log_warn "Supported: nextjs-app | nextjs-pages | t3-stack | nuxt | astro | remix | sveltekit | vite-react | express-hono | laravel | django | rails"
      exit 1
      ;;
  esac

  echo ""
  echo "  ─────────────────────────────────────"
  echo -e "  ${GREEN}Scaffold complete.${RESET}"
  echo "  Next: open your agent and say 'fill in the stub files'"
  echo ""
}

# Allow explicit framework override
if [[ "${1:-}" =~ ^(nextjs-app|nextjs-pages|t3-stack|nuxt|astro|remix|sveltekit|vite-react|express-hono|laravel|django|rails)$ ]]; then
  FRAMEWORK_OVERRIDE="$1"
  log_info "Framework override: $FRAMEWORK_OVERRIDE"
  case "$FRAMEWORK_OVERRIDE" in
    nextjs-app)   scaffold_nextjs_app ;;
    nextjs-pages) scaffold_nextjs_pages ;;
    t3-stack)     scaffold_t3_stack ;;
    nuxt)         scaffold_nuxt ;;
    astro)        scaffold_astro ;;
    remix)        scaffold_remix ;;
    sveltekit)    scaffold_sveltekit ;;
    vite-react)   scaffold_vite_react ;;
    express-hono) scaffold_express_hono ;;
    laravel)      scaffold_laravel ;;
    django)       scaffold_django ;;
    rails)        scaffold_rails ;;
  esac
  echo -e "\n  ${GREEN}Done.${RESET}\n"
else
  main
fi
