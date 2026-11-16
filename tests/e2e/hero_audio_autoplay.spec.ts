import { test, expect } from '@playwright/test';

test.describe('Hero Section Automatic Audio Playback on Landing', () => {
  test('Hero video automatically plays with sound on website landing', async ({ page }) => {
    // Navigate to homepage (landing on the website)
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Find the hero video element
    const heroVideo = page.locator('#heroVideo');
    await expect(heroVideo).toBeAttached();

    // Wait a brief moment for video metadata and autoplay initialization
    await page.waitForTimeout(800);

    // Verify video properties on landing:
    const videoState = await heroVideo.evaluate((v: HTMLVideoElement) => ({
      paused: v.paused,
      muted: v.muted,
      volume: v.volume,
      src: v.currentSrc || v.src,
      readyState: v.readyState,
    }));

    // Video must reference GVFH - DVC.mp4
    expect(videoState.src).toMatch(/GVFH.*DVC\.mp4/i);

    // CRITICAL: Sound must automatically be UNMUTED on landing
    expect(videoState.muted, 'Hero video should automatically be unmuted on landing').toBe(false);
    expect(videoState.volume, 'Hero video volume should be at 1.0').toBe(1.0);

    // Verify hero sound button indicates active sound
    const soundLabel = page.locator('#soundLabel');
    await expect(soundLabel).toHaveText(/Sound/i);
    expect(await soundLabel.innerText()).not.toBe('Muted');

    // Verify animated sound wave bars are displayed
    const soundWave = page.locator('#soundToggleBtn .nav-sound-wave');
    await expect(soundWave).toBeVisible();

    // Verify LeftNavbar sound button is also unmuted on desktop (> 768px)
    const isDesktop = (page.viewportSize()?.width || 0) > 768;
    if (isDesktop) {
      const leftSoundWave = page.locator('#leftSoundToggleBtn .nav-sound-wave');
      await expect(leftSoundWave).toBeVisible();
    }
  });

  test('Sound toggle button mutes and unmutes hero audio', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(500);

    const heroVideo = page.locator('#heroVideo');
    const soundToggleBtn = page.locator('#soundToggleBtn');
    const soundLabel = page.locator('#soundLabel');

    // Initially unmuted
    expect(await heroVideo.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
    expect(await soundLabel.innerText()).toBe('Sound');

    // Click to mute
    await soundToggleBtn.click();
    await page.waitForTimeout(200);

    expect(await heroVideo.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true);
    expect(await soundLabel.innerText()).toBe('Muted');

    // Click to unmute
    await soundToggleBtn.click();
    await page.waitForTimeout(200);

    expect(await heroVideo.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
    expect(await soundLabel.innerText()).toBe('Sound');
  });

  test('Keyboard shortcut [M] toggles audio state', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(500);

    const heroVideo = page.locator('#heroVideo');
    const soundLabel = page.locator('#soundLabel');

    // Initially unmuted
    expect(await heroVideo.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);

    // Press 'm' to mute
    await page.keyboard.press('m');
    await page.waitForTimeout(200);
    expect(await heroVideo.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true);
    expect(await soundLabel.innerText()).toBe('Muted');

    // Press 'm' to unmute
    await page.keyboard.press('m');
    await page.waitForTimeout(200);
    expect(await heroVideo.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
    expect(await soundLabel.innerText()).toBe('Sound');
  });

  test('Clicking hero video viewport unmutes audio if muted', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(500);

    const heroVideo = page.locator('#heroVideo');
    const soundToggleBtn = page.locator('#soundToggleBtn');

    // First mute it
    await soundToggleBtn.click();
    expect(await heroVideo.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true);

    // Click on hero video wrapper
    const heroWrapper = page.locator('#heroVideoWrapper');
    await heroWrapper.click();
    await page.waitForTimeout(200);

    // Should now be unmuted
    expect(await heroVideo.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
  });
});
