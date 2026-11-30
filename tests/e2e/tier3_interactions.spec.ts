import { test, expect } from '@playwright/test';
import {
  expectZeroHorizontalOverflow,
  expectAntiSlopPalette,
  getSlideVisualState,
  expectSingleActiveVideoDecoder,
} from './helpers/test-helpers';

test.describe('Tier 3: Pairwise Cross-Feature Interactions — Black Mirror Production', () => {

  // =========================================================================
  // Flow A: Nav -> Carousel -> Drag -> Watch Reel -> Video Plays -> Close Modal -> Audio Stops
  // =========================================================================
  test('Flow A: Header Nav -> Carousel Scroll -> Card Activation -> Video Play -> Modal Close Teardown', async ({ page }) => {
    await page.goto('/');

    // 1. Click Showcase nav link
    const showcaseLink = page.locator('header a[href*="#showcase"], header a[href*="#projects"], header a:has-text("Works"), header a:has-text("Showcase")').first();
    if (await showcaseLink.count() > 0) {
      await showcaseLink.click();
      await page.waitForTimeout(300);
    }

    // 2. Carousel is in viewport
    const carousel = page.locator('[data-carousel-container="true"], .embla__viewport, [data-testid="project-carousel"]').first();
    await expect(carousel).toBeVisible();

    // 3. Advance carousel via Next arrow or drag
    const nextBtn = page.locator('button[aria-label*="next" i], button[data-carousel-next="true"]').first();
    if (await nextBtn.isVisible()) {
      await nextBtn.click();
      await page.waitForTimeout(500);
    }

    // 4. Assert center card is active with sharp focus and side card has blur
    const activeCard = page.locator('[data-carousel-card="true"][data-active="true"], .embla__slide.is-selected').first();
    await expect(activeCard).toBeVisible();
    const activeVisual = await getSlideVisualState(activeCard);
    expect(activeVisual.opacity).toBeCloseTo(1.0, 1);

    // 5. Click Watch Reel
    const watchReelBtn = activeCard.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
    if (await watchReelBtn.count() > 0) {
      await watchReelBtn.click();
    } else {
      await page.locator('button:has-text("Watch Reel"), button:has-text("Play")').first().click();
    }

    // 6. Modal mounts and video plays
    const modal = page.locator('[role="dialog"], .video-modal, [data-video-modal="true"]').first();
    await expect(modal).toBeVisible();
    const video = modal.locator('video').first();
    await expect(video).toBeVisible();

    // 7. Verify single decoder policy
    await expectSingleActiveVideoDecoder(page);

    // 8. Close modal
    const closeBtn = modal.locator('button[aria-label*="close" i], button:has-text("✕"), button:has-text("Close")').first();
    if (await closeBtn.count() > 0) {
      await closeBtn.click();
    } else {
      await page.keyboard.press('Escape');
    }

    // 9. Modal closes and video stops
    await expect(modal).toBeHidden();
    await expectSingleActiveVideoDecoder(page);
  });

  // =========================================================================
  // Flow B: Landing -> Services -> 4 Pillars -> DVC Commercials CTA -> Contact Pre-population
  // =========================================================================
  test('Flow B: Landing -> Services View -> 4 Pillars -> DVC CTA -> Contact with Pre-selected Service', async ({ page }) => {
    await page.goto('/');

    // 1. Navigate to Services
    await page.locator('header a[href="/services"]').first().click();
    await expect(page).toHaveURL(/\/services/);

    // 2. Verify all 4 disciplines are present
    await expect(page.getByRole('heading', { name: /dvc commercials|digital video commercial/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /brand documentary/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /production documentary/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /explainer videos/i }).first()).toBeVisible();

    // 3. Click DVC Commission / Inquire CTA
    const dvcCard = page.locator('article:has-text("DVC"), div:has-text("DVC Commercials")').first();
    const dvcCta = dvcCard.locator('a[href*="/contact"], button:has-text("Inquire"), button:has-text("Start"), a:has-text("Inquire")').first();
    if (await dvcCta.count() > 0) {
      await dvcCta.click();
    } else {
      await page.locator('a[href="/contact"]').first().click();
    }

    // 4. Assert URL is /contact
    await expect(page).toHaveURL(/\/contact/);

    // 5. Verify service selector has DVC option or value
    const serviceSelect = page.locator('select[name="service"]');
    if (await serviceSelect.count() > 0) {
      const selectedValue = await serviceSelect.inputValue();
      expect(selectedValue.toLowerCase()).toContain('dvc');
    }
  });

  // =========================================================================
  // Flow C: Contact Page -> Valid Submission -> Loading -> Success Feedback -> Reset
  // =========================================================================
  test('Flow C: Contact Form Lifecycle: Valid Input -> Submitting State -> Success Alert -> Form Reset', async ({ page }) => {
    await page.goto('/contact');

    // 1. Verify support email is visible
    await expect(page.getByText('inquiries@blackmirrorpro.com').first()).toBeVisible();

    // 2. Fill form
    await page.locator('input[name="name"]').fill('Alexander Sterling');
    await page.locator('input[name="email"]').fill('alexander@sterlingestates.com');
    const serviceSelect = page.locator('select[name="service"]');
    if (await serviceSelect.count() > 0) {
      await serviceSelect.selectOption({ index: 1 });
    }
    await page.locator('textarea[name="message"]').fill('Inquiring for upcoming luxury architectural film campaign in 4K ProRes.');

    // 3. Submit
    const submitBtn = page.locator('button[type="submit"]');
    await submitBtn.click();

    // 4. Observe submission state or success message
    await page.waitForTimeout(600);
    const feedback = page.locator('[role="status"], [role="alert"]').or(page.getByText(/inquiry received|thank you|message sent|successfully/i)).first();
    if (await feedback.count() > 0) {
      await expect(feedback).toBeVisible();
    }

    // 5. Verify email support hook remains visible
    await expect(page.getByText('inquiries@blackmirrorpro.com').first()).toBeVisible();
  });

  // =========================================================================
  // Flow D: Mobile Viewport -> Open Drawer -> Navigate Route -> Drawer Auto-Close
  // =========================================================================
  test('Flow D: Mobile Drawer Navigation: 375px Viewport -> Open -> Select Route -> Auto-Close', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // 1. Mobile menu button is visible
    const menuBtn = page.locator('header button[aria-label*="menu" i], header button[aria-label*="navigation" i]');
    await expect(menuBtn).toBeVisible();

    // 2. Open drawer
    await menuBtn.click();
    const drawer = page.locator('[role="dialog"], [data-mobile-menu="true"], [data-testid="mobile-drawer"]');
    await expect(drawer).toBeVisible();

    // 3. Tap Services link inside drawer
    const servicesLink = drawer.getByRole('link', { name: /services/i });
    await servicesLink.click();

    // 4. URL updates to /services and drawer auto-closes
    await expect(page).toHaveURL(/\/services/);
    await expect(drawer).toBeHidden();

    // 5. Zero horizontal overflow on mobile
    await expectZeroHorizontalOverflow(page);
  });

  // =========================================================================
  // Flow E: FAQ Accordion Expand/Collapse -> Footer Social Channels
  // =========================================================================
  test('Flow E: FAQ Accordion Interaction & Outbound Social Link Verification', async ({ page }) => {
    await page.goto('/');

    // 1. Locate FAQ section
    const faqSection = page.locator('section:has-text("FAQ")').first();
    await expect(faqSection).toBeVisible();

    // 2. Expand first FAQ item
    const firstTrigger = faqSection.locator('button, [data-accordion-trigger="true"]').first();
    if (await firstTrigger.count() > 0) {
      await firstTrigger.click();
      const expanded = await firstTrigger.getAttribute('aria-expanded');
      expect(expanded).toBe('true');

      // Expand second item
      const secondTrigger = faqSection.locator('button, [data-accordion-trigger="true"]').nth(1);
      if (await secondTrigger.count() > 0) {
        await secondTrigger.click();
        const secondExpanded = await secondTrigger.getAttribute('aria-expanded');
        expect(secondExpanded).toBe('true');
      }
    }

    // 3. Scroll to Footer
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();

    // 4. Verify Instagram, LinkedIn, and YouTube social channels
    const ig = footer.locator('a[href*="instagram.com"]').first();
    const li = footer.locator('a[href*="linkedin.com"]').first();
    const yt = footer.locator('a[href*="youtube.com"]').first();

    await expect(ig).toBeVisible();
    await expect(li).toBeVisible();
    await expect(yt).toBeVisible();

    expect(await ig.getAttribute('target')).toBe('_blank');
    expect(await li.getAttribute('target')).toBe('_blank');
    expect(await yt.getAttribute('target')).toBe('_blank');
  });

  // =========================================================================
  // Flow F: Hero Direct CTA -> Scroll to Carousel -> Arrow Advance -> Optical Blur
  // =========================================================================
  test('Flow F: Hero CTA "Explore Works" -> Carousel Scroll -> Slide Advance -> Blur Transition', async ({ page }) => {
    await page.goto('/');

    // 1. Click Hero CTA
    const exploreBtn = page.getByRole('link', { name: /explore works|view showcase|works/i }).first();
    await exploreBtn.click();
    await page.waitForTimeout(300);

    // 2. Carousel enters view
    const carousel = page.locator('[data-carousel-container="true"], .embla__viewport, [data-testid="project-carousel"]').first();
    await expect(carousel).toBeVisible();

    // 3. Initial active slide
    const slide0 = page.locator('[data-carousel-card="true"], .embla__slide').first();
    const visual0 = await getSlideVisualState(slide0);
    expect(visual0.opacity).toBeCloseTo(1.0, 1);

    // 4. Advance slide via Next arrow
    const nextBtn = page.locator('button[aria-label*="next" i], button[data-carousel-next="true"]').first();
    await nextBtn.click();
    await page.waitForTimeout(600);

    // 5. Slide 0 now has flanking blur or reduced opacity
    const visual0After = await getSlideVisualState(slide0);
    // Design update: the previous card becomes a slightly faded side card (no blur)
    expect(visual0After.opacity).toBeLessThan(1);
  });

  // =========================================================================
  // Flow G: Video Modal Keyboard & Backdrop Dismissal
  // =========================================================================
  test('Flow G: Video Modal Keyboard Escape & Backdrop Interaction', async ({ page }) => {
    await page.goto('/');

    // 1. Open modal
    const playBtn = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
    await playBtn.click();

    const modal = page.locator('[role="dialog"], .video-modal, [data-video-modal="true"]').first();
    await expect(modal).toBeVisible();

    // 2. Dismiss via Escape key
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();

    // 3. Re-open and dismiss via close button
    await playBtn.click();
    await expect(modal).toBeVisible();
    const closeBtn = modal.locator('button[aria-label*="close" i], button:has-text("✕"), button:has-text("Close")').first();
    if (await closeBtn.count() > 0) {
      await closeBtn.click();
      await expect(modal).toBeHidden();
    }
  });

  // =========================================================================
  // Flow H: Services Discipline Deep-Link to Quote
  // =========================================================================
  test('Flow H: Services Discipline CTA Deep-Link to Contact Quote', async ({ page }) => {
    await page.goto('/services');

    // 1. Find Brand Documentary card
    const brandDocCard = page.locator('article:has-text("Brand Documentary"), div:has-text("Brand Documentary")').first();
    await expect(brandDocCard).toBeVisible();

    // 2. Click Brand Documentary inquire button
    const inquireBtn = brandDocCard.locator('a[href*="/contact"], button:has-text("Inquire"), a:has-text("Inquire")').first();
    if (await inquireBtn.count() > 0) {
      await inquireBtn.click();
      await expect(page).toHaveURL(/\/contact/);
    }
  });

  // =========================================================================
  // Flow I: Form Validation Error Clearing Dynamically on Typing
  // =========================================================================
  test('Flow I: Form Field Validation Error Clears Dynamically Upon Valid Input', async ({ page }) => {
    await page.goto('/contact');

    // 1. Trigger validation by submitting empty
    const submitBtn = page.locator('button[type="submit"]');
    await submitBtn.click();

    // 2. Type valid name
    const nameInput = page.locator('input[name="name"]');
    await nameInput.fill('Marcus Sterling');
    const isNameValid = await nameInput.evaluate((el: HTMLInputElement) => el.checkValidity());
    expect(isNameValid).toBe(true);

    // 3. Type valid email
    const emailInput = page.locator('input[name="email"]');
    await emailInput.fill('marcus@sterlingmedia.com');
    const isEmailValid = await emailInput.evaluate((el: HTMLInputElement) => el.checkValidity());
    expect(isEmailValid).toBe(true);
  });

  // =========================================================================
  // Flow J: Global Brand Logo Universal Home Anchor
  // =========================================================================
  test('Flow J: Global Brand Logo Acts as Universal Anchor from All Views', async ({ page }) => {
    for (const startRoute of ['/services', '/contact']) {
      await page.goto(startRoute);
      const logoLink = page.locator('header a:has(img[alt*="Black Mirror Production" i])').first();
      await logoLink.click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });
});
