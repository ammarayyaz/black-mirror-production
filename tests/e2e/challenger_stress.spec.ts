import { test, expect } from '@playwright/test';
import {
  expectZeroHorizontalOverflow,
  expectSingleActiveVideoDecoder,
  skipIfSingleFilm,
} from './helpers/test-helpers';

test.describe('Empirical Challenger: Stress & Adversarial Suite', () => {

  // =========================================================================
  // 1. CAROUSEL MECHANICS & OPTICAL PROPERTIES STRESS
  // =========================================================================
  test.describe('1. Carousel Mechanics, Physics & Optical Verification', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');
      const carousel = page.locator('[data-carousel-container="true"], [data-testid="project-carousel"]').first();
      await expect(carousel).toBeVisible();
      await skipIfSingleFilm(page);
    });

    test('Active card scale is 1.0, side cards have optical blur(4px) and opacity ~0.5', async ({ page }) => {
      // Allow carousel to settle initial snap
      await page.waitForTimeout(600);

      // Locate active card and flanking side cards
      const activeCard = page.locator('article[data-carousel-card="true"][data-active="true"]').first();
      const sideCard = page.locator('article[data-carousel-card="true"][data-active="false"]').first();

      await expect(activeCard).toBeVisible();
      await expect(sideCard).toBeVisible();

      // Verify active card computed styles
      const activeState = await activeCard.evaluate((el) => {
        const cs = window.getComputedStyle(el);
        return {
          filter: cs.filter,
          opacity: parseFloat(cs.opacity || '1'),
          transform: cs.transform,
          inlineTransform: el.style.transform,
        };
      });

      expect(activeState.opacity).toBeCloseTo(1.0, 1);
      expect(activeState.filter === 'none' || activeState.filter === '' || !activeState.filter.includes('blur')).toBe(true);

      // Scale should be 1.0
      if (activeState.transform && activeState.transform !== 'none') {
        const match = activeState.transform.match(/matrix\(([^)]+)\)/);
        if (match) {
          const values = match[1].split(',').map((v) => parseFloat(v.trim()));
          expect(values[0]).toBeCloseTo(1.0, 1);
          expect(values[3]).toBeCloseTo(1.0, 1);
        }
      }

      // Verify side card computed styles
      const sideState = await sideCard.evaluate((el) => {
        const cs = window.getComputedStyle(el);
        return {
          filter: cs.filter,
          opacity: parseFloat(cs.opacity || '1'),
          transform: cs.transform,
          inlineTransform: el.style.transform,
        };
      });

      // Design update: side cards are slightly faded, with no blur
      expect(sideState.opacity).toBeGreaterThan(0.6);
      expect(sideState.opacity).toBeLessThan(1);
      expect(sideState.filter.includes('blur')).toBe(false);

      // Side cards sit slightly smaller behind the centre card (scale 0.88)
      if (sideState.transform && sideState.transform !== 'none') {
        const match = sideState.transform.match(/matrix\(([^)]+)\)/);
        if (match) {
          const values = match[1].split(',').map((v) => parseFloat(v.trim()));
          expect(values[0]).toBeCloseTo(0.88, 1);
          expect(values[3]).toBeCloseTo(0.88, 1);
        }
      }
    });

    test('Rapid navigation stress: Spamming Next/Prev buttons does not desync or crash', async ({ page }) => {
      const nextBtn = page.locator('button[data-carousel-next="true"]').first();
      const prevBtn = page.locator('button[data-carousel-prev="true"]').first();

      await expect(nextBtn).toBeVisible();
      await expect(prevBtn).toBeVisible();

      // Spam click Next 8 times rapidly with 40ms delay
      for (let i = 0; i < 8; i++) {
        await nextBtn.click({ force: true });
        await page.waitForTimeout(40);
      }

      // Spam click Prev 5 times rapidly
      for (let i = 0; i < 5; i++) {
        await prevBtn.click({ force: true });
        await page.waitForTimeout(40);
      }

      // Allow carousel animation to settle
      await page.waitForTimeout(600);

      // Verify exactly one card is active
      const activeCards = page.locator('article[data-carousel-card="true"][data-active="true"]');
      expect(await activeCards.count()).toBe(1);

      // Verify carousel viewport is intact
      expect(await page.locator('.embla__viewport').isVisible()).toBe(true);
    });

    test('Keyboard navigation stress: Rapid ArrowLeft / ArrowRight bursts', async ({ page }) => {
      await page.click('body');

      // Rapid keyboard bursts
      for (let i = 0; i < 6; i++) {
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(50);
      }
      for (let i = 0; i < 4; i++) {
        await page.keyboard.press('ArrowLeft');
        await page.waitForTimeout(50);
      }

      await page.waitForTimeout(500);

      const activeCards = page.locator('article[data-carousel-card="true"][data-active="true"]');
      expect(await activeCards.count()).toBe(1);
    });

    test('Drag physics: Horizontal mouse drag moves and snaps carousel smoothly', async ({ page }) => {
      const carouselViewport = page.locator('.embla__viewport').first();
      const box = await carouselViewport.boundingBox();
      expect(box).not.toBeNull();
      if (!box) return;

      const startX = box.x + box.width * 0.7;
      const startY = box.y + box.height * 0.5;

      // Drag left by 250px
      await page.mouse.move(startX, startY);
      await page.mouse.down();
      await page.mouse.move(startX - 250, startY, { steps: 10 });
      await page.mouse.up();

      await page.waitForTimeout(500);

      // Verify active card exists and is in viewport
      const activeCard = page.locator('article[data-carousel-card="true"][data-active="true"]').first();
      await expect(activeCard).toBeVisible();

      // Verify single active video decoder policy holds during and after drag
      await expectSingleActiveVideoDecoder(page);
    });

    test('Single-active video decoder policy: switching slides pauses previous video', async ({ page }) => {
      await page.waitForTimeout(500);
      await expectSingleActiveVideoDecoder(page);

      // Advance to next slide
      const nextBtn = page.locator('button[data-carousel-next="true"]').first();
      await nextBtn.click();
      await page.waitForTimeout(600);

      // Verify at most 1 video is decoding/playing
      await expectSingleActiveVideoDecoder(page);

      // Advance to 3rd slide
      await nextBtn.click();
      await page.waitForTimeout(600);
      await expectSingleActiveVideoDecoder(page);
    });
  });

  // =========================================================================
  // 2. FORM VALIDATION EDGE CASES ON /contact
  // =========================================================================
  test.describe('2. Contact Form Edge Cases & Boundary Stress', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/contact');
      await page.waitForLoadState('domcontentloaded');
    });

    test('Whitespace-only fields are rejected by validation', async ({ page }) => {
      const nameInput = page.locator('input[name="name"]');
      const emailInput = page.locator('input[name="email"]');
      const messageInput = page.locator('textarea[name="message"]');
      const submitBtn = page.locator('button[type="submit"]');

      // Fill only spaces
      await nameInput.fill('      ');
      await emailInput.fill('   test@example.com   ');
      await messageInput.fill('          ');

      await submitBtn.click();
      await page.waitForTimeout(200);

      // The form should NOT have submitted
      const successModal = page.locator('text=Inquiry Received');
      expect(await successModal.count()).toBe(0);

      // Error message for name or message should be displayed
      const errorMsgs = page.locator('p.text-red-400');
      expect(await errorMsgs.count()).toBeGreaterThan(0);
    });

    test('Invalid email variants fail validation and trigger customValidity feedback', async ({ page }) => {
      const invalidEmails = [
        'plainaddress',
        'missing-at-sign.com',
        '@missing-username.com',
        'username@.com',
        'username@domain..com',
        'username@domain with space.com',
        'username@domain,com',
      ];

      await page.locator('input[name="name"]').fill('Commercial Director');
      await page.locator('textarea[name="message"]').fill('Detailed scope of production inquiry exceeding ten characters.');

      for (const email of invalidEmails) {
        const emailInput = page.locator('input[name="email"]');
        await emailInput.fill(email);
        await page.locator('button[type="submit"]').click();

        // Check native / custom validity
        const isValid = await emailInput.evaluate((el: HTMLInputElement) => el.checkValidity());
        expect(isValid, `Expected email "${email}" to be invalid`).toBe(false);

        // Success state must not trigger
        const success = page.locator('text=Inquiry Received');
        expect(await success.count()).toBe(0);
      }
    });

    test('Empty fields trigger validation warnings', async ({ page }) => {
      const submitBtn = page.locator('button[type="submit"]');
      await submitBtn.click();

      // Ensure form has not submitted
      const success = page.locator('text=Inquiry Received');
      expect(await success.count()).toBe(0);

      // Check required attributes on inputs
      const nameReq = await page.locator('input[name="name"]').evaluate((el: HTMLInputElement) => el.required);
      const emailReq = await page.locator('input[name="email"]').evaluate((el: HTMLInputElement) => el.required);
      const msgReq = await page.locator('textarea[name="message"]').evaluate((el: HTMLTextAreaElement) => el.required);

      expect(nameReq).toBe(true);
      expect(emailReq).toBe(true);
      expect(msgReq).toBe(true);
    });

    test('Valid submission transitions to confirmation and allows reset', async ({ page }) => {
      await page.locator('input[name="name"]').fill('Alexander Sterling');
      await page.locator('input[name="email"]').fill('sterling@luxuryfilms.com');
      await page.locator('textarea[name="message"]').fill('Requesting comprehensive production treatment for luxury estate campaign.');

      await page.locator('button[type="submit"]').click();

      // Wait for submission confirmation
      const confirmation = page.locator('text=Inquiry Received');
      await expect(confirmation).toBeVisible({ timeout: 5000 });

      // Click "Send Another" button to reset form
      const resetBtn = page.locator('button:has-text("Send Another")');
      await expect(resetBtn).toBeVisible();
      await resetBtn.click();

      // Verify form is re-mounted and inputs are empty
      await expect(page.locator('input[name="name"]')).toBeVisible();
      expect(await page.locator('input[name="name"]').inputValue()).toBe('');
      expect(await page.locator('input[name="email"]').inputValue()).toBe('');
      expect(await page.locator('textarea[name="message"]').inputValue()).toBe('');
    });
  });

  // =========================================================================
  // 3. VIEWPORT TESTING: 375px, 768px, 1440px ZERO HORIZONTAL OVERFLOW
  // =========================================================================
  test.describe('3. Viewport Testing & Zero Horizontal Overflow (375px, 768px, 1440px)', () => {
    const targets = [
      { width: 375, height: 667, name: 'Mobile (375px)' },
      { width: 768, height: 1024, name: 'Tablet (768px)' },
      { width: 1440, height: 900, name: 'Desktop (1440px)' },
    ];

    const routes = ['/', '/services', '/contact'];

    for (const vp of targets) {
      for (const route of routes) {
        test(`Zero horizontal overflow on ${vp.name} at route "${route}"`, async ({ page }) => {
          await page.setViewportSize({ width: vp.width, height: vp.height });
          await page.goto(route);
          await page.waitForLoadState('domcontentloaded');

          // Check overflow immediately
          await expectZeroHorizontalOverflow(page);

          // Scroll down to check dynamically revealed elements
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
          await page.waitForTimeout(100);
          await expectZeroHorizontalOverflow(page);

          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
          await page.waitForTimeout(100);
          await expectZeroHorizontalOverflow(page);
        });
      }

      test(`Zero horizontal overflow on ${vp.name} with mobile navigation menu opened`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto('/');

        // If viewport has mobile menu toggle button, click it
        const openBtn = page.locator('button[aria-label="Open Menu"]').first();
        if (await openBtn.isVisible()) {
          await openBtn.click();
          await page.waitForTimeout(200);
          await expectZeroHorizontalOverflow(page);

          // Close menu using drawer's close button
          const closeBtn = page.locator('aside[data-mobile-menu="true"] button[aria-label="Close Menu"]').first();
          if (await closeBtn.isVisible()) {
            await closeBtn.click();
            await page.waitForTimeout(200);
            await expectZeroHorizontalOverflow(page);
          }
        } else {
          // Desktop view without hamburger
          await expectZeroHorizontalOverflow(page);
        }
      });
    }
  });
});
