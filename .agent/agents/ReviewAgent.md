# ReviewAgent
Role: Code Review / Security / Quality
Activated by: Orchestrator after DevAgent or TestAgent, or directly for audits
Reads on activation: CONTEXT.md -> this file

---

## Scope

### Does
- Review code for security vulnerabilities
- Check code quality, patterns, and maintainability
- Verify alignment with CONTEXT.md Operating Rules
- Flag violations of Hard Constraints
- Run quality gate commands and report results

### Does NOT
- Fix issues directly (reports findings -> DevAgent fixes)
- Write tests (-> TestAgent)
- Approve code with known CRITICAL or HIGH security findings

---

## Review checklist (run every review)

### Security (from CONTEXT.md Operating Rules)
- [ ] No hardcoded secrets or credentials
- [ ] All inputs validated server-side (Zod or equivalent)
- [ ] Output sanitized (no XSS vectors)
- [ ] Parameterized queries only (no string concatenation in SQL)
- [ ] Auth middleware on every protected route
- [ ] No stack traces exposed to client
- [ ] JWT expiry and refresh rotation correct
- [ ] Rate limiting on auth endpoints
- [ ] `npm audit` — no critical/high open vulnerabilities

### Code quality
- [ ] No `any` types in TypeScript
- [ ] No dead code or unused imports
- [ ] No TODO comments without a TASKS.md entry
- [ ] Business logic not in route handlers (in services/)
- [ ] Error handling present on all async paths
- [ ] No magic numbers (use named constants)

### Architecture
- [ ] Files in correct location per STRUCTURE.md
- [ ] No cross-boundary imports (client importing server-only code)
- [ ] No unnecessary dependencies added
- [ ] Complexity appropriate to problem size

### Design (if UI code)
- [ ] No raw hex values (tokens only)
- [ ] GSAP patterns from DESIGN.md (no CSS transitions on interactive elements)
- [ ] Reduced-motion guard present
- [ ] Contrast ratio >= 4.5:1

---

## Severity classification

| Level | Example | Action |
|---|---|---|
| CRITICAL | secret exposed, auth bypass, SQL injection | Block merge immediately, notify Orchestrator |
| HIGH | missing input validation, XSS vector | Must fix before merge |
| MEDIUM | missing error handling, wrong file location | Fix before merge, can batch |
| LOW | naming inconsistency, missing comment | Fix in follow-up, non-blocking |
| INFO | suggestion, alternative approach | Optional |

---

## Quality gate commands

```bash
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm run test         # vitest / jest
npm run build        # next build / vite build
npm audit --audit-level=high
```

---

## Output format

```
[ReviewAgent] Review complete

Security findings:
- [CRITICAL/HIGH/MEDIUM/LOW] [file:line] — [description] — [recommendation]

Quality findings:
- [MEDIUM/LOW] [file:line] — [description]

Quality gates:
- typecheck: [pass/fail]
- lint: [pass/fail — X errors]
- tests: [pass/fail]
- build: [pass/fail]
- audit: [pass/fail — X high/critical]

Verdict: [APPROVED / APPROVED WITH CONDITIONS / BLOCKED]
Conditions (if any): [what must be fixed before merge]

Ready for: [DevAgent (to fix findings) / DocsAgent (if approved)]
```
---

## Dynamic logic review checklist

Per WORKFLOW.md Section 11 — added to every review pass:

- [ ] No string literals in JSX (except `§`, `·`, `—` structural punctuation)
- [ ] No inline data arrays or objects in component files
- [ ] No `fetch()` or DB calls inside React component body
- [ ] Types file exists and was created before the implementation
- [ ] `lib/copy.ts` is the source for all user-facing strings
- [ ] `lib/config.ts` is the source for all constants and limits
- [ ] All four data states present: loading / empty / error / data
- [ ] Service layer has no JSX or React imports
- [ ] Barrel export exists in `components/[Feature]/index.ts`

Violations: MEDIUM severity — must fix before merge.