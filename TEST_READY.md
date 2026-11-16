# TEST_READY: Black Mirror Production E2E Test Suite

**Test Framework**: Playwright (`@playwright/test` v1.58+)  
**Test Discovery Status**: VERIFIED (`npx playwright test --list` discovered 360 tests across 3 projects)  
**Configuration**: `playwright.config.ts` (configured with webServer targeting Vite on port 5173, timeout 120s)  
**Date**: 2026-11-13  
**Track**: E2E Testing Track (Milestone E2E)  

---

## 1. Test Architecture Summary

The Black Mirror Production E2E test harness is built on an opaque-box, requirements-driven architecture derived strictly from `ORIGINAL_REQUEST.md`, `PROJECT.md`, and the user's anti-slop rules (`<RULE[user_global]>`).

Tests operate strictly from the client/user perspective, asserting against semantic DOM elements, computed CSS styles (blur, opacity, dark monochrome luminance), viewport metrics, and accessibility attributes without coupling to internal component state.

### Multi-Device Project Configuration
`playwright.config.ts` defines three target execution projects:
1. **`chromium`**: Desktop cinema display (1440x900 viewport)
2. **`mobile-chrome`**: Pixel 5 mobile viewport (375x667 viewport)
3. **`tablet-chrome`**: Tablet portrait viewport (768x1024 viewport)
All projects configure `launchOptions.args = ['--autoplay-policy=no-user-gesture-required']` to guarantee reliable HTML5 video testing.

---

## 2. Test File Inventory & Breakdown

| File Path | Tier / Scope | Unique Tests | Total Executions (3 Projects) | Coverage Focus |
|---|---|:---:|:---:|---|
| `tests/e2e/tier1_features.spec.ts` | **Tier 1: Feature Coverage** | 80 | 240 | 16 feature suites covering transparent white logo, monochrome tokens, multi-view SPA routing, mobile drawer, hero typography, horizontal snap carousel, side cards 4px blur / 50% opacity, HTML5 video player (`GVFH - DVC.mp4`), single-active-decoder policy, mission/vision, brands showcase ("Kam logo"), 4 services disciplines, social handles, FAQs accordion, contact form (`support@blackmirrorpro.com`), footer, and anti-slop copy rules (0 emojis, 0 em-dashes). |
| `tests/e2e/tier2_boundaries.spec.ts` | **Tier 2: Boundaries & Corners** | 25 | 75 | Responsive viewport scaling (375px, 768px, 1440px, 1920px), strict 0 horizontal overflow assertions (`scrollWidth <= innerWidth`), rapid route switching, form edge cases (empty input, malformed email syntaxes, 1 vs 2 char name, 9 vs 10 char message, 10,000 char extreme length, XSS payload escaping, double-click debounce, whitespace trimming), carousel bounds clamping (slide 0 prev disabled, slide N-1 next disabled), and video modal dismissal via Escape key & backdrop click. |
| `tests/e2e/tier3_interactions.spec.ts` | **Tier 3: Pairwise Interactions** | 10 | 30 | Cross-feature pairwise workflows: Flow A (Nav -> Carousel scroll -> Drag -> Watch Reel -> Video plays -> Close modal -> Audio halts), Flow B (Landing -> Services -> 4 Pillars -> DVC CTA -> Contact pre-population), Flow C (Contact form lifecycle: input -> submitting -> success feedback -> reset), Flow D (Mobile drawer open -> Route tap -> Auto-close -> View transition), Flow E (FAQ accordion expand/collapse -> Footer social links), Flow F (Hero CTA -> Carousel slide snap -> Optical blur), Flow G (Video modal keyboard & backdrop dismissal), Flow H (Services deep-links to quote), Flow I (Form error clearing dynamically on typing), and Flow J (Global logo universal home anchor). |
| `tests/e2e/tier4_application.spec.ts` | **Tier 4: Client Workloads** | 5 | 15 | Complete end-to-end client workload journeys: Scenario 1 (Luxury Commercial Client Acquisition Lifecycle), Scenario 2 (Press & Industry Evaluator Design & Anti-Slop Audit), Scenario 3 (Mobile Executive Client Journey on 375px viewport), Scenario 4 (Fast Decision-Maker Direct RFP Inquiry), and Scenario 5 (Technical Agency Producer Workflow Audit). |
| **Total** | **All 4 Tiers** | **120** | **360** | **100% Feature, Boundary, Interaction & Workload Coverage** |

---

## 3. Test Helpers Module

**Path**: `tests/e2e/helpers/test-helpers.ts`

Reusable opaque-box assertion utilities:
- `expectZeroHorizontalOverflow(page)`: Strictly verifies that `document.documentElement.scrollWidth <= window.innerWidth` across any viewport and scroll position.
- `expectAntiSlopPalette(page)`: Scans DOM elements to ensure ZERO ambient purple/indigo blur glow blobs (`blur-3xl`, radial gradient washes) and verifies monochrome surfaces.
- `expectNoEmojis(page)`: Scans all page text for decorative emojis (`✨`, `🚀`, `💡`, `🔥`, etc.) and asserts zero occurrences.
- `expectNoEmDashes(page)`: Asserts copy contains zero em-dash (`—`) punctuation marks.
- `getSlideVisualState(locator)`: Extracts computed `filter`, `opacity`, `transform`, and `className` to verify 4px optical blur and 50% opacity on flanking carousel cards.
- `expectSingleActiveVideoDecoder(page)`: Evaluates all `<video>` tags and asserts at most one video is decoding/playing concurrently.

---

## 4. How to Run the Tests

### 4.1 Verify Test Discovery & Syntax
```powershell
npx playwright test --list
```
*Expected Result*: Discovers 360 tests in 4 files with exit code 0.

### 4.2 Run Full Test Suite (Headless, All Projects)
```powershell
npx playwright test
```
*Note*: Automatically boots Vite dev server on `http://localhost:5173` via `webServer` block in `playwright.config.ts`.

### 4.3 Run Desktop Tests Only (Chromium 1440x900)
```powershell
npm run test:e2e:desktop
# or
npx playwright test --project=chromium
```

### 4.4 Run Mobile Viewport Tests Only (Pixel 5, 375x667)
```powershell
npm run test:e2e:mobile
# or
npx playwright test --project=mobile-chrome
```

### 4.5 Run Specific Tiers
```powershell
# Tier 1: Feature Coverage
npx playwright test tests/e2e/tier1_features.spec.ts

# Tier 2: Boundary & Corner Cases
npx playwright test tests/e2e/tier2_boundaries.spec.ts

# Tier 3: Pairwise Interactions
npx playwright test tests/e2e/tier3_interactions.spec.ts

# Tier 4: Real-World Workload Journeys
npx playwright test tests/e2e/tier4_application.spec.ts
```

### 4.6 Interactive & Headed Modes
```powershell
# Interactive Playwright UI Mode
npx playwright test --ui

# Headed Browser Mode
npx playwright test --headed

# HTML Test Report
npx playwright show-report
```

---

## 5. Pass/Fail & Invalidation Criteria

The suite evaluates with exit code 0 when all assertions succeed:
- **Immediate Failure Conditions**:
  - Any ambient purple/indigo radial blur glow blob (`blur-3xl`, `bg-purple-500/20`) detected.
  - Any decorative emoji or em-dash (`—`) found in copy.
  - Any viewport experiencing horizontal scroll overflow (`scrollWidth > innerWidth`).
  - More than one active video decoder playing concurrently.
  - Flanking carousel cards lacking 4px optical blur or ~50% opacity.
  - Failure of white studio logo to load natural dimensions.
  - Failure to navigate across `/`, `/services`, and `/contact`.
  - Failure of contact form to validate required fields and email syntax.
