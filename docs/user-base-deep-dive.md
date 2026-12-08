# 3mpwrApp Multi-Hat User Base Deep Dive — Research & Improvement Plan

**Version:** 1.0.0  
**Last Updated:** 2026-12-08  
**Owner:** Hermes Agent (Chief of Staff)

---

## Executive Summary

This document presents a comprehensive analysis of all 9 user bases served by 3mpwrApp, examined through 6 professional hats: **Accountability, Senior Developer, Justice, Privacy, Safety, Law**. For each user base, we document:

1. **Current coverage** — what exists in the app/website today
2. **Research findings** — Canadian legal/regulatory landscape (from web research)
3. **Pain points** — specific barriers each user base faces
4. **Missing pieces** — features/tools not yet implemented
5. **Hardening recommendations** — security, privacy, safety, accessibility improvements
6. **Implementation priorities** — what to build first

---

## User Base 1: Injured Workers

### Current Coverage (App)
- Evidence Locker / Evidence Command Center
- Parse My Claim (document analysis)
- Deadline Tracker (WSIB 30 days, WSIAT 6 months, CPP-D 90 days)
- Letter Wizard (appeal letters)
- WSIB Appeals screen
- Rights Checker (WSIB Act, Ontario Human Rights Code)
- Benefits Navigator (WSIB, LTD)
- Crisis Manager
- Accountability Hub

### Current Coverage (Website)
- Research: WSIB/WSIAT & Tribunals section
- Features: Evidence & Advocacy
- User Guide: Evidence & Appeals
- Guides: WSIAT Complete Guide

### Research Findings (Canadian Context)
- WSIB Appeals Resolution Officers → WSIAT (2 levels, 30 days for reconsideration, 6 months for WSIAT)
- Charter challenges at WSIAT are rare, complex, expensive ($30K+)
- Intent to Object (ITO) within strict deadlines
- Return-to-work disputes: only 30 days

### Pain Points (6 Hats)

**Accountability:** No tracking of who promised what (case manager callbacks, insurer commitments), no escalation tracking when deadlines are missed by the tribunal/system.

**Senior Developer:** Parse My Claim uses regex-based extraction — high error rate on complex denial letters. No confidence scoring on extracted deadlines.

**Justice:** Users often unrepresented at tribunals. No template for WSIAT-specific submissions. No precedent citation tool integrated with claim evidence.

**Privacy:** Medical evidence stored locally — good. But deadline sharing with advocates has no granular permission controls.

**Safety:** Crisis Manager exists but no injury-specific crisis resources (e.g., return-to-work retaliation, employer harassment).

**Law:** WSIA, Workplace Safety and Insurance Act, SPPA, TARA — no integrated statute reference within the app.

### Missing Pieces
1. **Return-to-Work (RTW) Planner** — exists in resources but not integrated with WSIB claim tracking
2. **Employer/Insurer Accountability Tracker** — rate and track employers/insurers by denial patterns
3. **WSIAT Precedent Citation Tool** — cite prior decisions in appeal submissions
4. **Deadline Confidence Score** — ML-based confidence on parsed deadlines

### Priority: CRITICAL

---

## User Base 2: Persons with Disabilities

### Current Coverage (App)
- Disability Profile Setup (physical, cognitive, sensory, mental health, chronic illness, neurodivergent)
- Complexity Mode (Simple/Standard/Power User)
- Health Tracker Pro
- Wellness Hub (CBT/DBT tools, spoon theory)
- Accessibility Settings (dark mode, high contrast, text size, dyslexia fonts)
- Rights Checker (Ontario Human Rights Code, Canadian Human Rights Act, CPP Act)
- Benefits Navigator (CPP-D, ODSP, DTC, CCB)
- Cognitive Accessibility settings

### Current Coverage (Website)
- Research: Disability Programs
- Features: Cognitive & Neurodivergent
- Accessibility Settings page
- User Guide: Accessibility

### Research Findings (Canadian Context)
- Canada Disability Benefit Act (2023) — establishes federal disability benefit
- CPP-D, ODSP, AISH, BC PWD provincial programs
- UNCRPD ratified by Canada
- Duty to accommodate, undue hardship standard
- Nothing About Us Without Us principle

### Pain Points (6 Hats)

**Accountability:** No tracking of accommodation requests and employer responses. No escalation when accommodations are denied.

**Senior Developer:** Complexity Mode is a toggle but doesn't persist across app restarts reliably. Accessibility settings not synced across devices.

**Justice:** Duty-to-accommodate complaints need specific documentation templates. No human rights complaint generator.

**Privacy:** Health data is sensitive. Biometric/health data from wellness tracking needs encryption at rest and in transit.

**Safety:** Crisis lines (988) included but no disability-specific crisis planning (e.g., medication interruption, caregiver unavailability).

**Law:** Canadian Human Rights Act, provincial human rights codes, Accessible Canada Act, UNCRPD — no integrated legal reference.

### Missing Pieces
1. **Accommodation Request Generator** — template for workplace/educational accommodation requests
2. **Human Rights Complaint Builder** — step-by-step HRTO/CHRC complaint drafting
3. **Disability Benefit Eligibility Checker** — CPP-D, ODSP, DTC eligibility pre-screener
4. **Medication Interruption Crisis Plan** — what to do if benefits/medication are cut off

### Priority: CRITICAL

---

## User Base 3: Indigenous Communities

### Current Coverage (App)
- Minimal — no Indigenous-specific screens
- UserBasePicker includes 'indigenous' but no dedicated tools

### Current Coverage (Website)
- Research: Health & Disability section (limited)
- Features: Language Support (mentioned)
- User Guide: Languages & Protocols (mentioned)

### Research Findings (Canadian Context)
- **OCAP® principles** — Ownership, Control, Access, Possession for First Nations data
- **CARE Principles** — Collective benefit, Authority to control, Responsibility, Ethics
- **Jordan's Principle** — First Nations children access to products, services, supports
- **NIHB** — Non-Insured Health Benefits for First Nations and Inuit
- Data sovereignty — Indigenous nations govern data about their communities
- Cultural safety and trauma-informed care required

### Pain Points (6 Hats)

**Accountability:** No mechanism for Indigenous communities to audit how their data is used. No community-controlled data governance.

**Senior Developer:** No Indigenous language support in the app. No OCAP® compliance framework in data handling.

**Justice:** No Indigenous legal traditions integrated. No band/tribal council advocacy templates.

**Privacy:** OCAP® requires Indigenous communities to control their own data — current app stores all data individually, not community-governed.

**Safety:** No cultural safety resources. No Elders/knowledge keeper directory. No trauma-informed Indigenous-specific crisis support.

**Law:** Section 35 Constitution Act, treaties, UNDRIP (Act), Indian Act — no integrated reference.

### Missing Pieces
1. **OCAP®-Compliant Data Governance** — community-controlled data storage and sharing
2. **Indigenous Language Support** — Cree, Ojibwe, Inuktitut, Mi'kmaq, Dene, etc.
3. **NIHB Benefits Navigator** — Non-Insured Health Benefits eligibility and claims
4. **Elder/Knowledge Keeper Directory** — cultural support network
5. **Jordan's Principle Advocacy Tool** — for First Nations children's health/education supports

### Priority: HIGH

---

## User Base 4: Families & Caregivers

### Current Coverage (App)
- Family Member / Caregiver roles in onboarding
- Community support groups
- Mutual aid
- Ally hub

### Current Coverage (Website)
- Research: Caregiver Supports
- Features: Community Connection

### Research Findings (Canadian Context)
- **EI Caregiving Benefits** — Family caregiver benefit for children (35 weeks), adults (15 weeks), compassionate care (26 weeks)
- **Child Disability Benefit** — for families caring for children under 18 with severe impairment
- **600 insured hours** requirement for EI caregiver benefits
- Caregiver tax credits (federal and provincial)

### Pain Points (6 Hats)

**Accountability:** No tracking of care coordination between multiple family caregivers. No shared care calendar.

**Senior Developer:** No multi-user care coordination features. No shared document access between family members.

**Justice:** Caregiver employment rights (family leave, discrimination) — no legal reference templates.

**Privacy:** Caregivers accessing care recipient's data needs consent frameworks and audit logs.

**Safety:** Caregiver burnout resources missing. No respite care finder. No caregiver crisis line.

**Law:** EI Act, family leave legislation, caregiver tax credits — no integrated reference.

### Missing Pieces
1. **Care Coordination Hub** — shared calendar, task delegation, document access for family caregivers
2. **EI Caregiving Benefits Eligibility Checker** — pre-screener for caregiver benefits
3. **Caregiver Burnout Assessment** — validated screening tool with respite care referrals
4. **Consent & Audit Log** — who accessed what data, when, with what consent

### Priority: HIGH

---

## User Base 5: Veterans

### Current Coverage (App)
- Minimal — no Veteran-specific screens
- UserBasePicker includes 'veteran' but no dedicated tools

### Current Coverage (Website)
- Research: VAC/VRAB section
- Features: Advocacy Tools

### Research Findings (Canadian Context)
- **Veterans Affairs Canada (VAC)** — disability benefits, appeals
- **Veterans Review and Appeal Board (VRAB)** — independent tribunal, two levels of appeal
- **Office of the Veterans Ombud** — oversight and complaint resolution
- Military-to-civilian transition support
- Service-related disability claims

### Pain Points (6 Hats)

**Accountability:** No tracking of VAC decision timelines. No escalation tracking for VRAB appeals.

**Senior Developer:** No VAC-specific form parsing. No VRAB deadline calculator.

**Justice:** VRAB appeal process is two-tier but users may not know the deadlines. No template for VRAB submissions.

**Privacy:** Military service records and medical data are highly sensitive. No compartmentalized storage.

**Safety:** Veteran-specific crisis resources (beyond 988). No PTSD-specific crisis planning. No military sexual trauma resources.

**Law:** Veterans Review and Appeal Board Act, Pension Act, New Veterans Charter — no integrated reference.

### Missing Pieces
1. **VAC Benefits Navigator** — VAC disability benefits eligibility and claims tracker
2. **VRAB Appeal Deadline Calculator** — two-tier appeal deadline tracking
3. **Veteran Crisis Resources** — PTSD, MST, transition support specific to military experience
4. **Service Record Document Organizer** — military service records, medical releases

### Priority: HIGH

---

## User Base 6: Seniors / Elders

### Current Coverage (App)
- Complexity Mode (Simple mode for cognitive accessibility)
- Health Tracker
- Wellness Hub

### Current Coverage (Website)
- Research: Seniors & OAS/GIS
- Features: Wellness Tracking

### Research Findings (Canadian Context)
- **Old Age Security (OAS)** — age 65+, ~$600/month
- **Guaranteed Income Supplement (GIS)** — income-based, ~$900/month for singles
- **Elder abuse** — financial, physical, psychological, neglect, institutional
- **Advocacy Centre for the Elderly (ACE)** — legal services for 60+
- **Power of Attorney** — property and personal care
- **Office of the Public Guardian and Trustee** — guardianship investigations

### Pain Points (6 Hats)

**Accountability:** No tracking of benefit application status across OAS/GIS/CPP. No reminder for benefit renewals.

**Senior Developer:** Small touch targets may not meet 44×44px for users with mobility issues. Font size adjustment exists but may not persist.

**Justice:** Elder abuse reporting pathways unclear. No power of attorney templates. No elder abuse documentation tool.

**Privacy:** Financial and health data of seniors is highly targeted by fraud. No fraud alert system.

**Safety:** Elder abuse screening missing. No senior safety line integration (1-866-299-1011 Ontario). No cognitive decline planning.

**Law:** Ontario Human Rights Code (age discrimination), Substitute Decisions Act, Health Care Consent Act — no integrated reference.

### Missing Pieces
1. **Benefits Renewal Tracker** — OAS/GIS/CPP renewal reminders and status tracking
2. **Elder Abuse Documentation Tool** — document abuse incidents with evidence preservation
3. **Power of Attorney Generator** — property and personal care POA templates
4. **Senior Safety Line Integration** — 1-866-299-1011 one-tap access
5. **Fraud Alert System** — scam warnings specific to seniors

### Priority: HIGH

---

## User Base 7: Public

### Current Coverage (App)
- Research tools (tribunal decisions, wait times)
- Community access
- Search

### Current Coverage (Website)
- Research: Law & Precedents
- Data Sources & Methodology
- All public pages accessible without login

### Research Findings (Canadian Context)
- **CanLII** — free access to court/tribunal decisions (no official status but widely used)
- **Tribunals Ontario Access to Records Policy** — TARA, SPPA, open court principle
- **Freedom of Information** — FIPPA for institutional records
- **Open data** — tribunal data should be publicly accessible

### Pain Points (6 Hats)

**Accountability:** No public dashboard of tribunal outcomes or wait times.

**Senior Developer:** No public API for tribunal data. No data export for researchers.

**Justice:** Public can't easily find precedent relevant to their situation. No plain-language legal explanations.

**Privacy:** Public tribunal decisions may contain PII. No redaction tool for public sharing.

**Safety:** No misinformation flagging. No source credibility indicators.

**Law:** TARA, SPPA, FIPPA, CanLII terms — no integrated legal research guide.

### Missing Pieces
1. **Public Tribunal Dashboard** — aggregate outcomes, wait times, denial rates by tribunal
2. **Plain-Legal Translator** — convert tribunal decisions to plain language
3. **Data Export for Researchers** — CSV/JSON export of tribunal data
4. **Source Credibility Indicators** — mark official vs unofficial sources

### Priority: MEDIUM

---

## User Base 8: Allies

### Current Coverage (App)
- Ally role in onboarding
- Ally hub
- Ally support network
- Campaigns

### Current Coverage (Website)
- Features: Support & Help
- Beta Guide: How to Join Beta

### Research Findings (Canadian Context)
- **Nothing About Us Without Us** — disability community principle
- **CCD (Council of Canadians with Disabilities)** — advocacy organization
- **Ally roles** — supporter, advocate, professional
- **Cross-sector linkages** — disability groups working with other sectors

### Pain Points (6 Hats)

**Accountability:** No tracking of ally actions or impact. No way to verify ally training/competency.

**Senior Developer:** No ally onboarding training modules. No ally-resource matching algorithm.

**Justice:** Allies may speak over lived experience. No consent framework for ally advocacy on behalf of others.

**Privacy:** Allies accessing care recipient data needs explicit, revocable consent.

**Safety:** No trauma-informed ally training. No boundary-setting guidance for allies.

**Law:** No specific ally legislation — but privacy laws apply when handling others' data.

### Missing Pieces
1. **Ally Training Modules** — trauma-informed, Nothing About Us Without Us training
2. **Consent Management for Advocacy** — explicit, revocable consent for allies to act on behalf
3. **Ally Impact Dashboard** — track actions taken, outcomes achieved
4. **Boundary-Setting Guide** — how to support without taking over

### Priority: MEDIUM

---

## User Base 9: Advocates

### Current Coverage (App)
- Advocate role in onboarding
- Advocacy Suite
- AI Advocacy Suite
- Lawyer Finder
- Community mentors
- Ratings

### Current Coverage (Website)
- Features: Advocacy & Legal
- Research: Human Rights & UNCRPD
- User Guide: Advocacy Suite
- Guides: HRTO Complete Guide

### Research Findings (Canadian Context)
- **CCD Disability Justice Litigation Initiative** — test case litigation
- **ARCH Disability Law Centre** — legal advice on disability rights
- **Court Challenges Program** — eliminated (reduced systemic advocacy capacity)
- **Intervenor status** — organizations can participate as friends of the court
- **UNCRPD** — Canada ratified, optional protocol

### Pain Points (6 Hats)

**Accountability:** No tracking of case outcomes across advocates. No success rate transparency.

**Senior Developer:** No case management system for advocates with multiple clients. No document version control.

**Justice:** No template for systemic litigation (Charter challenges, human rights complaints). No intervenor application builder.

**Privacy:** Client confidentiality (solicitor-client privilege equivalent) not technically enforced.

**Safety:** Advocate burnout resources missing. No secondary trauma support.

**Law:** UNCRPD, Canadian Human Rights Act, Charter section 15 — no integrated litigation toolkit.

### Missing Pieces
1. **Advocate Case Management** — multi-client tracking, document version control, deadline management
2. **Systemic Litigation Toolkit** — Charter challenge templates, intervenor applications
3. **Precedent Database** — searchable, annotated tribunal decisions with advocate notes
4. **Advocate Burnout Support** — secondary trauma resources, peer support

### Priority: MEDIUM

---

## Cross-Cutting Hardening Recommendations

### Privacy Hardening (All Bases)
1. **End-to-end encryption** for all evidence and health data
2. **Consent receipts** — timestamped consent for every data sharing action
3. **Data minimization** — collect only what's needed for each feature
4. **Right to deletion** — one-click delete all data (exists, needs UI promotion)
5. **OCAP® compliance** — for Indigenous data governance

### Safety Hardening (All Bases)
1. **Crisis resource one-tap access** — 988, senior safety line, local crisis lines
2. **Trauma-informed UI** — no surprise pop-ups, opt-in for difficult content
3. **Burnout prevention** — usage limits, break reminders for advocates/caregivers
4. **Safety planning** — individualized crisis plans per user base

### Justice Hardening (All Bases)
1. **Statute reference library** — integrated Canadian human rights, disability, veterans law
2. **Template library** — appeal letters, accommodation requests, complaints
3. **Precedent citation** — cite tribunal decisions in submissions
4. **Deadline protection** — multiple reminders, escalation when missed

### Accountability Hardening (All Bases)
1. **Promise tracking** — track commitments from case managers, insurers, employers
2. **Escalation paths** — when promises are broken, automatic escalation
3. **Audit trails** — who accessed what, when, with what consent
4. **Outcome tracking** — track case outcomes across the community

### Senior Developer Hardening (All Bases)
1. **TypeScript strict mode** — already clean, maintain
2. **Test coverage** — 1368 tests passing, add E2E for user base flows
3. **Offline-first** — all critical features work without internet
4. **Performance budget** — app opens <5s, screens load <3s

---

## Implementation Priority Matrix

| Priority | Item | User Base | Hats | Effort |
|----------|------|-----------|------|--------|
| P0 | Return-to-Work Planner integration | Injured Workers | Justice, Accountability | Medium |
| P0 | Accommodation Request Generator | Persons with Disabilities | Justice, Law | Medium |
| P0 | Care Coordination Hub | Families & Caregivers | Accountability, Privacy | High |
| P0 | VAC Benefits Navigator | Veterans | Justice, Law | Medium |
| P0 | Elder Abuse Documentation Tool | Seniors | Safety, Justice | Medium |
| P0 | OCAP® Data Governance | Indigenous | Privacy, Law | High |
| P1 | Ally Training Modules | Allies | Accountability, Safety | Medium |
| P1 | Advocate Case Management | Advocates | Accountability, Privacy | High |
| P1 | Public Tribunal Dashboard | Public | Accountability, Justice | High |
| P2 | Deadline Confidence Score | Injured Workers | Senior Developer | Low |
| P2 | WSIAT Precedent Citation | Injured Workers | Justice | Medium |

---

## Next Actions

1. **Implement P0 items** — Return-to-Work Planner, Accommodation Generator, Care Coordination Hub
2. **Create user-base-specific screens** — Veterans, Indigenous, Seniors dedicated screens
3. **Add consent management UI** — granular permission controls for data sharing
4. **Build public tribunal dashboard** — aggregate outcomes data
5. **Run accessibility audit** — verify WCAG 2.2 AAA for new screens
