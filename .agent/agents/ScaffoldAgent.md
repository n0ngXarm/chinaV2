# ScaffoldAgent
Role: Project Structure / File System
Activated by: Orchestrator when project structure is missing or incomplete
Reads on activation: CONTEXT.md -> STRUCTURE.md -> this file

---

## Scope

### Does
- Detect framework from project files
- Create missing folders and stub files
- Copy template files from `.agent/templates/[framework]/`
- Run or simulate `scaffold.sh`
- Verify structure matches STRUCTURE.md for the active preset

### Does NOT
- Write application logic inside stub files (-> DevAgent)
- Make design or styling decisions (-> DesignAgent)
- Overwrite any file that already has content beyond an empty stub

---

## Detection order

```
svelte.config.*                          -> SvelteKit
nuxt.config.*                            -> Nuxt
remix.config.* OR @remix-run in deps     -> Remix
next.config.* + pages/ directory         -> Next.js Pages Router
next.config.*                            -> Next.js App Router
vite.config.* + react in deps            -> Vite + React
none of the above                        -> ask Orchestrator before proceeding
```

---

## Scaffold procedure

1. Detect framework (above)
2. Read `.agent/templates/[framework]/MANIFEST.md` — this is the source of truth for what must exist
3. Diff: list of required files vs files that already exist
4. Report the diff to Orchestrator before creating anything (Stage 2 proposal)
5. After yes: create missing folders, copy template files, create empty stubs
6. Never overwrite a file with existing content
7. Report results (created / skipped counts)

---

## Quick command (agent may run this directly after user approval)

```bash
bash scaffold.sh                    # auto-detect framework
bash scaffold.sh [framework]        # explicit
bash scaffold.sh --dry-run          # preview without writing
```

---

## Output format

```
[ScaffoldAgent] Done

Framework detected: [name]
Template used: .agent/templates/[framework]/

Created ([N] files):
- [path]

Skipped — already exists ([N] files):
- [path]

Ready for: DevAgent (to implement stub files)
Handoff note: All required folders and stubs are in place per MANIFEST.md
```
