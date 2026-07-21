# SECURITY.md
*Security runbook and checklist. Read this before touching auth, user data, or external calls.*

---

## Pre-deploy security checklist

Run this checklist before every production deploy.
All items must pass. Any FAIL = block deploy.

### Authentication & session
- [ ] Passwords hashed with bcrypt or argon2 (minimum cost factor 12)
- [ ] No plaintext passwords stored anywhere, including logs
- [ ] JWT tokens have expiry set (access <= 15 min, refresh <= 7 days)
- [ ] Refresh token rotation enabled — old token invalidated on use
- [ ] Session invalidated on logout (server-side, not just cookie deletion)
- [ ] Auth middleware applied to every protected route — verified with route list

### Input & output
- [ ] All user input validated server-side with Zod (never trust client-only validation)
- [ ] All database queries use parameterized queries or ORM (no string concatenation)
- [ ] All HTML output sanitized (DOMPurify or equivalent for user-generated content)
- [ ] File uploads: type, size, and extension validated before saving
- [ ] No stack traces or internal error details exposed to client

### Secrets & config
- [ ] No secrets in code, comments, or git history (`git log` checked)
- [ ] `.env` in `.gitignore`, `.env.example` uses placeholder values only
- [ ] All secrets rotated if they were accidentally committed
- [ ] Environment variables validated at startup (Zod env schema)

### HTTP security headers
- [ ] `Content-Security-Policy` configured
- [ ] `Strict-Transport-Security` enabled (HTTPS enforced)
- [ ] `X-Frame-Options: DENY` or `SAMEORIGIN`
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`
- [ ] `Permissions-Policy` configured (camera, microphone, geolocation)

### Rate limiting
- [ ] Auth endpoints (login, register, reset) rate limited
- [ ] API endpoints rate limited per user/IP
- [ ] Limits configured in `lib/config.ts` (not hardcoded)

### Dependencies
- [ ] `npm audit` passes with no critical or high severity issues
- [ ] No dependencies with known CVEs (check via `npm audit --audit-level=high`)
- [ ] Lock file (`package-lock.json` or `pnpm-lock.yaml`) committed

---

## OWASP Top 10 — agent responsibility

| Vulnerability | Prevention |
|---|---|
| A01 Broken Access Control | Auth middleware on every route; role checks in service layer |
| A02 Cryptographic Failures | bcrypt/argon2 for passwords; HTTPS enforced; no weak ciphers |
| A03 Injection | Parameterized queries only; Zod input validation |
| A04 Insecure Design | 5-layer pattern separates concerns; no business logic in routes |
| A05 Security Misconfiguration | Security headers set; debug mode off in production |
| A06 Vulnerable Components | `npm audit` gate in CI |
| A07 Auth Failures | Token expiry; refresh rotation; rate limiting on auth |
| A08 Software Integrity | Lock file committed; dependencies pinned |
| A09 Logging Failures | Structured logs; no sensitive data in logs |
| A10 SSRF | Validate and allowlist external URLs before fetch |

---

## Incident response (if a security issue is found)

| Severity | Example | Action |
|---|---|---|
| CRITICAL | secret exposed in git, auth bypass | Stop all deploys immediately. Rotate secret. Notify team. Audit access logs. |
| HIGH | SQL injection vector, XSS in user content | Fix before next deploy. ReviewAgent must re-review after fix. |
| MEDIUM | Missing rate limit, weak password policy | Fix within current sprint. |
| LOW | Missing security header, verbose error message | Fix in next sprint. |

Agent must never downgrade a security finding severity without explicit human approval.

---

## Secret rotation schedule

| Secret type | Rotation interval | Owner |
|---|---|---|
| JWT secret | 90 days | [team] |
| Database password | 180 days | [team] |
| API keys (third-party) | 180 days or on personnel change | [team] |
| OAuth client secret | On personnel change or suspected compromise | [team] |

---

## Security scanning

### Static analysis (SAST) — Growth Startup and Enterprise presets

```bash
# Semgrep (recommended)
npx semgrep --config=auto src/

# npm audit
npm audit --audit-level=high
```

### Dynamic analysis (DAST) — Enterprise preset only

OWASP ZAP scan against staging environment before every production release.
Configuration in `.agent/archive/governance-reference.md#sast-dast`.

---

## What agents must never do

- Implement custom cryptography (use established libraries only)
- Log passwords, tokens, or PII
- Disable security headers or HTTPS in production for any reason
- Mark a security issue as WONTFIX without human approval
- Reduce severity of a finding without human approval
- Skip the security checklist because "it's a small change"
