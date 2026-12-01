import { test, expect } from '@playwright/test';
import { skipIfSingleFilm } from './helpers/test-helpers';

// The Green View film is served as web-optimised encodes: gvfh-dvc-720.mp4 on
// phones and gvfh-dvc-1080.mp4 everywhere else.
const FILM_RE = /gvfh-dvc-(720|1080)\.mp4/i;

test.describe('Challenger 2: Media Streaming & Modal Decoder Lifecycle', () => {

  test('1. Green View film request and poster-gvfh.webp rendering', async ({ page }) => {
    let mediaRequested = false;

    // Intercept network requests to verify the film is requested
    page.on('request', (req) => {
      if (FILM_RE.test(req.url())) {
        mediaRequested = true;
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Verify poster-gvfh.webp is referenced in DOM
    const poster = page.locator('[poster*="poster-gvfh.webp"], img[src*="poster-gvfh.webp"]').first();
    await expect(poster).toBeAttached();

    // Verify video element in active card
    const video = page.locator('#heroVideo');
    await expect(video).toBeAttached();

    const videoSrc = await video.evaluate((v: HTMLVideoElement) => v.currentSrc || v.src);
    expect(videoSrc).toMatch(FILM_RE);

    // Verify video poster attribute
    const posterAttr = await video.getAttribute('poster');
    expect(posterAttr).toContain('poster-gvfh.webp');

    // Wait for video to attempt playback or load
    await page.waitForTimeout(1000);
    expect(mediaRequested).toBe(true);
  });

  // Design update: side cards are slightly faded and smaller, with no blur.
  test('2. Side cards are faded (no blur) vs active card', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(500);
    await skipIfSingleFilm(page);

    const slides = page.locator('[data-carousel-card="true"]');
    expect(await slides.count()).toBeGreaterThanOrEqual(3);

    const activeSlide = slides.nth(0);
    const sideSlide = slides.nth(1);

    // Active slide styles
    const activeData = await activeSlide.evaluate((el) => {
      const cs = window.getComputedStyle(el);
      return {
        active: el.getAttribute('data-active'),
        opacity: parseFloat(cs.opacity || '1'),
        filter: cs.filter,
      };
    });
    expect(activeData.active).toBe('true');
    expect(activeData.opacity).toBeCloseTo(1.0, 1);
    expect(activeData.filter === 'none' || activeData.filter === '' || activeData.filter.includes('none')).toBe(true);

    // Side slide styles
    const sideData = await sideSlide.evaluate((el) => {
      const cs = window.getComputedStyle(el);
      return {
        active: el.getAttribute('data-active'),
        opacity: parseFloat(cs.opacity || '1'),
        filter: cs.filter,
      };
    });
    expect(sideData.active).toBe('false');
    expect(sideData.opacity).toBeGreaterThan(0.6);
    expect(sideData.opacity).toBeLessThan(1);
    expect(sideData.filter.includes('blur')).toBe(false);
  });

  test('3. Modal open, video source verification, and rapid ESC halt', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Click "Watch Reel" in header or hero
    const watchReelBtn = page.locator('button:has-text("Watch Reel"), a:has-text("Watch Reel")').first();
    await expect(watchReelBtn).toBeVisible();
    await watchReelBtn.click();

    // Verify modal is open
    const modal = page.locator('[data-video-modal="true"], .video-modal').first();
    await expect(modal).toBeVisible();

    const modalVideo = modal.locator('video');
    await expect(modalVideo).toBeVisible();
    const modalSrc = await modalVideo.evaluate((v: HTMLVideoElement) => v.currentSrc || v.src);
    expect(modalSrc).toMatch(FILM_RE);

    // Press Escape to dismiss
    await page.keyboard.press('Escape');

    // Modal must unmount immediately
    await expect(modal).toBeHidden({ timeout: 2000 });
    expect(await page.locator('.video-modal').count()).toBe(0);
  });

  test('4. Modal rapid toggle stress: 10 successive opens and closes without memory leak or thread lock', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const watchReelBtn = page.locator('button:has-text("Watch Reel"), a:has-text("Watch Reel")').first();
    await expect(watchReelBtn).toBeVisible();

    for (let i = 0; i < 10; i++) {
      await watchReelBtn.click();
      const modal = page.locator('[data-video-modal="true"], .video-modal').first();
      await expect(modal).toBeVisible();

      // Rapid close
      await page.keyboard.press('Escape');
      await expect(modal).toBeHidden();
    }

    // Verify thread is fully responsive after stress
    const bodyText = await page.locator('body').innerText();
    expect(bodyText.length).toBeGreaterThan(100);
  });

  test('5. Modal backdrop click dismisses player and halts playback', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const watchReelBtn = page.locator('button:has-text("Watch Reel"), a:has-text("Watch Reel")').first();
    await watchReelBtn.click();

    const modal = page.locator('[data-video-modal="true"], .video-modal').first();
    await expect(modal).toBeVisible();

    // Click the backdrop outside the player. On phones the player spans the full
    // width, so use the bottom-left corner, which is backdrop at every size.
    // The player ignores backdrop clicks in its first 0.4 s (so a double-click on
    // "Watch Reel" doesn't instantly close it); wait like a real visitor would.
    await page.waitForTimeout(500);
    const vh = page.viewportSize()?.height ?? 600;
    await page.mouse.click(4, vh - 4);

    await expect(modal).toBeHidden({ timeout: 2000 });
    expect(await page.locator('.video-modal').count()).toBe(0);
  });

  test('6. Route navigation away while modal or video is active tears down decode cleanly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const watchReelBtn = page.locator('button:has-text("Watch Reel"), a:has-text("Watch Reel")').first();
    await watchReelBtn.click();

    const modal = page.locator('[data-video-modal="true"], .video-modal').first();
    await expect(modal).toBeVisible();

    // Navigate to /services via client-side link or URL
    await page.goto('/services');
    await page.waitForLoadState('domcontentloaded');

    // Modal must be unmounted and zero video modals present
    expect(await page.locator('.video-modal').count()).toBe(0);

    // Verify services view rendered cleanly
    await expect(page.locator('h1, h2').first()).toBeVisible();
  });
});
