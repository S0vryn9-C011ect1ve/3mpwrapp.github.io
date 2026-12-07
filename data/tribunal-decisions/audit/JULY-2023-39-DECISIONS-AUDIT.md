# AUDIT REPORT: July 2023 "39 Decisions" Volume Anomaly Claim

**Tribunal:** WSIAT (Workplace Safety and Insurance Appeals Tribunal) — data file `data/tribunal-decisions/onwsiat-2023-ultra-slow.json`
**Source data:** 1,571 WSIAT decisions with decision dates in 2023 (100% have parseable `decision_date`)
**Claim status:** PARTIALLY SUPPORTED — the July 2023 count (39) is accurate, but the comparison statistics (average, Z-score, p-value) are INCORRECT and overstate the anomaly.

**Handoff instruction:** DO NOT USE the July 2023 "39 decisions" claim until fixed.

---

## 1. The Claim (as published)

> "July 2023: 39 decisions vs. 154 average, Z = -2.94, p = 0.003" (99.7% certain NOT random / "Summer 2023 collapse")

Appears with minor wording variations across research pages, blog posts, methodology docs, audit reports, and analysis scripts (see §3).

---

## 2. What the Live Data Actually Shows

Analysis of `onwsiat-2023-ultra-slow.json` (all 1,571 WSIAT 2023 decisions):

| Month 2023 | Decisions |
|---|---|
| Jan | 154 |
| Feb | 165 |
| Mar | 188 |
| Apr | 144 |
| May | 171 |
| Jun | 59 |
| **Jul** | **39** |
| Aug | 58 |
| Sep | 124 |
| Oct | 146 |
| Nov | 161 |
| Dec | 162 |
| **Total** | **1,571** |
| **Average/month** | **130.92** |

**Verified computations:**
- July 2023 count: **39** ✓ (matches claim)
- 2023 monthly average: **130.92** ✗ (claim says 154)
- July Z-score (sample stdev): **−1.83** ✗ (claim says −2.94)
- July Z-score (population stdev): **−1.91** ✗ (claim says −2.94)
- One-tailed p ≈ **0.034** ✗ (claim says p = 0.003)
- Two-tailed p ≈ **0.068** ✗ (claim says p = 0.003)

**Context:**
- July 2023 (39) is the lowest month of 2023, and far below July in other years (2020: 161, 2021: 163, 2022: 154, 2024: 171, 2025: 143).
- June (59) and August (58) are also suppressed — a broader summer slowdown, not an isolated July anomaly.
- The figure "154" equals January 2023's count exactly and also equals July 2022's count exactly — it is NOT the 2023 monthly average under any standard computation.
- To produce Z = −2.94 with the actual stdev (~50), the average would need to be ~181–187, which no plausible baseline gives.

**Verdict:** The raw count of 39 decisions in July 2023 is real and verifiable. The claimed average (154), Z-score (−2.94), and p-value (0.003) are incorrect. With correct statistics, July 2023 is still notably low (the year's minimum, and lowest July in 6 years) but is significant only at roughly the 5% one-tailed level — not "99.7% certain NOT random." The claim overstates the anomaly.

---

## 3. Where the Claim Appears

### Live/deployed site files
1. `research.html` line 965 — "July 2023: 39 decisions vs. 154 average, Z = -2.94, p = 0.003"
2. `research.html.bak-vis-202827` line 495 (backup)
3. `research.html.bak-vis-202846` line 495 (backup)
4. `research-old-backup.html` line 996
5. `_deploy/research/index.html` line 1286
6. `_deploy/research.html.bak-vis-202827` line 1367 (deployed backup)
7. `_deploy/research.html.bak-vis-202846` line 1367 (deployed backup)
8. `_deploy/research-old-backup.html` line 996 (deployed backup)

### Blog posts (source + deployed)
9. `_posts/2026-04-15-wsib-exposed-statistical-evidence-proves-systematic-manipulation.md` line 627 — "July 2023 had 39 decisions vs. ~131 average (Z = -1.83, p ≈ 0.034 one-tailed / ≈ 0.068 two-tailed)"
10. `_deploy/blog/2026/04/15/.../index.html` line 2010 (deployed copy of #9)
11. `_posts/2026-04-16-wsib-black-box-claim-suppression-outcome-obscurity.md` line 227 — "summer 2023 collapse—39 decisions vs. 154 average"
12. `_deploy/blog/2026/04/16/.../index.html` line 1273 (deployed copy of #11)

### Documentation
13. `_includes/methodology-evidence-standards.md` lines 40, 41, 42, 45, 96 — updated to Z = -1.83, p ≈ 0.034, mean ≈ 131
14. `docs/RESEARCH-VALIDATION-SUMMARY.md` lines 37, 191
15. `_deploy/docs/RESEARCH-VALIDATION-SUMMARY.md` lines 37, 191 (deployed copy)

### Analysis scripts
16. `scripts/analysis/analyze-onwsiat-sensitivity-analysis.js` lines 191, 260 — "July 2023 = 39 decisions (Z = -2.94)"
17. `scripts/analysis/analyze-onwsiat-comprehensive-audit.js` lines 194, 287 — "July 2023 = 39 decisions (99.7% not random)"
18. `_deploy/scripts/analysis/analyze-onwsiat-sensitivity-analysis.js` and `analyze-onwsiat-comprehensive-audit.js` (deployed copies)

### Audit / data reports
19. `data/tribunal-decisions/sensitivity-analysis/SENSITIVITY-ANALYSIS-REPORT.json` line 59 — "July 2023 = 39 decisions (Z = -2.94)"
20. `data/tribunal-decisions/audit/COMPREHENSIVE-AUDIT-REPORT.json` lines 134, 205 — marks claim "✅ PROVABLE" with evidence "Z = -2.94, p = 0.003" (circular — restates the claim rather than verifying it)
21. `_deploy/data/tribunal-decisions/...` deployed copies of #19 and #20

### Markdown backup
22. `research-backup-20260430210529.md` lines 1573, 2013

**Note:** Matches in `_curation/*.md` (e.g. "## 39. CONTEST:...") are false positives — numbered curation list items, unrelated to the tribunal claim.

---

## 4. Additional Finding: Tribunal Mismatch

Blog posts attribute the collapse to **WSIB** (Workplace Safety and Insurance Board), but the underlying data file is **WSIAT** (the Appeals Tribunal). No full WSIB decision dataset exists in `data/tribunal-decisions/` — only extraction progress tracking files (`.progress-onwsib-2023.json`, etc.). The "39 decisions" figure can only be verified against WSIAT data, which I did above. The WSIB attribution in blog text is unverified against WSIB data.

---

## 5. Recommendation

1. **Do not publish/repeat the claim as-is** (per handoff: "DO NOT USE July 2023 '39 decisions' until fixed").
2. **Correct the statistics:** Replace "154 average" with "130.92 average", "Z = -2.94" with "Z ≈ -1.83", "p = 0.003" with "p ≈ 0.034 (one-tailed)". Or restate as: "July 2023 had 39 decisions — the lowest month of 2023 and the lowest July in six years (2020–2025 Julys ranged 143–171)."
3. **Fix attribution:** Clarify whether the claim refers to WSIAT (verified) or WSIB (unverified — no dataset available).
4. **Update all 22 locations** listed in §3, including deployed `_deploy/` copies and audit reports that mark the claim "PROVABLE."
5. **Re-run validation** after corrections: `analyze-onwsiat-sensitivity-analysis.js` and `analyze-onwsiat-comprehensive-audit.js` both hardcode the incorrect figures.

---

**Audit performed:** December 2026 | **Data source:** `data/tribunal-decisions/onwsiat-2023-ultra-slow.json` (1,571 cases, all with decision_date) | **Verification script:** `cache/scratch/audit_july2023.py` (run output: July=39, avg=130.92, Z=−1.83, p≈0.034/0.068)
