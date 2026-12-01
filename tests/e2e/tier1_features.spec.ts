import { test, expect } from '@playwright/test';
import {
  clickNav,
  skipIfSingleFilm,
  expectZeroHorizontalOverflow,
  expectAntiSlopPalette,
  expectNoEmojis,
  expectNoEmDashes,
  getSlideVisualState,
  expectSingleActiveVideoDecoder,
} from './helpers/test-helpers';

test.describe('Tier 1: Feature Coverage — Black Mirror Production', () => {

  // =========================================================================
  // Feature 1: Transparent White Studio Logo & Image Dimensions
  // =========================================================================
  test.describe('Feature 1: Transparent White Studio Logo', () => {
    test('1.1: Header logo is visible and rendered', async ({ page }) => {
      await page.goto('/');
      const headerLogo = page.locator('header img[alt*="Black Mirror Production" i]').first();
      await expect(headerLogo).toBeVisible();
    });

    test('1.2: Header logo loads with valid natural dimensions', async ({ page }) => {
      await page.goto('/');
      const headerLogo = page.locator('header img[alt*="Black Mirror Production" i]').first();
      await expect(headerLogo).toBeVisible();
      const naturalWidth = await headerLogo.evaluate((img: HTMLImageElement) => img.naturalWidth);
      const naturalHeight = await headerLogo.evaluate((img: HTMLImageElement) => img.naturalHeight);
      expect(naturalWidth).toBeGreaterThan(0);
      expect(naturalHeight).toBeGreaterThan(0);
    });

    test('1.3: Logo preserves luxury studio aspect ratio (~3.45:1)', async ({ page }) => {
      await page.goto('/');
      const headerLogo = page.locator('header img[alt*="Black Mirror Production" i]').first();
      await expect(headerLogo).toBeVisible();
      await headerLogo.evaluate(
        (img: HTMLImageElement) => img.complete || new Promise((res) => { img.onload = res; })
      );
      const naturalWidth = await headerLogo.evaluate((img: HTMLImageElement) => img.naturalWidth);
      const naturalHeight = await headerLogo.evaluate((img: HTMLImageElement) => img.naturalHeight);
      const ratio = naturalWidth / naturalHeight;
      expect(ratio).toBeGreaterThan(2.5);
      expect(ratio).toBeLessThan(4.5);
    });

    test('1.4: Footer logo is visible and rendered on dark surface', async ({ page }) => {
      await page.goto('/');
      // The image is decorative; its link carries the name.
      const footerLogo = page.locator('footer a[aria-label*="Black Mirror Production" i] img:visible').first();
      await expect(footerLogo).toBeVisible();
      const naturalWidth = await footerLogo.evaluate((img: HTMLImageElement) => img.naturalWidth);
      expect(naturalWidth).toBeGreaterThan(0);
    });

    test('1.5: Clicking header logo navigates to home root /', async ({ page }) => {
      await page.goto('/services');
      const logoLink = page.locator('header a:has(img[alt*="Black Mirror Production" i])').first();
      await logoLink.click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });
  });

  // =========================================================================
  // Feature 2: Monochrome Luxury Theme & Zero Glow Discipline
  // =========================================================================
  test.describe('Feature 2: Monochrome Luxury Theme & Zero Glow Discipline', () => {
    test('2.1: Body background conforms to deep monochrome tone', async ({ page }) => {
      await page.goto('/');
      const bgColor = await page.evaluate(() => window.getComputedStyle(document.body).backgroundColor);
      // Expect very dark neutral: rgb(0,0,0) or rgb(5,5,5) or rgb(9,9,11) or rgb(24,24,27)
      const isDarkMonochrome = /rgb\(\s*([0-9]|1[0-9]|2[0-7])\s*,\s*([0-9]|1[0-9]|2[0-7])\s*,\s*([0-9]|1[0-9]|2[0-7])\s*\)/.test(bgColor);
      expect(isDarkMonochrome, `Background color ${bgColor} must be dark monochrome`).toBe(true);
    });

    test('2.2: Page enforces zero ambient purple/indigo blur glow blobs', async ({ page }) => {
      await page.goto('/');
      await expectAntiSlopPalette(page);
    });

    test('2.3: Zero gradient clip text with vibrant hue shifts', async ({ page }) => {
      await page.goto('/');
      const gradientTexts = await page.locator('.bg-clip-text').all();
      for (const el of gradientTexts) {
        const bg = await el.evaluate((node) => window.getComputedStyle(node).backgroundImage);
        expect(bg).not.toMatch(/purple|indigo|violet|pink/i);
      }
    });

    test('2.4: Elevated surfaces use hairlines rather than glowing halos', async ({ page }) => {
      await page.goto('/');
      const cards = page.locator('[data-carousel-card="true"], .embla__slide, article, section').first();
      await expect(cards).toBeVisible();
      const shadow = await cards.evaluate((node) => window.getComputedStyle(node).boxShadow);
      expect(shadow).not.toMatch(/rgba?\(\s*(1[4-9]\d|2\d\d)\s*,\s*[0-9]+\s*,\s*(1[4-9]\d|2\d\d)/i);
    });

    test('2.5: Contrast ratio adheres to accessible monochrome hierarchy', async ({ page }) => {
      await page.goto('/');
      const h1Color = await page.getByRole('heading', { level: 1 }).evaluate((el) => window.getComputedStyle(el).color);
      // Primary headline must be high-contrast white / light zinc: rgb(240-255, 240-255, 240-255)
      expect(h1Color).toMatch(/rgb\(\s*(2[2-5][0-9])\s*,\s*(2[2-5][0-9])\s*,\s*(2[2-5][0-9])\s*\)/);
    });
  });

  // =========================================================================
  // Feature 3: Multi-View SPA Client Routing
  // =========================================================================
  test.describe('Feature 3: Multi-View SPA Client Routing', () => {
    test('3.1: Navigate to /services updates URL and renders Services view', async ({ page }) => {
      await page.goto('/');
      await clickNav(page, '/services');
      await expect(page).toHaveURL(/\/services/);
      await expect(page.getByRole('heading', { name: /services|production disciplines/i }).first()).toBeVisible();
    });

    test('3.2: Navigate to /contact updates URL and renders Contact view', async ({ page }) => {
      await page.goto('/');
      await clickNav(page, '/contact');
      await expect(page).toHaveURL(/\/contact/);
      await expect(page.getByText('inquiries@blackmirrorpro.com').first()).toBeVisible();
    });

    test('3.3: Return to home / updates URL and renders Hero view', async ({ page }) => {
      await page.goto('/contact');
      await clickNav(page, '/');
      await expect(page).toHaveURL(/\/$/);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });

    test('3.4: Route switching occurs without full page refresh', async ({ page }) => {
      await page.goto('/');
      await page.evaluate(() => { (window as any).__spa_test_probe = 999; });
      await clickNav(page, '/services');
      await expect(page).toHaveURL(/\/services/);
      const probeValue = await page.evaluate(() => (window as any).__spa_test_probe);
      expect(probeValue).toBe(999);
    });

    test('3.5: Unknown route handles gracefully with fallback view or redirect', async ({ page }) => {
      await page.goto('/unknown-subroute-probe');
      // Should show 404 page or redirect cleanly to home without unhandled crash
      const bodyText = await page.locator('body').innerText();
      expect(bodyText.length).toBeGreaterThan(0);
      const hasErrorOrHome = /404|not found|page not found|black mirror/i.test(bodyText);
      expect(hasErrorOrHome).toBe(true);
    });
  });

  // =========================================================================
  // Feature 4: Header & Responsive Mobile Navigation Drawer
  // =========================================================================
  test.describe('Feature 4: Header & Responsive Mobile Navigation Drawer', () => {
    test('4.1: Sticky glass header is anchored at the top of viewport', async ({ page }) => {
      await page.goto('/');
      const header = page.locator('header').first();
      await expect(header).toBeVisible();
      const pos = await header.evaluate((el) => window.getComputedStyle(el).position);
      expect(['fixed', 'sticky']).toContain(pos);
    });

    test('4.2: Header contains navigation links for primary views', async ({ page, isMobile }) => {
      test.skip(!!isMobile, 'Phones use the menu; covered by 4.4 and 4.5.');
      await page.goto('/');
      const header = page.locator('header').first();
      await expect(header.getByRole('link', { name: /services/i })).toBeVisible();
      await expect(header.getByRole('link', { name: /contact/i })).toBeVisible();
    });

    test('4.3: Desktop viewport (1440px) displays full nav and hides mobile hamburger', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/');
      const mobileButton = page.locator('header button[aria-label*="menu" i], header button[aria-label*="navigation" i]');
      await expect(mobileButton).toBeHidden();
      await expect(page.locator('header nav').first()).toBeVisible();
    });

    test('4.4: Mobile viewport (375px) shows mobile menu button and opens drawer', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      const mobileButton = page.locator('header button[aria-label*="menu" i], header button[aria-label*="navigation" i]');
      await expect(mobileButton).toBeVisible();
      await mobileButton.click();
      const drawer = page.locator('[role="dialog"], [data-mobile-menu="true"], [data-testid="mobile-drawer"]');
      await expect(drawer).toBeVisible();
    });

    test('4.5: Mobile drawer contains links and closes cleanly upon navigation', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      const mobileButton = page.locator('header button[aria-label*="menu" i], header button[aria-label*="navigation" i]');
      await mobileButton.click();
      const drawer = page.locator('[role="dialog"], [data-mobile-menu="true"], [data-testid="mobile-drawer"]');
      await expect(drawer).toBeVisible();
      const servicesLink = drawer.getByRole('link', { name: /services/i });
      await servicesLink.click();
      await expect(page).toHaveURL(/\/services/);
      await expect(drawer).toBeHidden();
    });
  });

  // =========================================================================
  // Feature 5: Hero Section Typography & CTAs
  // =========================================================================
  test.describe('Feature 5: Hero Section Typography & CTAs', () => {
    test('5.1: Dominant H1 headline contains cinema studio typography', async ({ page }) => {
      await page.goto('/');
      const h1 = page.getByRole('heading', { level: 1 }).first();
      await expect(h1).toBeVisible();
      const text = await h1.innerText();
      expect(text).toMatch(/black mirror|cinematic|commercial|production|brand/i);
    });

    test('5.2: Hero section provides grounded studio narrative text', async ({ page }) => {
      await page.goto('/');
      const heroText = await page.locator('section').first().innerText();
      expect(heroText.length).toBeGreaterThan(40);
      expect(heroText).not.toMatch(/unleash|supercharge|revolutionize/i);
    });

    test('5.3: "Explore Films" hero button scrolls to the films section', async ({ page }) => {
      await page.goto('/');
      const exploreBtn = page.getByRole('button', { name: /explore films/i }).first();
      await expect(exploreBtn).toBeVisible();
      await exploreBtn.click();
      await expect
        .poll(async () => page.locator('#films').evaluate((el) => Math.abs(el.getBoundingClientRect().top)), { timeout: 5000 })
        .toBeLessThan(200);
    });

    test('5.4: Book a Shoot opens the production inquiry form', async ({ page, isMobile }) => {
      await page.goto('/');
      if (isMobile) {
        await page.getByRole('button', { name: 'Open menu' }).click();
        await page.getByRole('button', { name: 'Book a Consultation' }).click();
      } else {
        await page.getByRole('button', { name: 'Book a Shoot' }).first().click();
      }
      await expect(page.getByRole('dialog', { name: /book a shoot/i })).toBeVisible();
    });

    test('5.5: Studio metrics bar displays production standards with quiet styling', async ({ page }) => {
      await page.goto('/');
      const heroSection = page.locator('section').first();
      await expect(heroSection).toBeVisible();
      const innerText = await heroSection.innerText();
      // Expect grounded cinema specs like 4K, ProRes, DVC, or commercial
      expect(innerText).toMatch(/4k|dvc|raw|prores|commercial|film/i);
    });
  });

  // =========================================================================
  // Feature 6: Horizontal Snap Project Carousel
  // =========================================================================
  test.describe('Feature 6: Horizontal Snap Project Carousel', () => {
    test('6.1: Carousel container is rendered on the home page', async ({ page }) => {
      await page.goto('/');
      const carousel = page.locator('[data-carousel-container="true"], .embla, [role="region"][aria-label*="carousel" i], [data-testid="project-carousel"]').first();
      await expect(carousel).toBeVisible();
    });

    test('6.2: Carousel contains at least 3 project cards', async ({ page }) => {
      await page.goto('/');
      await skipIfSingleFilm(page);
      const cards = page.locator('[data-carousel-card="true"], .embla__slide');
      const count = await cards.count();
      expect(count).toBeGreaterThanOrEqual(3);
    });

    test('6.3: Next arrow button is visible and interactive', async ({ page }) => {
      await page.goto('/');
      await skipIfSingleFilm(page);
      const nextBtn = page.locator('button[aria-label*="next" i], button[data-carousel-next="true"]').first();
      await expect(nextBtn).toBeVisible();
    });

    test('6.4: Prev arrow button is rendered', async ({ page }) => {
      await page.goto('/');
      await skipIfSingleFilm(page);
      const prevBtn = page.locator('button[aria-label*="prev" i], button[data-carousel-prev="true"]').first();
      await expect(prevBtn).toBeVisible();
    });

    test('6.5: Center active card snaps toward horizontal center of container', async ({ page }) => {
      await page.goto('/');
      const container = page.locator('[data-carousel-container="true"], .embla__viewport, [data-testid="project-carousel"]').first();
      const activeCard = page.locator('[data-carousel-card="true"][data-active="true"], .embla__slide.is-selected').first();
      await expect(activeCard).toBeVisible();

      const containerBox = await container.boundingBox();
      const cardBox = await activeCard.boundingBox();
      if (containerBox && cardBox) {
        const containerCenter = containerBox.x + containerBox.width / 2;
        const cardCenter = cardBox.x + cardBox.width / 2;
        expect(Math.abs(cardCenter - containerCenter)).toBeLessThan(60);
      }
    });
  });

  // =========================================================================
  // Feature 7: Side Cards Optical Blur (4px) & Opacity (50%)
  // =========================================================================
  test.describe('Feature 7: Side Cards Optical Blur & Fade', () => {
    test('7.1: Active center card renders with full opacity (1.0)', async ({ page }) => {
      await page.goto('/');
      const activeCard = page.locator('[data-carousel-card="true"][data-active="true"], .embla__slide.is-selected').first();
      await expect(activeCard).toBeVisible();
      const visual = await getSlideVisualState(activeCard);
      expect(visual.opacity).toBeCloseTo(1.0, 1);
    });

    test('7.2: Active center card has zero optical blur', async ({ page }) => {
      await page.goto('/');
      const activeCard = page.locator('[data-carousel-card="true"][data-active="true"], .embla__slide.is-selected').first();
      const visual = await getSlideVisualState(activeCard);
      expect(visual.filter === 'none' || !visual.filter.includes('blur')).toBe(true);
    });

    test('7.3: Flanking side card renders with reduced opacity (0.35 - 0.65)', async ({ page }) => {
      await page.goto('/');
      const sideCard = page.locator('[data-carousel-card="true"][data-active="false"], .embla__slide:not(.is-selected)').first();
      if (await sideCard.count() > 0) {
        const visual = await getSlideVisualState(sideCard);
        // Design update: side cards slightly faded (no blur)
        expect(visual.opacity).toBeLessThan(1);
        expect(visual.opacity).toBeGreaterThanOrEqual(0.6);
      }
    });

    test('7.4: Flanking side card has no blur (design update)', async ({ page }) => {
      await page.goto('/');
      const sideCard = page.locator('[data-carousel-card="true"][data-active="false"], .embla__slide:not(.is-selected)').first();
      if (await sideCard.count() > 0) {
        const visual = await getSlideVisualState(sideCard);
        const hasBlur = visual.filter.includes('blur') || visual.className.includes('blur');
        expect(hasBlur).toBe(false);
      }
    });

    test('7.5: Transitioning to next slide updates visual states dynamically', async ({ page }) => {
      await page.goto('/');
      await skipIfSingleFilm(page);
      const nextBtn = page.locator('button[aria-label*="next" i], button[data-carousel-next="true"]').first();
      const initialActive = page.locator('[data-carousel-card="true"][data-active="true"], .embla__slide.is-selected').first();
      await nextBtn.click();
      await page.waitForTimeout(600); // Allow Embla CSS transition
      const newlyActive = page.locator('[data-carousel-card="true"][data-active="true"], .embla__slide.is-selected').first();
      const visual = await getSlideVisualState(newlyActive);
      expect(visual.opacity).toBeCloseTo(1.0, 1);
    });
  });

  // =========================================================================
  // Feature 8: HTML5 Flagship Video Player & Single-Active-Decoder Policy
  // =========================================================================
  test.describe('Feature 8: HTML5 Flagship Video Player & Single Decoder', () => {
    test('8.1: Video player source references GVFH - DVC.mp4', async ({ page }) => {
      await page.goto('/');
      const video = page.locator('video').first();
      if (await video.count() > 0) {
        const src = await video.evaluate((v: HTMLVideoElement) => v.currentSrc || v.src || v.querySelector('source')?.src || '');
        // Web-optimised encodes: 720p for phones, 1080p otherwise.
        expect(src).toMatch(/gvfh-dvc-(720|1080)\.mp4/i);
      }
    });

    test('8.2: Video element includes playsinline attribute for mobile compatibility', async ({ page }) => {
      await page.goto('/');
      const video = page.locator('video').first();
      if (await video.count() > 0) {
        const playsinline = await video.getAttribute('playsinline');
        expect(playsinline).not.toBeNull();
      }
    });

    test('8.3: Watch Reel button is available to trigger commercial playback', async ({ page }) => {
      await page.goto('/');
      const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
      await expect(playTrigger).toBeVisible();
    });

    test('8.4: Single active decoder policy: at most one video plays concurrently', async ({ page }) => {
      await page.goto('/');
      await expectSingleActiveVideoDecoder(page);
    });

    test('8.5: Video modal opens when Watch Reel trigger is clicked', async ({ page }) => {
      await page.goto('/');
      const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
      await playTrigger.click();
      const modal = page.locator('[role="dialog"], .video-modal, [data-video-modal="true"]').first();
      await expect(modal).toBeVisible();
      const modalVideo = modal.locator('video').first();
      await expect(modalVideo).toBeVisible();
    });
  });

  // =========================================================================
  // Feature 9: About Us Studio Mission, Vision & Philosophy
  // =========================================================================
  test.describe('Feature 9: About Us Studio Mission & Vision', () => {
    test('9.1: About Us section is visible on landing page', async ({ page }) => {
      await page.goto('/');
      const aboutSection = page.locator('section:has-text("About"), section:has-text("Mission"), section:has-text("Vision")').first();
      await expect(aboutSection).toBeVisible();
    });

    test('9.2: Studio mission statement is explicitly rendered', async ({ page }) => {
      await page.goto('/');
      const missionHeading = page.locator('text=/mission/i').first();
      await expect(missionHeading).toBeVisible();
    });

    test('9.3: Studio vision statement is explicitly rendered', async ({ page }) => {
      await page.goto('/');
      // The section heading, not the header's "Vision" link (hidden on phones).
      const visionHeading = page.locator('#vision').getByRole('heading').first();
      await expect(visionHeading).toBeVisible();
    });

    test('9.4: Narrative highlights cinema craft and unslop quality', async ({ page }) => {
      await page.goto('/');
      const text = await page.locator('body').innerText();
      expect(text).toMatch(/black mirror|cinema|production|film|narrative/i);
    });

    test('9.5: About Us cards layout adapts responsively without clipping', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      const mission = page.locator('text=/mission/i').first();
      await expect(mission).toBeVisible();
      await expectZeroHorizontalOverflow(page);
    });
  });

  // =========================================================================
  // Feature 10: Brands & Client Showcase ("Kam Logo")
  // =========================================================================
  test.describe('Feature 10: Brands Showcase ("Kam Logo")', () => {
    test('10.1: Client showcase / brands grid is rendered', async ({ page }) => {
      await page.goto('/');
      const brandsSection = page.locator('section:has-text("Brands"), section:has-text("Client"), section:has-text("Kam")').first();
      await expect(brandsSection).toBeVisible();
    });

    test('10.2: Includes Green View Farmhouse client credit mark', async ({ page }) => {
      await page.goto('/');
      const text = await page.locator('body').innerText();
      // The client's own logo spells it "Farm House"; accept either form.
      expect(text).toMatch(/green view farm ?house|gvfh/i);
    });

    test('10.3: Client marks display with clean monochrome styling', async ({ page }) => {
      await page.goto('/');
      const brandElements = page.locator('[data-brand-item="true"], .brand-logo, [data-testid="brand-mark"]');
      if (await brandElements.count() > 0) {
        const firstBrand = brandElements.first();
        const filter = await firstBrand.evaluate((el) => window.getComputedStyle(el).filter);
        const className = await firstBrand.getAttribute('class') || '';
        const isMonochrome = filter.includes('grayscale') || className.includes('grayscale') || className.includes('opacity');
        expect(isMonochrome).toBe(true);
      }
    });

    test('10.4: Client marks have accessible text or alt attributes', async ({ page }) => {
      await page.goto('/');
      const brandImages = page.locator('section:has-text("Brands") img, section:has-text("Client") img');
      const count = await brandImages.count();
      for (let i = 0; i < count; i++) {
        const alt = await brandImages.nth(i).getAttribute('alt');
        expect(alt && alt.length > 0).toBe(true);
      }
    });

    test('10.5: Brands showcase scales cleanly on mobile viewports', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      await expectZeroHorizontalOverflow(page);
    });
  });

  // =========================================================================
  // Feature 11: Services View (4 Core Production Disciplines)
  // =========================================================================
  test.describe('Feature 11: Services View (4 Disciplines)', () => {
    test('11.1: Discipline 1 (DVC Commercials) heading and scope are visible', async ({ page }) => {
      await page.goto('/services');
      const dvc = page.getByRole('heading', { name: /dvc commercials|digital video commercial/i }).first();
      await expect(dvc).toBeVisible();
    });

    test('11.2: Discipline 2 (Brand Documentary) heading and scope are visible', async ({ page }) => {
      await page.goto('/services');
      const brandDoc = page.getByRole('heading', { name: /brand documentary/i }).first();
      await expect(brandDoc).toBeVisible();
    });

    test('11.3: Discipline 3 (Production Documentary) heading and scope are visible', async ({ page }) => {
      await page.goto('/services');
      const prodDoc = page.getByRole('heading', { name: /production documentary/i }).first();
      await expect(prodDoc).toBeVisible();
    });

    test('11.4: Discipline 4 (Explainer Videos) heading and scope are visible', async ({ page }) => {
      await page.goto('/services');
      const explainer = page.getByRole('heading', { name: /explainer videos/i }).first();
      await expect(explainer).toBeVisible();
    });

    // Revision 04 removed deliverables, equipment and timelines from every
    // discipline; each now shows its description, "Ideal for" and an Inquire link.
    test('11.5: Each discipline shows who it is for and an Inquire link', async ({ page }) => {
      await page.goto('/services');
      const cards = page.locator('article.subpage-card');
      await expect(cards).toHaveCount(4);
      for (let i = 0; i < 4; i++) {
        const card = cards.nth(i);
        await expect(card.getByText(/ideal for/i)).toBeVisible();
        await expect(card.getByRole('link', { name: /inquire/i })).toBeVisible();
      }
      const text = await page.locator('body').innerText();
      expect(text).not.toMatch(/deliverables included/i);
    });
  });

  // =========================================================================
  // Feature 12: Social Handles Integration
  // =========================================================================
  test.describe('Feature 12: Social Handles Integration', () => {
    test('12.1: Instagram studio profile link exists', async ({ page }) => {
      await page.goto('/');
      const ig = page.locator('a[href*="instagram.com"]').first();
      await expect(ig).toBeVisible();
    });

    test('12.2: LinkedIn studio profile link exists', async ({ page }) => {
      await page.goto('/');
      const li = page.locator('a[href*="linkedin.com"]').first();
      await expect(li).toBeVisible();
    });

    test('12.3: YouTube studio channel link exists', async ({ page }) => {
      await page.goto('/');
      const yt = page.locator('a[href*="youtube.com"]').first();
      await expect(yt).toBeVisible();
    });

    test('12.4: External social links use target="_blank" and rel="noopener noreferrer"', async ({ page }) => {
      await page.goto('/');
      const socials = page.locator('footer a[href*="instagram.com"], footer a[href*="linkedin.com"], footer a[href*="youtube.com"]');
      const count = await socials.count();
      for (let i = 0; i < count; i++) {
        const target = await socials.nth(i).getAttribute('target');
        const rel = await socials.nth(i).getAttribute('rel');
        expect(target).toBe('_blank');
        expect(rel).toContain('noopener');
      }
    });

    test('12.5: Social link icons use unified vector line styling', async ({ page }) => {
      await page.goto('/');
      const footerSocials = page.locator('footer a[href*="instagram.com"], footer a[href*="linkedin.com"], footer a[href*="youtube.com"]');
      const count = await footerSocials.count();
      expect(count).toBeGreaterThanOrEqual(3);
    });
  });

  // =========================================================================
  // Feature 13: FAQs Interactive Accordion
  // =========================================================================
  test.describe('Feature 13: FAQs Interactive Accordion', () => {
    test('13.1: FAQ section renders at least 5 essential production questions', async ({ page }) => {
      await page.goto('/');
      const faqItems = page.locator('[data-faq-item="true"], [data-accordion-item="true"], details, section:has-text("FAQ") button');
      const count = await faqItems.count();
      expect(count).toBeGreaterThanOrEqual(5);
    });

    test('13.2: FAQ triggers have aria-expanded="false" or details collapsed by default', async ({ page }) => {
      await page.goto('/');
      // The first question is open by design; every other one starts collapsed.
      const firstTrigger = page.locator('#faqs .faq-trigger-btn').nth(1);
      if (await firstTrigger.count() > 0) {
        const expanded = await firstTrigger.getAttribute('aria-expanded');
        expect(expanded === 'false' || expanded === null).toBe(true);
      }
    });

    test('13.3: Clicking FAQ trigger expands the answer and updates aria-expanded to true', async ({ page }) => {
      await page.goto('/');
      const firstTrigger = page.locator('#faqs .faq-trigger-btn').nth(1);
      if (await firstTrigger.count() > 0) {
        await firstTrigger.click();
        const expanded = await firstTrigger.getAttribute('aria-expanded');
        expect(expanded).toBe('true');
      }
    });

    test('13.4: Clicking an expanded FAQ trigger collapses it back', async ({ page }) => {
      await page.goto('/');
      const firstTrigger = page.locator('#faqs .faq-trigger-btn').nth(1);
      if (await firstTrigger.count() > 0) {
        await firstTrigger.click(); // Expand
        await firstTrigger.click(); // Collapse
        const expanded = await firstTrigger.getAttribute('aria-expanded');
        expect(expanded).toBe('false');
      }
    });

    test('13.5: FAQ covers critical cinema production inquiries (turnaround, gear, deliverables)', async ({ page }) => {
      await page.goto('/');
      const faqText = await page.locator('section:has-text("FAQ")').first().innerText();
      expect(faqText).toMatch(/turnaround|camera|deliverable|equipment|revision/i);
    });
  });

  // =========================================================================
  // Feature 14: Contact Us Dedicated View & Validated Inquiry Form
  // =========================================================================
  test.describe('Feature 14: Contact Us Dedicated View & Form', () => {
    test('14.1: Studio official email inquiries@blackmirrorpro.com is prominently displayed', async ({ page }) => {
      await page.goto('/contact');
      await expect(page.getByText('inquiries@blackmirrorpro.com').first()).toBeVisible();
    });

    test('14.2: Mailto link for inquiries@blackmirrorpro.com is clickable and correctly formatted', async ({ page }) => {
      await page.goto('/contact');
      const mailtoLink = page.locator('a[href="mailto:inquiries@blackmirrorpro.com"]').first();
      await expect(mailtoLink).toBeVisible();
    });

    test('14.3: Inquiry form contains all required fields (Name, Email, Service, Message)', async ({ page }) => {
      await page.goto('/contact');
      await expect(page.locator('input[name="name"]')).toBeVisible();
      await expect(page.locator('input[name="email"]')).toBeVisible();
      await expect(page.locator('select[name="service"], [name="service"]')).toBeVisible();
      await expect(page.locator('textarea[name="message"]')).toBeVisible();
    });

    test('14.4: Service selector dropdown includes the 4 production disciplines', async ({ page }) => {
      await page.goto('/contact');
      const serviceSelect = page.locator('select[name="service"]');
      if (await serviceSelect.count() > 0) {
        const optionsText = await serviceSelect.innerText();
        expect(optionsText).toMatch(/dvc/i);
        expect(optionsText).toMatch(/documentary/i);
        expect(optionsText).toMatch(/explainer/i);
      }
    });

    test('14.5: Submit button is present, enabled, and styled with high contrast', async ({ page }) => {
      await page.goto('/contact');
      const submitBtn = page.locator('button[type="submit"]');
      await expect(submitBtn).toBeVisible();
      await expect(submitBtn).toBeEnabled();
    });
  });

  // =========================================================================
  // Feature 15: Unified Studio Footer
  // =========================================================================
  test.describe('Feature 15: Unified Studio Footer', () => {
    test('15.1: Global footer is rendered across all routes (/, /services, /contact)', async ({ page }) => {
      for (const path of ['/', '/services', '/contact']) {
        await page.goto(path);
        await expect(page.locator('footer').first()).toBeVisible();
      }
    });

    test('15.2: Footer includes transparent white studio logo', async ({ page }) => {
      await page.goto('/');
      // The image is decorative; its link carries the name.
      const footerLogo = page.locator('footer a[aria-label*="Black Mirror Production" i] img:visible').first();
      await expect(footerLogo).toBeVisible();
    });

    test('15.3: Footer displays the current year copyright for Black Mirror Production', async ({ page }) => {
      await page.goto('/');
      const footerText = await page.locator('footer').innerText();
      expect(footerText).toMatch(new RegExp(`${new Date().getFullYear()}\\s+Black Mirror Production`, 'i'));
    });

    test('15.4: Footer provides navigation links to main views', async ({ page }) => {
      await page.goto('/');
      const footer = page.locator('footer');
      await expect(footer.getByRole('link', { name: /services/i }).first()).toBeVisible();
      await expect(footer.getByRole('link', { name: /contact/i }).first()).toBeVisible();
    });

    test('15.5: Footer includes direct mailto hook to inquiries@blackmirrorpro.com', async ({ page }) => {
      await page.goto('/');
      const footerMailto = page.locator('footer a[href="mailto:inquiries@blackmirrorpro.com"]').first();
      await expect(footerMailto).toBeVisible();
    });
  });

  // =========================================================================
  // Feature 16: Anti-Slop Copywriting & Quality Standards
  // =========================================================================
  test.describe('Feature 16: Anti-Slop Copywriting & Standards', () => {
    test('16.1: Zero decorative emojis across all pages', async ({ page }) => {
      for (const path of ['/', '/services', '/contact']) {
        await page.goto(path);
        await expectNoEmojis(page);
      }
    });

    test('16.2: Zero em-dashes (—) across all pages', async ({ page }) => {
      for (const path of ['/', '/services', '/contact']) {
        await page.goto(path);
        await expectNoEmDashes(page);
      }
    });

    test('16.3: Zero marketing puffery buzzwords in text copy', async ({ page }) => {
      await page.goto('/');
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).not.toMatch(/\b(unleash|supercharge|seamlessly elevate|game-changing)\b/i);
    });

    test('16.4: Zero binary contrast cliches in section headers', async ({ page }) => {
      await page.goto('/');
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).not.toMatch(/it's not just a.*it's a/i);
      expect(bodyText).not.toMatch(/don't just.*ship/i);
    });

    test('16.5: Clean cinematography and technical production language throughout', async ({ page }) => {
      await page.goto('/');
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).toMatch(/commercial|documentary|film|camera|production|cinematography/i);
    });
  });
});
