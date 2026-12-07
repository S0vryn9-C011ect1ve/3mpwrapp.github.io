# Shared Accessibility Standards

**Ecosystems:** 3mpwrApp (App) + 3mpwrapp.ca (Marketing Site)
**Standard:** WCAG 2.2 AAA (minimum), Section 508, EN 301 549
**Version:** 1.0.0
**Last Updated:** 2026-12-07
**Owner:** Hermes Agent (Chief of Staff)

---

## Purpose

This document establishes a single source of truth for accessibility standards applied consistently across both ecosystems. All features, content, and updates must meet or exceed WCAG 2.2 AAA before being released to production.

---

## Scope

| Surface | Standard Target | Current Status |
|---------|----------------|----------------|
| 3mpwrApp mobile app (iOS/Android) | WCAG 2.2 AAA | ✅ 0 blocking issues |
| 3mpwrapp.ca marketing website | WCAG 2.2 AAA | ✅ Site debt = 0 |
| Cross-ecosystem shared components | WCAG 2.2 AAA | ⏳ Design system in progress |

---

## Core Requirements

### 1. Color & Contrast

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| Normal text contrast | ≥ 7:1 | ✅ | ✅ |
| Large text contrast (≥18pt or ≥14pt bold) | ≥ 4.5:1 | ✅ | ✅ |
| UI components / graphical objects | ≥ 3:1 | ✅ | ✅ |
| Focus indicator contrast | ≥ 3:1 | ✅ | ✅ |
| Focus indicator width | ≥ 2 CSS px | ✅ | ✅ |
| Focus indicator offset | ≥ 2 CSS px | ✅ | ✅ |
| Color not sole means of conveying info | WCAG 1.4.1 | ✅ | ✅ |

### 2. Text & Typography

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| Text can be resized to 200% without loss | WCAG 1.4.4 | ✅ | ✅ |
| Line spacing ≥ 1.5 | WCAG 1.4.12 | ✅ | ✅ |
| Paragraph spacing ≥ 2x font size | WCAG 1.4.12 | ✅ | ✅ |
| Letter spacing ≥ 0.12x font size | WCAG 1.4.12 | ✅ | ✅ |
| Word spacing ≥ 0.16x font size | WCAG 1.4.12 | ✅ | ✅ |
| Readable fonts (sans-serif preferred) | WCAG 1.4.3 | ✅ | ✅ |

### 3. Keyboard & Focus

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| All functionality keyboard accessible | WCAG 2.1.1 | ✅ | ✅ |
| No keyboard traps | WCAG 2.1.2 | ✅ | ✅ |
| Visible focus indicator | WCAG 2.4.7 | ✅ | ✅ |
| Focus order logical | WCAG 2.4.3 | ✅ | ✅ |
| Skip to content link | WCAG 2.4.1 | ✅ | ✅ |

### 4. Touch Targets

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| Minimum touch target size | WCAG 2.5.8 | ≥ 44x44 pt | ≥ 44x44 px |
| Spacing between targets | WCAG 2.5.5 | ≥ 8px | ≥ 8px |

### 5. Screen Reader Support

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| Accessible names for all controls | WCAG 4.1.2 | ✅ (aria-label) | ✅ (aria-label/alt) |
| Role information announced | WCAG 4.1.2 | ✅ | ✅ |
| State changes announced | WCAG 4.1.3 | ✅ | ✅ |
| ARIA live regions for dynamic content | WCAG 4.1.3 | ✅ | ✅ |

### 6. Motion & Animation

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| Respect `prefers-reduced-motion` | WCAG 2.3.3 | ✅ | ✅ |
| Animation can be paused/stopped/hidden | WCAG 2.2.2 | ✅ | ✅ |
| No auto-playing audio > 3 seconds | WCAG 1.4.2 | ✅ | ✅ |

### 7. Language

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| Page language identified | WCAG 3.1.1 | ✅ | ✅ |
| Language changes identified | WCAG 3.1.2 | ✅ | ✅ |
| Bilingual support (EN/FR) | WCAG 3.1.1 | ✅ | ✅ |

### 8. Cognitive Accessibility

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| Simple mode available | WCAG 2.2.2 | ✅ | ✅ |
| Complexity toggle | N/A | ✅ | ✅ |
| Consistent navigation | WCAG 3.2.3 | ✅ | ✅ |
| Help text for complex forms | WCAG 3.3.2 | ✅ | ✅ |

### 9. Error Prevention & Recovery

| Requirement | Standard | App | Website |
|-------------|----------|-----|---------|
| Error suggestions provided | WCAG 3.3.3 | ✅ | ✅ |
| Reversible / checked / confirmed submissions | WCAG 3.3.4 | ✅ | ✅ |
| Form validation with inline errors | WCAG 3.3.1 | ✅ | ✅ |

---

## Testing Requirements

### Automated Testing

| Tool | App | Website | Frequency |
|------|-----|---------|-----------|
| axe-core | ✅ | ✅ | Every PR |
| Jest + React Native Testing Library | ✅ | N/A | Every test run |
| Lighthouse CI | N/A | ✅ | Every deploy |
| Pa11y | N/A | ✅ | Weekly |

### Manual Testing

| Test | App | Website | Frequency |
|------|-----|---------|-----------|
| Keyboard-only navigation | ✅ | ✅ | Every release |
| Screen reader (VoiceOver / TalkBack / NVDA) | ✅ | ✅ | Every release |
| High contrast mode | ✅ | ✅ | Every release |
| Increased text size (200%) | ✅ | ✅ | Every release |
| Reduced motion | ✅ | ✅ | Every release |
| Color blindness simulation | ✅ | ✅ | Every release |

---

## Issue Classification

| Severity | Definition | Resolution Time |
|----------|------------|-----------------|
| **Critical** | Blocks access to core functionality for users with disabilities | Fix before release (blocking) |
| **High** | Significantly degrades experience for users with disabilities | Fix within 1 week |
| **Medium** | Minor degradation, workaround available | Fix within 1 sprint |
| **Low** | Cosmetic, no functional impact | Fix within 1 month |

---

## Change Log

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-07 | Initial shared accessibility standards | Hermes Agent |
