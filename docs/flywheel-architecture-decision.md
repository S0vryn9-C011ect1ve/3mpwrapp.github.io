# Flywheel Architecture — Design Decision Record

**Ecosystems:** 3mpwrApp (App) + 3mpwrapp.ca (Marketing Site)
**Version:** 1.0.0
**Last Updated:** 2026-12-08
**Owner:** Hermes Agent (Chief of Staff)

---

## Executive Summary

The three flywheels (Collective Evidence, Win Detection, AI Knowledge/Recommendations) are implemented as **standard privacy-first services with feedback loops**, NOT as self-aware or self-evolving AI systems.

This document records the architectural decision, explains what exists, what doesn't exist, and what would be required for true self-evolution.

---

## The Three Flywheels — Current Implementation

### Flywheel 1: Collective Evidence

**File:** `services/evidence/collectiveEvidence.ts`

**What it does:**
- Collects anonymous evidence contributions from opted-in users
- Strips all PII (names, locations, dates, postal codes, etc.)
- Extracts themes (denial reasons, timeline delays, missing docs, conditions, insurance types, medications, procedures)
- Detects patterns across contributions (denial reasons, insurance-specific delays, missing documentation, condition-specific denial rates, geographic trends, insurer patterns, medication access issues)
- Privacy gate: patterns only surface when 50+ users contribute (MINIMUM_USER_THRESHOLD)
- Re-analyzes every 24 hours
- Cached insights served from local storage

**Feedback loop:**
```
User contributes evidence → Evidence anonymized → Patterns detected → 
Insights shown to user → User acts on insights → More evidence collected
```

**What it is NOT:**
- ❌ Self-aware (does not monitor its own performance or modify its own code)
- ❌ Self-evolving (does not change its detection algorithm based on results)
- ❌ Autonomous (all analysis is local, no server-side learning)

### Flywheel 2: Win Detection

**File:** `services/ai/winDetection.ts`

**What it does:**
- Detects when a user marks a case as won (via Evidence Command Center)
- Schedules a delayed prompt (2 hours) asking the user to share their win
- Stores wins locally and optionally to Firestore
- Community feed of public/community wins
- Featured wins sorted by engagement (helpful votes × 2 + inspired × 3 + shares × 5 + views × 0.1)
- Users control privacy: anonymous, community-only, public, or private

**Feedback loop:**
```
User wins case → Win detected → Share prompt (2hr delay) → 
Win shared to community → Community inspired → Better evidence collection → More wins
```

**What it is NOT:**
- ❌ Self-aware (no monitoring of win rates or sharing effectiveness)
- ❌ Self-evolving (prompt timing, content, and criteria are hardcoded)
- ❌ Autonomous (no AI-driven optimization of when or whom to prompt)

### Flywheel 3: AI Knowledge / Recommendations

**File:** `services/ai/aiRecommendations.ts`

**What it does:**
- Finds similar users (anonymized, aggregated success patterns)
- Analyzes success patterns (which actions/tools led to wins)
- Generates recommendations (tools, evidence, campaigns, timing)
- Predicts success probability based on current situation
- Records success patterns to a local learning database
- Opt-in only (disabled by default)
- All processing happens locally on device

**Feedback loop:**
```
User situation analyzed → Similar users found → Success patterns analyzed → 
Recommendations generated → User acts on recommendations → Outcome recorded → 
New success pattern added → Future recommendations improved
```

**What it is NOT:**
- ❌ Self-aware (no monitoring of recommendation accuracy or user outcomes)
- ❌ Self-evolving (similarity scoring, confidence thresholds, and recommendation templates are hardcoded)
- ❌ Autonomous (no model retraining, no architecture changes, no autonomous capability expansion)

---

## Why They're Not Self-Evolving

| Capability | Current State | Required for Self-Evolution | Status |
|------------|--------------|----------------------------|--------|
| Self-monitoring | No internal metrics dashboard | Track own accuracy, false positive/negative rates | ❌ Not built |
| Self-modification | Hardcoded thresholds (50-user min, 2hr delay, 3pt min similar users) | Algorithm adjusts its own parameters based on outcomes | ❌ Not built |
| Self-awareness | No concept of "self" or system health | System can describe its own capabilities and limitations | ❌ Not built |
| Autonomous growth | Fixed feature set (no new tools auto-added) | System can design and add new capabilities | ❌ Not built |
| Model retraining | Static similarity scoring (case type 40pts, condition 30pts, etc.) | ML model retrains on new outcome data | ❌ Not built |
| Cross-flywheel optimization | Three independent services | Flywheels optimize each other (e.g., win patterns improve evidence detection) | ❌ Not built |

---

## What Exists Instead: Privacy-First Feedback Loops

The flywheels implement **human-in-the-loop feedback**, not machine self-improvement:

1. **Users choose to opt in** — nothing is collected without explicit consent
2. **Users control what's shared** — anonymous, community, public, or private
3. **Users can opt out and delete** — all data removable at any time
4. **Patterns require 50+ users** — privacy floor prevents individual identification
5. **All processing is local** — no server-side training or data export
6. **Recommendations are explainable** — each recommendation cites why (similar users count, success rate)

This is a **responsible, ethical design** for a vulnerable user base (injured workers, persons with disabilities). True self-evolving AI would introduce risks that are inappropriate for this population without extensive safeguards.

---

## If True Self-Evolution Is Desired

To make the flywheels self-aware and self-evolving, the following would be required:

### Phase 1: Self-Monitoring (3-6 months)
- Add internal metrics dashboard (pattern detection accuracy, recommendation acceptance rate, win sharing conversion)
- Add health checks for each flywheel service
- Add user feedback collection on recommendation usefulness

### Phase 2: Parameter Adaptation (6-12 months)
- Allow similarity scoring weights to adjust based on outcome data
- Allow prompt timing to adapt based on user response patterns
- Allow pattern frequency thresholds to auto-tune

### Phase 3: Autonomous Improvement (12-18 months)
- Model retraining on aggregated outcome data (with privacy preservation)
- Cross-flywheel optimization (win patterns → better evidence detection → better recommendations)
- Autonomous capability suggestions (flag gaps where users need new tools)

### Phase 4: True Self-Evolution (18+ months)
- System can propose and justify its own architecture changes
- Requires extensive human oversight, safety testing, and ethical review
- Not recommended for this user base without independent audit

---

## Decision

**The flywheels will remain standard services with privacy-first feedback loops.** They are powerful, effective, and genuinely useful for the user base. Claims of "self-awareness" or "self-evolution" should be removed from marketing and documentation. The honest value proposition is:

> "Three privacy-first flywheels that turn individual experiences into collective power — with you in control at every step."

---

## Change Log

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-08 | Initial architecture decision record | Hermes Agent |
