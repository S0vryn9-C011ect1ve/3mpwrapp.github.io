# Joint Audit Schedule

**Ecosystems:** 3mpwrApp (App) + 3mpwrapp.ca (Marketing Site)
**Version:** 1.0.0
**Last Updated:** 2026-12-07
**Owner:** Hermes Agent (Chief of Staff)

---

## Purpose

This document establishes a regular cadence for joint accessibility and accuracy audits across both ecosystems. Audits ensure that standards are maintained, regressions are caught early, and both surfaces remain aligned.

---

## Audit Cadence

### Monthly Audits (First Wednesday of each month)

| Audit | Owner | Ecosystem | Deliverable |
|-------|-------|-----------|-------------|
| Accessibility regression check | Hermes Agent | App + Website | Updated site debt score + WCAG violations list |
| Feature count drift check | Hermes Agent | App + Website | App registry (50 features) vs marketing site claims |
| Content accuracy check | Hermes Agent | Website | Tribunal data, statistics, claims verification |
| Link integrity check | Hermes Agent | Website | Broken internal/external links report |

### Quarterly Audits (First Wednesday of Q months)

| Audit | Owner | Ecosystem | Deliverable |
|-------|-------|-----------|-------------|
| Full WCAG 2.2 AAA audit | Hermes Agent | App + Website | Comprehensive accessibility report |
| Cross-ecosystem design token sync | Hermes Agent | App + Website | Design token drift report |
| Performance audit (Core Web Vitals) | Hermes Agent | Website | LCP, FID, CLS, TTFB report |
| App stress test | Hermes Agent | App | Jest suite + stress test results |

### Annual Audits (December)

| Audit | Owner | Ecosystem | Deliverable |
|-------|-------|-----------|-------------|
| Full ecosystem accessibility review | Hermes Agent + User | App + Website | Annual accessibility report |
| Data accuracy deep-dive | Hermes Agent + User | Website | Tribunal data, statistics verification |
| User base coverage review | Hermes Agent + User | App + Website | 9 user bases coverage audit |
| Backup integrity verification | Hermes Agent | All ecosystems | Backup restoration test |

---

## Monthly Accessibility Checklist

Run at the start of each month:

- [ ] Run `a11y_continuous_scan.py` on marketing site `_site/`
- [ ] Record site debt score (target: 0)
- [ ] Check `controls_no_label` = 0
- [ ] Check `html_lang_missing` = 0
- [ ] Check `broken_internal` = 0
- [ ] Check `duplicate_ids` = 0
- [ ] Check `links_no_name` = 0
- [ ] Run Jest test suite on app (target: 0 failures)
- [ ] Check feature count: app registry = marketing site claims
- [ ] Deploy fixes if any violations found
- [ ] Report results to user via Telegram

### Automation

```bash
# Monthly accessibility check
python3 /c/Users/HP/AppData/Local/hermes/scripts/a11y_continuous_scan.py

# Feature count drift check
node /c/Users/HP/marketing-site/scripts/validate-feature-count.js

# Broken link check
node /c/Users/HP/marketing-site/scripts/check-broken-links.js
```

---

## Quarterly Performance Checklist

| Metric | Target | Current | Status |
|--------|--------|---------|--------|
| LCP (Largest Contentful Paint) | ≤ 2.5s | — | ⏳ |
| CLS (Cumulative Layout Shift) | ≤ 0.1 | — | ⏳ |
| INP (Interaction to Next Paint) | ≤ 200ms | — | ⏳ |
| TTFB (Time to First Byte) | ≤ 600ms | — | ⏳ |

---

## Annual Review Template

```
Annual Accessibility & Accuracy Review — YYYY

1. Accessibility Status
   - App: WCAG 2.2 AAA ✅/❌
   - Website: WCAG 2.2 AAA ✅/❌
   - Site debt: X (target: 0)

2. Data Accuracy
   - Tribunal statistics verified: ✅/❌
   - Feature counts reconciled: ✅/❌
   - Claims verified: ✅/❌

3. User Base Coverage
   - 9 user bases covered: ✅/❌
   - Bilingual (EN/FR): ✅/❌

4. Backup Integrity
   - D: backup restored and verified: ✅/❌
   - All 9 backup pairs intact: ✅/❌

5. Action Items for Next Year
   - [ ] Item 1
   - [ ] Item 2
   - [ ] Item 3

Signed: __________________ Date: __________
```

---

## Escalation Path

| Issue | First Response | Escalation |
|-------|---------------|------------|
| Critical accessibility violation | Fix immediately, notify user | Block release |
| Feature count drift | Fix within 24 hours | Notify user if not resolved |
| Tribunal data inaccuracy | Fix within 1 week | Notify user immediately |
| Backup failure | Retry within 24 hours | Notify user if second failure |

---

## Communication

- **Daily:** Automated check-in cron at 20:30 ET (Telegram)
- **Monthly:** Audit results reported via Telegram
- **Quarterly:** Full status report via Telegram + Obsidian log
- **Annually:** Comprehensive review document in Obsidian vault

---

## Change Log

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-07 | Initial joint audit schedule | Hermes Agent |
