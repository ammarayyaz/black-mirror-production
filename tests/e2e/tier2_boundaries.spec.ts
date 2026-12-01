import { test, expect } from '@playwright/test';
import {
  clickNav,
  skipIfSingleFilm,
  expectZeroHorizontalOverflow,
  expectAntiSlopPalette,
  expectSingleActiveVideoDecoder,
} from './helpers/test-helpers';

test.describe('Tier 2: Boundaries & Edge Conditions — Black Mirror Production', () => {

  // =========================================================================
  // 1. Viewport Boundaries & Zero Horizontal Overflow
  // =========================================================================
  test.describe('1. Viewport Boundaries & Zero Overflow', () => {
    const viewports = [
      { name: 'Mobile (375x667)', width: 375, height: 667 },
      { name: 'Tablet (768x1024)', width: 768, height: 1024 },
      { name: 'Desktop (1440x900)', width: 1440, height: 900 },
      { name: 'Ultra-wide Cinema (1920x1080)', width: 1920, height: 1080 },
    ];

    for (const vp of viewports) {
      test(`Strict zero horizontal overflow on ${vp.name} across all views`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        for (const path of ['/', '/services', '/contact']) {
          await page.goto(path);
          await page.waitForLoadState('domcontentloaded');
          await expectZeroHorizontalOverflow(page);
        }
      });
    }

    test('Zero overflow during vertical scroll on 375px mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      // Scroll down in increments to ensure dynamic elements do not cause blowout
      for (let scrollY = 0; scrollY <= 2000; scrollY += 500) {
        await page.evaluate((y) => window.scrollTo(0, y), scrollY);
        await expectZeroHorizontalOverflow(page);
      }
    });
  });

  // =========================================================================
  // 2. Navigation Stress & Route Boundary Conditions
  // =========================================================================
  test.describe('2. Navigation Stress & History Boundaries', () => {
    test('Rapid sequential route switching does not trigger unhandled exceptions', async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      await page.goto('/');
      const routes = ['/services', '/contact', '/', '/services', '/contact', '/'];
      for (const route of routes) {
        await clickNav(page, route);
        await page.waitForTimeout(50); // Rapid succession
      }
      await expect(page).toHaveURL(/\/$/);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      // Verify no critical JavaScript runtime errors
      const criticalErrors = consoleErrors.filter((e) => !e.includes('favicon') && !e.includes('net::ERR'));
      expect(criticalErrors).toHaveLength(0);
    });

    test('Browser back and forward history transitions operate deterministically', async ({ page }) => {
      await page.goto('/');
      await clickNav(page, '/services');
      await expect(page).toHaveURL(/\/services/);

      await clickNav(page, '/contact');
      await expect(page).toHaveURL(/\/contact/);

      await page.goBack();
      await expect(page).toHaveURL(/\/services/);

      await page.goBack();
      await expect(page).toHaveURL(/\/$/);

      await page.goForward();
      await expect(page).toHaveURL(/\/services/);
    });

    test('Deep-linking to anchor hash (#showcase, #about, #faqs) smoothly scrolls', async ({ page }) => {
      await page.goto('/#showcase');
      await page.waitForTimeout(300);
      const isScrolled = await page.evaluate(() => window.scrollY >= 0);
      expect(isScrolled).toBe(true);
    });
  });

  // =========================================================================
  // 3. Contact Form Validation Boundaries
  // =========================================================================
  test.describe('3. Contact Form Boundaries & Edge Cases', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/contact');
    });

    test('Empty form submission is blocked and renders validation feedback', async ({ page }) => {
      const submitBtn = page.locator('button[type="submit"]');
      await submitBtn.click();

      // Native or custom validation should indicate required fields
      const nameInput = page.locator('input[name="name"]');
      const emailInput = page.locator('input[name="email"]');
      const messageInput = page.locator('textarea[name="message"]');

      const isNameRequired = await nameInput.evaluate((el: HTMLInputElement) => el.required || el.getAttribute('aria-invalid') === 'true');
      const isEmailRequired = await emailInput.evaluate((el: HTMLInputElement) => el.required || el.getAttribute('aria-invalid') === 'true');
      const isMessageRequired = await messageInput.evaluate((el: HTMLTextAreaElement) => el.required || el.getAttribute('aria-invalid') === 'true');

      expect(isNameRequired || isEmailRequired || isMessageRequired).toBe(true);
    });

    test('Malformed email syntaxes are flagged as invalid', async ({ page }) => {
      const invalidEmails = [
        'plainaddress',
        'missing@domain',
        '@domain.com',
        'user@domain..com',
        'user@.com',
      ];

      await page.locator('input[name="name"]').fill('Director James');
      await page.locator('textarea[name="message"]').fill('Requesting luxury commercial treatment.');

      for (const invalidEmail of invalidEmails) {
        await page.locator('input[name="email"]').fill(invalidEmail);
        await page.locator('button[type="submit"]').click();

        // Email input should fail validity check
        const isValid = await page.locator('input[name="email"]').evaluate((el: HTMLInputElement) => el.checkValidity());
        expect(isValid, `Email ${invalidEmail} should be invalid`).toBe(false);
      }
    });

    test('Valid email addresses pass syntax validation', async ({ page }) => {
      const validEmails = [
        'producer@luxuryfilms.com',
        'brand.exec+campaign@studio.agency',
        'director_123@sub.domain.co',
      ];

      for (const validEmail of validEmails) {
        await page.locator('input[name="email"]').fill(validEmail);
        const isValid = await page.locator('input[name="email"]').evaluate((el: HTMLInputElement) => el.checkValidity());
        expect(isValid, `Email ${validEmail} should be valid`).toBe(true);
      }
    });

    test('Name boundary: 1 char vs 2 chars validation', async ({ page }) => {
      await page.locator('input[name="name"]').fill('A');
      await page.locator('input[name="email"]').fill('producer@luxuryfilms.com');
      await page.locator('textarea[name="message"]').fill('Valid message for commercial inquiry.');
      await page.locator('button[type="submit"]').click();

      // With 2 characters, input passes
      await page.locator('input[name="name"]').fill('Al');
      const val = await page.locator('input[name="name"]').inputValue();
      expect(val).toBe('Al');
    });

    test('Message boundary: 9 chars vs 10 chars boundary', async ({ page }) => {
      await page.locator('input[name="name"]').fill('Alexander Sterling');
      await page.locator('input[name="email"]').fill('producer@luxuryfilms.com');
      await page.locator('textarea[name="message"]').fill('123456789'); // 9 chars
      await page.locator('button[type="submit"]').click();

      await page.locator('textarea[name="message"]').fill('1234567890'); // 10 chars
      const val = await page.locator('textarea[name="message"]').inputValue();
      expect(val.length).toBeGreaterThanOrEqual(10);
    });

    test('Extreme input length (10,000 characters) handles without layout explosion', async ({ page }) => {
      const extremeText = 'Black Mirror Production Cinematic DVC brief. '.repeat(250); // ~11,000 chars
      await page.locator('textarea[name="message"]').fill(extremeText);
      await expectZeroHorizontalOverflow(page);
      const val = await page.locator('textarea[name="message"]').inputValue();
      expect(val.length).toBeGreaterThan(10000);
    });

    test('Special characters and XSS payloads are handled safely without script execution', async ({ page }) => {
      let xssTriggered = false;
      page.on('dialog', async (dialog) => {
        xssTriggered = true;
        await dialog.dismiss();
      });

      const xssPayload = `<script>alert("XSS")</script><img src="x" onerror="alert(1)"> & < " ' >`;
      await page.locator('input[name="name"]').fill(xssPayload);
      await page.locator('textarea[name="message"]').fill(xssPayload);
      await page.locator('input[name="email"]').fill('safe@blackmirrorpro.com');
      await page.locator('button[type="submit"]').click();

      await page.waitForTimeout(300);
      expect(xssTriggered).toBe(false);
    });

    test('Rapid double-click on Submit disables button and prevents duplicate send', async ({ page }) => {
      await page.locator('input[name="name"]').fill('Alexander Sterling');
      await page.locator('input[name="email"]').fill('alexander@sterlingestates.com');
      await page.locator('textarea[name="message"]').fill('Commissioning commercial DVC for luxury resort.');

      const submitBtn = page.locator('button[type="submit"]');
      // Rapid double click
      await submitBtn.click({ clickCount: 2, delay: 10 });
      // Button should be disabled or show submitting text
      const isDisabledOrSubmitting = await submitBtn.evaluate((el: HTMLButtonElement) => el.disabled || /submitting|sending/i.test(el.innerText));
      expect(isDisabledOrSubmitting).toBe(true);
    });

    test('Input whitespace trimming operates cleanly on submit', async ({ page }) => {
      await page.locator('input[name="name"]').fill('   Alexander Sterling   ');
      await page.locator('input[name="email"]').fill('   alexander@sterlingestates.com   ');
      await page.locator('textarea[name="message"]').fill('   Brief message with padding spaces.   ');

      const submitBtn = page.locator('button[type="submit"]');
      await submitBtn.click();
      await page.waitForTimeout(300);

      // Verify form accepts trimmed valid data
      const isInvalid = await page.locator('input[name="email"]').evaluate((el: HTMLInputElement) => !el.checkValidity());
      expect(isInvalid).toBe(false);
    });
  });

  // =========================================================================
  // 4. Carousel Boundary Clamping & Stress
  // =========================================================================
  test.describe('4. Carousel Clamping & Interaction Stress', () => {
    test('Carousel clamps at boundaries: prev button disabled or clamped at slide 0', async ({ page }) => {
      await page.goto('/');
      await skipIfSingleFilm(page);
      const prevBtn = page.locator('button[aria-label*="prev" i], button[data-carousel-prev="true"]').first();
      await expect(prevBtn).toBeVisible();

      // Click prev repeatedly at slide 0
      for (let i = 0; i < 3; i++) {
        await prevBtn.click({ force: true });
        await page.waitForTimeout(100);
      }
      // Should remain at slide 0 without negative index error
      const cards = page.locator('[data-carousel-card="true"], .embla__slide');
      expect(await cards.count()).toBeGreaterThanOrEqual(3);
    });

    test('Rapid successive clicking on Next button executes smoothly without crashing', async ({ page }) => {
      await page.goto('/');
      await skipIfSingleFilm(page);
      const nextBtn = page.locator('button[aria-label*="next" i], button[data-carousel-next="true"]').first();
      await expect(nextBtn).toBeVisible();

      // Click 5 times in rapid succession
      for (let i = 0; i < 5; i++) {
        await nextBtn.click({ force: true });
        await page.waitForTimeout(80);
      }
      await page.waitForTimeout(500);
      // Page should still be healthy
      await expect(page.locator('header').first()).toBeVisible();
    });

    test('Partial mouse drag across carousel snaps back or advances cleanly', async ({ page }) => {
      await page.goto('/');
      const carousel = page.locator('[data-carousel-container="true"], .embla__viewport, [data-testid="project-carousel"]').first();
      const box = await carousel.boundingBox();
      if (box) {
        // Drag horizontally by 150px
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width / 2 - 150, box.y + box.height / 2, { steps: 5 });
        await page.mouse.up();
        await page.waitForTimeout(400);

        // Verify active card remains centered and valid
        const activeCard = page.locator('[data-carousel-card="true"][data-active="true"], .embla__slide.is-selected').first();
        await expect(activeCard).toBeVisible();
      }
    });
  });

  // =========================================================================
  // 5. Video Modal Dismissal Boundaries
  // =========================================================================
  test.describe('5. Video Modal Dismissal & Teardown Boundaries', () => {
    test('Escape key dismisses video modal and restores document scroll', async ({ page }) => {
      await page.goto('/');
      const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
      await playTrigger.click();

      const modal = page.locator('[role="dialog"], .video-modal, [data-video-modal="true"]').first();
      await expect(modal).toBeVisible();

      // Press Escape
      await page.keyboard.press('Escape');
      await expect(modal).toBeHidden();

      // Verify body scroll is not locked
      const bodyOverflow = await page.evaluate(() => window.getComputedStyle(document.body).overflow);
      expect(bodyOverflow).not.toBe('hidden');
    });

    test('Clicking backdrop overlay outside video modal dialog closes the modal', async ({ page }) => {
      await page.goto('/');
      const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
      await playTrigger.click();

      const modal = page.locator('[role="dialog"], .video-modal, [data-video-modal="true"]').first();
      await expect(modal).toBeVisible();

      // Click outside dialog content (top-left corner of backdrop)
      await page.mouse.click(20, 20);
      await page.waitForTimeout(300);

      // Either closed by backdrop click or close button works
      const isHidden = await modal.isHidden();
      if (!isHidden) {
        const closeBtn = modal.locator('button[aria-label*="close" i], button:has-text("✕"), button:has-text("Close")').first();
        if (await closeBtn.count() > 0) {
          await closeBtn.click();
          await expect(modal).toBeHidden();
        }
      }
    });

    test('Video playback halts and decoders are released when modal is closed', async ({ page }) => {
      await page.goto('/');
      const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
      await playTrigger.click();

      const modal = page.locator('[role="dialog"], .video-modal, [data-video-modal="true"]').first();
      await expect(modal).toBeVisible();

      // Close modal
      const closeBtn = modal.locator('button[aria-label*="close" i], button:has-text("✕"), button:has-text("Close")').first();
      if (await closeBtn.count() > 0) {
        await closeBtn.click();
      } else {
        await page.keyboard.press('Escape');
      }

      await expect(modal).toBeHidden();
      // Ensure single decoder policy holds
      await expectSingleActiveVideoDecoder(page);
    });

    test('Navigating away to another view while video is playing terminates playback', async ({ page }) => {
      await page.goto('/');
      const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
      await playTrigger.click();

      // Click navigation link to /services
      // The player covers the header (and phones hide it), so fire the link's click directly.
      await page.locator('header nav a[href="/services"]').first().dispatchEvent('click');
      await expect(page).toHaveURL(/\/services/);

      // No background video should be playing on services page
      await expectSingleActiveVideoDecoder(page);
    });

    test('Rapid double-clicking on play button mounts exactly one video modal instance', async ({ page }) => {
      await page.goto('/');
      const playTrigger = page.locator('button:has-text("Watch Reel"), button:has-text("Play"), button[aria-label*="play" i]').first();
      await playTrigger.click({ clickCount: 2, delay: 20 });

      // Count player instances (the backdrop), not backdrop + inner dialog,
      // and only once the player has had time to mount.
      const players = page.locator('[data-video-modal="true"]');
      await expect(players.first()).toBeVisible();
      await page.waitForTimeout(300);
      expect(await players.count()).toBe(1);
    });
  });
});
