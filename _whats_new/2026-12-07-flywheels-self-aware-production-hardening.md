---
layout: default
title: "2026-12-07 — Flywheels self-aware, ops dashboard live, production hardening complete"
date: 2026-12-07
description: The three Flywheels of Change now monitor their own health, adapt within safe bounds, and report honestly — with privacy floors that never change. The ops dashboard shows per-flywheel scores and pings only if something needs attention. All 9 communities have dedicated advocacy screens. 1,368 tests pass. Ready for beta stress testing.
---

## What's new — 2026-12-07

### 🌀 The Flywheels are now self-aware, self-monitoring, and self-evolving

Each of the three Flywheels of Change now runs its own health checks, tracks its own metrics, and adapts its own parameters — all within safe bounds that you control:

- **Collective Evidence** — monitors contribution volume, pattern detection rate, regional coverage; adapts `minimum_pattern_frequency` and `reanalysis_interval_hours`
- **Win Detection** — monitors win detection rate and sharing rate; adapts `prompt_delay_hours`
- **AI Recommendations** — monitors recommendation confidence and acceptance rate; adapts `min_confidence` and `min_similar_users`

**Privacy floors are invariant** — they can never be evolved away: 50-user minimum threshold, PII stripping, opt-in consent, local-only processing. Nothing leaves your device.

### 📊 Ops dashboard shows flywheel health — pings only on degradation

The ops dashboard now reads anonymized flywheel health snapshots and shows an overall score plus per-flywheel status. A watch cron runs every 4 hours — silent when everything's green, sends a Telegram ping only if something degrades or goes critical. The ping contains only a status summary — no user data, ever.

### 🎯 All 9 communities now have dedicated advocacy screens

Three new screens join the existing six:

- **Veterans** — VAC/VRAB benefits tracker, 2-tier appeal deadline calculator, crisis resources (988, VAC Assistance, Veterans Ombud), military service record organizer
- **Indigenous communities** — OCAP® data sovereignty, NIHB benefits tracker, Jordan's Principle tool, Indigenous language support, Elder & Knowledge Keeper directory
- **Seniors & Elders** — OAS/GIS/CPP benefits renewal tracker, elder abuse documentation tool, Power of Attorney records, fraud alert system, Senior Safety Line one-tap

Together with Injured Workers, Persons with Disabilities, Families, Public, Allies, and Advocates — all 9 communities are fully covered on app and website.

### ✅ Production hardening complete — ready for beta stress testing

- **1,368 tests passing** — 182 Jest suites, 0 failures
- **TypeScript strict mode** — clean
- **Accessibility** — WCAG 2.2 AAA, site debt = 0, no regression
- **Feature count** — reconciled: Simple=12, Standard=35, Power=74 across app + website
- **Video tutorials** — 5 videos on website with captions, transcripts, audio descriptions; button in app Help & Support
- **E2E test flows** — 11 Maestro flows + 13 Jest integration tests
- **Cross-ecosystem boundary** — strengthening 3mpwrapp back end and feed infrastructure maintained

The app and website are structurally sound and ready for beta testers to stress test. Installable builds (Android APK via EAS, iOS via TestFlight) are the next step.

---
