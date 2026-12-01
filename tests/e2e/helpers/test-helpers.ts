import { Page, Locator, expect, test } from '@playwright/test';

/**
 * Follows a main-menu link the way a visitor would: the header links on
 * desktop, or the ☰ menu on phones and small tablets (where the header links
 * are hidden).
 */
export async function clickNav(page: Page, path: string) {
  const menuBtn = page.locator('.site-menu-btn');
  if (await menuBtn.isVisible()) {
    await menuBtn.click();
    await page.locator(`#site-mobile-menu a[href="${path}"]`).first().click();
  } else {
    await page.locator(`header nav a[href="${path}"]`).first().click();
  }
}

/**
 * The Films section currently shows a single portfolio film. Tests of the
 * multi-film carousel (arrows, swiping, side cards) skip until more films are
 * added to WORKS, then run again on their own.
 */
export async function skipIfSingleFilm(page: Page) {
  const cards = await page.locator('[data-carousel-card="true"]').count();
  test.skip(cards < 2, 'Only one portfolio film for now; carousel tests resume when more films are added.');
}

/**
 * Verifies that the document layout has strictly 0 horizontal overflow.
 * scrollWidth must be less than or equal to window.innerWidth.
 */
export async function expectZeroHorizontalOverflow(page: Page) {
  const isOverflowing = await page.evaluate(() => {
    return document.documentElement.scrollWidth > window.innerWidth;
  });
  expect(isOverflowing, 'Document layout has horizontal overflow (scrollWidth > innerWidth)').toBe(false);
}

/**
 * Verifies that the page enforces a pure monochrome palette and
 * contains ZERO ambient purple/indigo radial blur glow blobs.
 */
export async function expectAntiSlopPalette(page: Page) {
  const violations = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll('*'));
    const detected: string[] = [];
    all.forEach((el) => {
      const style = window.getComputedStyle(el);
      const bg = style.backgroundImage || style.background;
      const shadow = style.boxShadow;
      const className = el.className && typeof el.className === 'string' ? el.className : '';

      // Check for purple / indigo glow classes
      if (/purple|indigo|violet/i.test(className) && /glow|blur-2xl|blur-3xl/i.test(className)) {
        detected.push(`${el.tagName}.${className.slice(0, 30)}`);
      }

      // Check for purple / indigo radial gradient or colored box-shadow
      if (
        /rgb\(168,\s*85,\s*247\)|rgb\(99,\s*102,\s*241\)|rgb\(147,\s*51,\s*234\)|rgb\(139,\s*92,\s*246\)/i.test(bg) ||
        /rgba?\(1[4-6]\d,\s*[5-9]\d,\s*2\d\d/i.test(shadow)
      ) {
        detected.push(`${el.tagName}.${className.slice(0, 30)}`);
      }
    });
    return detected;
  });
  expect(violations, 'Detected ambient purple/indigo glow blobs or gradient slop').toHaveLength(0);
}

/**
 * Verifies that text content contains zero decorative emojis.
 */
export async function expectNoEmojis(page: Page) {
  const text = await page.evaluate(() => document.body.innerText);
  const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1FA00}-\u{1FAFF}]/u;
  expect(emojiRegex.test(text), 'Found prohibited decorative emojis in copy').toBe(false);
}

/**
 * Verifies that text content contains zero em-dashes (—).
 */
export async function expectNoEmDashes(page: Page) {
  const text = await page.evaluate(() => document.body.innerText);
  expect(text.includes('\u2014') || text.includes('—'), 'Found prohibited em-dash (—) in copy').toBe(false);
}

/**
 * Inspects computed filter, opacity, and transform on a slide locator.
 */
export async function getSlideVisualState(locator: Locator) {
  return locator.evaluate((el) => {
    const cs = window.getComputedStyle(el);
    return {
      filter: cs.filter,
      opacity: parseFloat(cs.opacity || '1'),
      transform: cs.transform,
      className: el.className,
    };
  });
}

/**
 * Verifies that at most one HTML5 video element is decoding/playing concurrently.
 */
export async function expectSingleActiveVideoDecoder(page: Page) {
  const playingCount = await page.evaluate(() => {
    const videos = Array.from(document.querySelectorAll('video'));
    return videos.filter((v) => !v.paused && !v.ended && v.currentTime > 0).length;
  });
  expect(playingCount, 'More than one video is playing concurrently (violating single-active-decoder policy)').toBeLessThanOrEqual(1);
}
