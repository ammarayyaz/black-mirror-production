import { test, expect } from '@playwright/test';
import {
  clickNav,
  expectZeroHorizontalOverflow,
  expectAntiSlopPalette,
  expectNoEmojis,
  expectNoEmDashes,
  getSlideVisualState,
  expectSingleActiveVideoDecoder,
} from './helpers/test-helpers';

test.describe('Tier 4: Real-World Client Workloads — Black Mirror Production', () => {

  // =========================================================================
  // Scenario 1: Luxury Commercial Client Journey (Full Client Acquisition)
  // =========================================================================
  test('Scenario 1: Luxury Commercial Client Journey (End-to-End Acquisition Lifecycle)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    // Step 1: Arrive on Landing Page
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expectAntiSlopPalette(page);
    await expectNoEmojis(page);
    await expectNoEmDashes(page);

    // Step 2: Explore Works & Carousel
    const exploreCta = page.getByRole('button', { name: /explore films/i }).first();
    await exploreCta.click();
    await page.waitForTimeout(400);

    const carousel = page.locator('[data-carousel-container="true"], .embla__viewport, [data-testid="project-carousel"]').first();
    await expect(carousel).toBeVisible();

    // Verify the Green View Farm House film card exists
    const gvfhCard = page.locator('.stack-card-title', { hasText: /green view farm ?house/i }).first();
    await expect(gvfhCard).toBeVisible();

    // Advance carousel (only when there is more than one film)
    const nextBtn = page.locator('button[aria-label*="next" i], button[data-carousel-next="true"]').first();
    if (await nextBtn.isVisible()) {
      await nextBtn.click();
      await page.waitForTimeout(600);
    }

    // Step 3: Watch Commercial Reel
    const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
    await playTrigger.click();

    const modal = page.locator('[role="dialog"], .video-modal, [data-video-modal="true"]').first();
    await expect(modal).toBeVisible();
    const modalVideo = modal.locator('video').first();
    await expect(modalVideo).toBeVisible();

    // Verify single decoder
    await expectSingleActiveVideoDecoder(page);

    // Close modal
    const closeBtn = modal.locator('button[aria-label*="close" i], button:has-text("✕"), button:has-text("Close")').first();
    if (await closeBtn.count() > 0) {
      await closeBtn.click();
    } else {
      await page.keyboard.press('Escape');
    }
    await expect(modal).toBeHidden();

    // Step 4: Credibility Audit (About Us & Brands)
    const aboutHeading = page.locator('text=/about|mission|vision/i').first();
    await expect(aboutHeading).toBeVisible();

    // Step 5: Navigate to Services Page
    await clickNav(page, '/services');
    await expect(page).toHaveURL(/\/services/);
    await expect(page.getByRole('heading', { name: /dvc commercial/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /brand documentary/i }).first()).toBeVisible();

    // Step 6: Inquire about DVC Commercials
    const dvcCard = page.locator('article:has-text("DVC"), div:has-text("DVC Commercials")').first();
    const inquireBtn = dvcCard.locator('a[href*="/contact"], button:has-text("Inquire"), a:has-text("Inquire")').first();
    if (await inquireBtn.count() > 0) {
      await inquireBtn.click();
    } else {
      await page.locator('a[href="/contact"]').first().click();
    }
    await expect(page).toHaveURL(/\/contact/);

    // Step 7: Complete Commission Inquiry
    await expect(page.getByText('inquiries@blackmirrorpro.com').first()).toBeVisible();
    await page.locator('input[name="name"]').fill('Alexander Sterling');
    await page.locator('input[name="email"]').fill('alexander@sterlingestates.com');
    await page.locator('textarea[name="message"]').fill('Commissioning a flagship 4K commercial film for luxury resort development. Need multi-camera, drone cinematography, and social cuts.');

    const submitBtn = page.locator('button[type="submit"]');
    await submitBtn.click();
    await page.waitForTimeout(600);

    // Feedback confirmation
    const feedback = page.locator('[role="status"], [role="alert"]').or(page.getByText(/inquiry received|thank you|message sent|successfully/i)).first();
    if (await feedback.count() > 0) {
      await expect(feedback).toBeVisible();
    }
    await expectZeroHorizontalOverflow(page);
  });

  // =========================================================================
  // Scenario 2: Press & Industry Evaluator Journey (Design & Brand Audit)
  // =========================================================================
  test('Scenario 2: Press & Industry Evaluator Journey (Anti-Slop & Craft Quality Audit)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of ['/', '/services', '/contact']) {
      await page.goto(route);
      await page.waitForLoadState('domcontentloaded');

      // 1. Audit White Logo
      const logo = page.locator('header img[alt*="Black Mirror Production" i]').first();
      await expect(logo).toBeVisible();
      const naturalWidth = await logo.evaluate((img: HTMLImageElement) => img.naturalWidth);
      expect(naturalWidth).toBeGreaterThan(0);

      // 2. Audit Monochrome Luxury Palette & Zero Glow
      await expectAntiSlopPalette(page);

      // 3. Audit Anti-Slop Copywriting: 0 emojis, 0 em-dashes
      await expectNoEmojis(page);
      await expectNoEmDashes(page);

      // 4. Audit Zero Layout Blowout
      await expectZeroHorizontalOverflow(page);
    }

    // 5. Audit FAQ section on landing page
    await page.goto('/');
    const faqSection = page.locator('section:has-text("FAQ")').first();
    await expect(faqSection).toBeVisible();

    // 6. Audit Footer social channels
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    const socials = footer.locator('a[target="_blank"]');
    expect(await socials.count()).toBeGreaterThanOrEqual(3);
  });

  // =========================================================================
  // Scenario 3: Mobile Executive Client Journey (375px Viewport Experience)
  // =========================================================================
  test('Scenario 3: Mobile Executive Client Journey (375px Viewport Full Journey)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    // 1. Mobile Landing Page
    await page.goto('/');
    await expectZeroHorizontalOverflow(page);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // 2. Responsive Mobile Drawer Navigation
    const menuBtn = page.locator('header button[aria-label*="menu" i], header button[aria-label*="navigation" i]');
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const drawer = page.locator('[role="dialog"], [data-mobile-menu="true"], [data-testid="mobile-drawer"]');
    await expect(drawer).toBeVisible();

    // Tap Services
    await drawer.getByRole('link', { name: /services/i }).click();
    await expect(page).toHaveURL(/\/services/);
    await expect(drawer).toBeHidden();
    await expectZeroHorizontalOverflow(page);

    // 3. Return home and test mobile carousel interaction
    await page.locator('header a:has(img[alt*="Black Mirror Production" i])').first().click();
    await expect(page).toHaveURL(/\/$/);

    const carousel = page.locator('[data-carousel-container="true"], .embla__viewport, [data-testid="project-carousel"]').first();
    await expect(carousel).toBeVisible();

    // Touch advance via arrow
    const nextBtn = page.locator('button[aria-label*="next" i], button[data-carousel-next="true"]').first();
    if (await nextBtn.isVisible()) {
      await nextBtn.click();
      await page.waitForTimeout(500);
    }

    // 4. Open Mobile Video Modal
    const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
    await playTrigger.click();

    const modal = page.locator('[role="dialog"], .video-modal, [data-video-modal="true"]').first();
    await expect(modal).toBeVisible();
    await expectZeroHorizontalOverflow(page);

    // Close modal
    const closeBtn = modal.locator('button[aria-label*="close" i], button:has-text("✕"), button:has-text("Close")').first();
    if (await closeBtn.count() > 0) {
      await closeBtn.click();
    } else {
      await page.keyboard.press('Escape');
    }
    await expect(modal).toBeHidden();

    // 5. Navigate to Contact and Submit on Mobile
    await page.goto('/contact');
    await expectZeroHorizontalOverflow(page);

    await page.locator('input[name="name"]').fill('Elena Rostova');
    await page.locator('input[name="email"]').fill('elena@rostovagroup.com');
    await page.locator('textarea[name="message"]').fill('Mobile inquiry for brand documentary film production.');

    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(600);
    await expectZeroHorizontalOverflow(page);
  });

  // =========================================================================
  // Scenario 4: Fast Decision-Maker Direct Inquiry Flow (Expedited RFP)
  // =========================================================================
  test('Scenario 4: Fast Decision-Maker Direct Contact & Email Copy Journey', async ({ page }) => {
    // 1. Direct deep-link to /contact
    await page.goto('/contact');
    await expect(page).toHaveURL(/\/contact/);

    // 2. Official support email visible
    const supportEmail = page.getByText('inquiries@blackmirrorpro.com').first();
    await expect(supportEmail).toBeVisible();

    // 3. Fill fast brief
    await page.locator('input[name="name"]').fill('Julian Vance');
    await page.locator('input[name="email"]').fill('julian@vancemedia.com');
    const serviceSelect = page.locator('select[name="service"]');
    if (await serviceSelect.count() > 0) {
      await serviceSelect.selectOption({ index: 2 });
    }
    await page.locator('textarea[name="message"]').fill('Urgent RFP: Need production documentary crew for multi-day industrial shoot.');

    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(500);

    // Studio email hook remains visible
    await expect(supportEmail).toBeVisible();
  });

  // =========================================================================
  // Scenario 5: Production Agency Producer Technical Audit
  // =========================================================================
  test('Scenario 5: Technical Agency Producer Workflow & Specification Audit', async ({ page }) => {
    // 1. Audit Services specifications
    await page.goto('/services');
    // Pages load their code on demand: wait for the page itself, not the placeholder.
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const pageText = await page.locator('body').innerText();
    expect(pageText).toMatch(/4k|prores|davinci|deliverables|dvc/i);

    // 2. Audit FAQs technical answers on landing page
    await page.goto('/');
    const faqSection = page.locator('section:has-text("FAQ")').first();
    await expect(faqSection).toBeVisible();

    const faqContent = await faqSection.innerText();
    expect(faqContent).toMatch(/turnaround|camera|equipment|deliverables|revisions/i);
  });
});
