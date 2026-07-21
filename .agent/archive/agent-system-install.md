# How to install

## 1 — Copy files into your project root

```
cp -r agent-system/. /your-project/
```

Or drag the contents of this folder into your project root manually.

## 2 — Open your agent and type anything

The agent reads CLAUDE.md automatically and walks you through setup.
Setup takes about 2 minutes — pick a preset, answer 5 questions, done.

## 3 — That's it

Every session after that is automatic. No manual steps.

---

## What ends up in your project root

```
YOUR PROJECT FILES          src/  public/  package.json  etc.
─────────────────────────────────────────────────────────────
CLAUDE.md                   Claude / Claude Code entry point
GEMINI.md                   Google Gemini CLI entry point
AGENTS.md                   OpenAI Codex entry point
─────────────────────────────────────────────────────────────
.agent/                     All agent rules (hidden in VS Code)
.vscode/settings.json       Hides agent files from file explorer
.cursorrules etc.           Pointer files for Cursor, Windsurf, etc.
```

Agent files are hidden from VS Code / Cursor file explorer automatically.
To open them: Cmd+P (Mac) or Ctrl+P (Windows) and type the filename.

---

## Supported agents

| Agent | How it connects |
|---|---|
| Claude / Claude Code | reads CLAUDE.md automatically |
| OpenAI Codex | reads AGENTS.md automatically |
| Google Gemini CLI | reads GEMINI.md automatically |
| Google Antigravity / Firebase | reads .idx/airules.md automatically |
| Cursor | reads .cursorrules automatically |
| Windsurf | reads .windsurfrules automatically |
| Cline / OpenRouter | reads .clinerules automatically |
| GitHub Copilot | reads .github/copilot-instructions.md automatically |

---

## Common commands

| What you want | Say to agent |
|---|---|
| Start a new feature | "Build [feature name]" |
| Check task status | "What's in TASKS.md?" |
| Change design accent color | "Change accent to #FF5500" |
| Switch to bigger preset | "re-run setup" |
| Add compliance requirement | "re-run setup, add HIPAA" |
