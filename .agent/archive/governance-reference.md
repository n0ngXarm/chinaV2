# governance-reference.md
*Full compliance and framework reference. Agent reads specific sections on demand — not loaded every session.*
*Path: .agent/archive/governance-reference.md*

---

## HIPAA Technical Safeguards Checklist {#hipaa}

For projects handling Protected Health Information (PHI).
Embed relevant items into CONTEXT.md when preset = Enterprise + HIPAA selected.

### Access Control (§164.312(a)(1))
- [ ] Unique user identification — every user has a unique ID, no shared accounts
- [ ] Emergency access procedure documented and tested
- [ ] Automatic logoff after inactivity (<=15 minutes for PHI screens)
- [ ] Encryption of PHI at rest (AES-256 minimum)
- [ ] Encryption of PHI in transit (TLS 1.2+ required, TLS 1.3 recommended)

### Audit Controls (§164.312(b))
- [ ] Audit logs capture: who accessed PHI, when, from where, what action
- [ ] Logs are tamper-evident (append-only, external SIEM or immutable storage)
- [ ] Log retention minimum 6 years
- [ ] Log review process documented and assigned

### Integrity (§164.312(c)(1))
- [ ] PHI integrity verified via checksums or digital signatures
- [ ] Mechanisms to detect unauthorized alteration or destruction
- [ ] Database backups verified regularly (restore tested quarterly)

### Transmission Security (§164.312(e)(1))
- [ ] TLS 1.2+ on all connections carrying PHI
- [ ] Certificate pinning for mobile apps handling PHI
- [ ] No PHI in URL parameters (query strings logged by servers)
- [ ] No PHI in error messages or logs

### Minimum Necessary Rule
- [ ] Role-based access control: staff access only the PHI needed for their job
- [ ] API endpoints return only fields needed for the request (no over-fetching PHI)
- [ ] PHI masked in non-production environments (staging, dev, test)

### Business Associate Agreements (BAA)
- [ ] BAA signed with every vendor that handles PHI (cloud provider, email, analytics)
- [ ] Vendor BAA list maintained and reviewed annually
- [ ] Sub-processor register current

### Incident Response
- [ ] Breach notification procedure documented (notify HHS within 60 days)
- [ ] Incident log maintained
- [ ] Annual workforce training on HIPAA policies

---

## PCI-DSS v4.0 Checklist {#pci-dss}

For projects storing, processing, or transmitting cardholder data (CHD).
Scope: applies to systems in the Cardholder Data Environment (CDE).

### Requirement 1 — Network Security
- [ ] Firewall rules documented and reviewed every 6 months
- [ ] CDE network segmented from other networks
- [ ] No direct public internet access to CDE systems

### Requirement 2 — Secure Configurations
- [ ] All default passwords changed before deployment
- [ ] Unnecessary services, ports, and protocols disabled
- [ ] Configuration standards documented

### Requirement 3 — Protect Stored CHD
- [ ] PAN (card number) never stored post-authorization unless required
- [ ] If stored: truncated, hashed, or encrypted (AES-256)
- [ ] CVV/CVC never stored (ever — including in logs)
- [ ] Expiry date not stored unless required and encrypted
- [ ] Data retention policy with scheduled purge

### Requirement 4 — Protect CHD in Transit
- [ ] TLS 1.2+ for all CHD transmission
- [ ] No PANs sent via email, chat, or SMS
- [ ] Strong cipher suites only (disable RC4, 3DES, SSL)

### Requirement 6 — Secure Development
- [ ] OWASP Top 10 addressed in development process
- [ ] Code review process for all CHD-handling code
- [ ] Penetration testing annually and after major changes
- [ ] Web application firewall (WAF) deployed
- [ ] `npm audit` / dependency scanning in CI pipeline

### Requirement 7 — Access Control
- [ ] Least privilege: access to CHD limited to those who need it
- [ ] Access rights reviewed every 6 months
- [ ] All access to CHD logged

### Requirement 8 — Identification & Authentication
- [ ] Multi-factor authentication for CDE access
- [ ] Password minimum: 12 characters, complexity enforced
- [ ] Account lockout after 6 failed attempts
- [ ] Session timeout: 15 minutes of inactivity

### Requirement 10 — Logging & Monitoring
- [ ] Logs capture all access to CHD, all admin actions, all auth events
- [ ] Log integrity: cannot be modified or deleted by individuals
- [ ] Logs retained 12 months (3 months immediately accessible)
- [ ] Daily log review process assigned

### Requirement 11 — Security Testing
- [ ] Internal vulnerability scans quarterly
- [ ] External vulnerability scans quarterly (by Approved Scanning Vendor)
- [ ] Penetration test annually

---

## FedRAMP Control Baseline {#fedramp}

For projects deployed in or serving US federal agencies.
Reference: NIST SP 800-53 Rev 5. Baseline: Low / Moderate / High (check CONTEXT.md).

### Access Control (AC)
- [ ] AC-2: Account Management — accounts provisioned/deprovisioned with documented process
- [ ] AC-3: Access Enforcement — RBAC enforced at application and data layer
- [ ] AC-6: Least Privilege — users have minimum access needed
- [ ] AC-7: Unsuccessful Login Attempts — lockout after 3 (High) or 5 (Moderate) attempts
- [ ] AC-11: Session Lock — 15-minute inactivity timeout
- [ ] AC-17: Remote Access — MFA required, VPN for admin access

### Audit and Accountability (AU)
- [ ] AU-2: Event Logging — login, logout, privilege changes, data access logged
- [ ] AU-3: Content of Audit Records — who, what, when, where, outcome
- [ ] AU-9: Protection of Audit Information — logs protected from modification
- [ ] AU-11: Audit Record Retention — 3 years (Moderate/High)
- [ ] AU-12: Audit Generation — all system components generate logs

### Configuration Management (CM)
- [ ] CM-2: Baseline Configuration — documented and version-controlled
- [ ] CM-6: Configuration Settings — DISA STIG or CIS Benchmark applied
- [ ] CM-7: Least Functionality — only required ports, protocols, services enabled
- [ ] CM-8: System Component Inventory — all components documented

### Identification and Authentication (IA)
- [ ] IA-2: MFA for all privileged accounts (High: all accounts)
- [ ] IA-5: Authenticator Management — password policy enforced
- [ ] IA-8: Identification of Non-Org Users — external users uniquely identified

### System and Communications Protection (SC)
- [ ] SC-8: Transmission Confidentiality — FIPS 140-2 validated cryptography
- [ ] SC-12: Cryptographic Key Management — key generation, distribution, destruction documented
- [ ] SC-28: Protection at Rest — FIPS 140-2 encryption for data at rest

### System and Information Integrity (SI)
- [ ] SI-2: Flaw Remediation — critical patches within 30 days (High: 7 days)
- [ ] SI-3: Malicious Code Protection — antivirus/EDR deployed
- [ ] SI-7: Software Integrity — checksums verified on software installation

### Incident Response (IR)
- [ ] IR-4: Incident Handling — documented plan, tested annually
- [ ] IR-6: Incident Reporting — US-CERT notification within 1 hour (High)

---

## Container Security Checklist {#container-security}

For Growth Startup and Enterprise presets using Docker/Kubernetes.

### Image Security
- [ ] Base images: official minimal images only (alpine, distroless)
- [ ] No `latest` tag in production — pin to specific digest
- [ ] Image scanning in CI (Trivy, Snyk Container, or equivalent)
- [ ] No secrets in Dockerfile or image layers
- [ ] Multi-stage builds: build tools not in final image

### Runtime Security
- [ ] Containers run as non-root user
- [ ] Read-only root filesystem where possible
- [ ] No privileged containers in production
- [ ] Resource limits (CPU, memory) set on all containers
- [ ] Network policies restrict inter-pod communication

### Kubernetes Specific
- [ ] RBAC enabled and configured (no cluster-admin for workloads)
- [ ] Pod Security Standards enforced (Restricted policy)
- [ ] Secrets stored in external secret manager (AWS Secrets Manager, Vault, etc.)
- [ ] Ingress uses TLS termination
- [ ] Audit logging enabled on API server

---

## API Key Rotation Procedures {#api-key-rotation}

### Standard rotation (scheduled)
1. Generate new key in provider dashboard
2. Update secret in secret manager (never directly in `.env` of running service)
3. Deploy new key to staging, verify functionality
4. Deploy to production
5. Revoke old key after 24h observation window
6. Update rotation date in SECURITY.md table

### Emergency rotation (suspected compromise)
1. Revoke compromised key immediately
2. Generate and deploy new key (steps 1-4 above, expedited)
3. Review access logs for unauthorized use in past 30 days
4. Document incident in CONTEXT.md changelog
5. Notify affected parties if data was accessed

---

## SAST / DAST Configuration {#sast-dast}

### SAST — Semgrep (Growth Startup + Enterprise)

```yaml
# .semgrep.yml
rules:
  - id: no-hardcoded-secrets
    pattern: $KEY = "..."
    message: Possible hardcoded secret
    severity: ERROR

  - id: sql-injection
    pattern: db.query($QUERY + ...)
    message: Potential SQL injection
    severity: ERROR
```

CI gate: block merge on any HIGH or CRITICAL finding.

```yaml
# .github/workflows/sast.yml
- name: Run Semgrep
  run: npx semgrep --config=auto --error src/
```

### DAST — OWASP ZAP (Enterprise only)

Run against staging before every production release:

```bash
docker run -t owasp/zap2docker-stable zap-baseline.py \
  -t https://staging.your-project.com \
  -r zap-report.html \
  -I   # continue on warnings, fail on alerts
```

Review report before deploy. Any HIGH/CRITICAL alert blocks release.

---

## Cost Review Cadence {#cost-review}

For Enterprise preset — FinOps governance.

| Review type | Frequency | Owner | Output |
|---|---|---|---|
| Budget vs actual | Weekly | Tech lead | Slack alert if >80% |
| Service cost breakdown | Monthly | Tech lead + Finance | Cost allocation report |
| Reserved instance / savings plan | Quarterly | Engineering manager | Optimization recommendations |
| Architecture cost review | Quarterly | Principal engineer | ADR for major changes |
| Annual budget planning | Annually | CTO + Finance | Next year budget approval |

### Alert thresholds (configure in cloud provider)

| Threshold | Action |
|---|---|
| 70% of monthly budget | Automated Slack notification to tech lead |
| 90% of monthly budget | Page on-call, review spend immediately |
| 100% of monthly budget | Escalate to engineering manager, consider scaling down non-critical services |
| Unexpected spike >20% day-over-day | Automated alert, investigate within 2 hours |

### Tagging requirements (all cloud resources)

```
project:   [project-slug]
env:       production | staging | development
owner:     [team-name]
cost-center: [department-code]
created-by: [agent | human]
```

Untagged resources in production: alert within 24h, tag or terminate within 72h.
