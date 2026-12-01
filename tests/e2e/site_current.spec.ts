import { test, expect, type Page } from '@playwright/test';

/**
 * Coverage for the current site: Home link, single portfolio film,
 * Book a Shoot "sent" fallback, Contact, Careers and the client login.
 * Uses made-up test details only; nothing is sent anywhere (mailto links
 * open no mail app in the test browser).
 */

/** Opens Book a Shoot: header button on desktop, menu button on phones. */
async function openInquiry(page: Page, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('button', { name: 'Book a Consultation' }).click();
  } else {
    await page.getByRole('button', { name: 'Book a Shoot' }).first().click();
  }
}

test.describe('Header navigation', () => {
  test('Home link is first in the menu and returns to the home page', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'Desktop menu only; the phone menu is covered below.');
    await page.goto('/careers');
    const links = page.locator('.site-header-nav a');
    await expect(links.first()).toHaveText('Home');
    await links.first().click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('Phone menu lists Home first and includes Careers and Client login', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const sheet = page.locator('#site-mobile-menu');
    await expect(sheet.locator('.site-mobile-link').first()).toHaveText('Home');
    await expect(sheet.getByRole('link', { name: 'Careers' })).toBeVisible();
    await expect(sheet.getByRole('link', { name: 'Client login' })).toBeVisible();
  });
});

test.describe('Selected Works', () => {
  test('shows one portfolio film with no carousel controls', async ({ page }) => {
    await page.goto('/');
    await page.locator('#films').scrollIntoViewIfNeeded();
    await expect(page.locator('.stack-card')).toHaveCount(1);
    await expect(page.locator('.stack-arrow')).toHaveCount(0);
    await expect(page.locator('.stack-dot')).toHaveCount(0);
    await expect(page.locator('.stack-card-video')).toHaveAttribute('poster', /\.webp$/);
  });
});

test.describe('Book a Shoot', () => {
  test('keeps the brief on screen after sending, then starts fresh when reopened', async ({ page, isMobile }) => {
    await page.goto('/');
    await openInquiry(page, !!isMobile);
    await page.locator('#clientName').fill('Test Studio');
    await page.locator('#clientEmail').fill('test@example.com');
    await page.locator('#inquireForm button[type="submit"]').click();

    const sent = page.locator('.inquire-sent');
    await expect(sent).toBeVisible();
    await expect(sent.getByRole('button', { name: 'Copy brief' })).toBeVisible();
    await expect(sent.getByRole('link', { name: 'Open email again' })).toHaveAttribute('href', /^mailto:/);

    await page.keyboard.press('Escape');
    await expect(page.locator('#inquireModal')).toHaveCount(0);
    await openInquiry(page, !!isMobile);
    await expect(page.locator('#inquireForm')).toBeVisible();
    await expect(page.locator('#clientName')).toHaveValue('');
  });

  test('rejects an email without a proper domain', async ({ page, isMobile }) => {
    await page.goto('/');
    await openInquiry(page, !!isMobile);
    await page.locator('#clientName').fill('Test Studio');
    await page.locator('#clientEmail').fill('name@domain');
    await page.locator('#inquireForm button[type="submit"]').click();
    await expect(page.locator('#clientEmail-error')).toBeVisible();
  });
});

test.describe('Contact page', () => {
  test('opens straight away with no full-screen loader', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 2000 });
    await expect(page.locator('.page-loader')).toHaveCount(0);
  });
});

test.describe('Careers page', () => {
  test('job card opens the details popup and Escape closes it', async ({ page }) => {
    await page.goto('/careers');
    await expect(page.getByRole('heading', { level: 1, name: 'Join the crew' })).toBeVisible();
    await page.locator('.careers-role-card').first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Apply on the application form/ })).toHaveAttribute('href', /docs\.google\.com\/forms/);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  });

  test('general application validates required fields', async ({ page }) => {
    await page.goto('/careers');
    await page.locator('#apply form button[type="submit"]').click();
    await expect(page.locator('#career-name-error')).toBeVisible();
    await expect(page.locator('#career-email-error')).toBeVisible();
    await expect(page.locator('#career-portfolio-error')).toBeVisible();
  });
});

test.describe('Client portal login', () => {
  test('header button opens the login page without the footer', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'Header button label is hidden on phones.');
    await page.goto('/');
    await page.getByRole('link', { name: 'Client portal login' }).click();
    await expect(page).toHaveURL(/\/portal\/login$/);
    await expect(page.locator('.portal-form')).toBeVisible();
    await expect(page.locator('footer.site-footer')).toHaveCount(0);
  });

  test('validates the email, then shows the "opening soon" note and clears the password', async ({ page }) => {
    await page.goto('/portal/login');
    await page.locator('.portal-submit').click();
    await expect(page.locator('.portal-error')).toContainText('email');

    await page.locator('#portal-email').fill('test@example.com');
    await page.locator('#portal-password').fill('test-password');
    await page.locator('.portal-submit').click();
    await expect(page.locator('.portal-notice')).toBeVisible();
    await expect(page.locator('#portal-password')).toHaveValue('');
  });
});
