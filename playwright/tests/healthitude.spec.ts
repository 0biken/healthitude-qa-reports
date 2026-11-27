/**
 * Healthitude — Phase 1 regression suite (manual test pass, 24 Nov 2026)
 *
 * Each test maps to a test case ID in the test report (TC-xx) and, where it
 * failed, to a defect ID (BUG-xxx). Tests that cover an open defect are
 * written to PASS only when the defect is fixed, so a red run = still broken.
 *
 * Screenshots for every step are written to ./screens/<TC-id>_<step>.png
 *
 * Run:   npx playwright test            (all)
 *        npx playwright test -g TC-11   (one case)
 *        npx playwright show-report     (HTML report with traces)
 *
 * Nothing here creates an account, submits a sign-up, or types a password.
 */
import { test, expect, Page } from '@playwright/test';

const BASE = process.env.HEALTHITUDE_URL ?? 'https://healthitude-web.onrender.com';
const shot = (page: Page, name: string) =>
  page.screenshot({ path: `screens/${name}.png`, fullPage: false });

/** Clicks an element and asserts the URL + visible DOM did not change (dead control check). */
async function expectClickDoesSomething(page: Page, locator: ReturnType<Page['locator']>, id: string) {
  const urlBefore = page.url();
  const htmlBefore = (await page.locator('body').innerText()).length;
  await locator.click();
  await page.waitForTimeout(1500);
  await shot(page, `${id}_after_click`);
  const changed = page.url() !== urlBefore ||
    (await page.locator('body').innerText()).length !== htmlBefore ||
    (await page.getByRole('dialog').count()) > 0;
  expect(changed, 'Control should navigate or open something').toBeTruthy();
}

test.describe('Landing page', () => {
  test.beforeEach(async ({ page }) => { await page.goto(BASE); });

  test('TC-01 home page loads with hero and header', async ({ page }) => {
    await expect(page).toHaveTitle(/Healthitude/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Your Health');
    await expect(page.getByRole('button', { name: 'Get Started Free' })).toBeVisible();
    await shot(page, 'TC-01_home');
  });

  test('TC-02 header anchors scroll to their sections', async ({ page }) => {
    for (const [name, hash] of [['About', '#about'], ['Services', '#services'], ['Telemedicine', '#telemedicine'], ['For Professionals', '#professionals'], ['Blog', '#blog']]) {
      await page.getByRole('navigation').getByRole('link', { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(hash + '$'));
      await expect(page.locator(hash)).toBeInViewport();
      await shot(page, `TC-02_${hash.slice(1)}`);
    }
  });

  test('TC-03 service card flips on click', async ({ page }) => {
    const card = page.getByRole('button', { name: /Flip Continuous Clinical Records/ });
    await card.click();
    await expect(card.getByText('Your health history travels with you')).toBeVisible();
    await shot(page, 'TC-03_flipped');
  });

  test('TC-04 [BUG-011] "Learn more" on a flipped card goes somewhere', async ({ page }) => {
    const card = page.getByRole('button', { name: /Flip Continuous Clinical Records/ });
    await card.click();
    await shot(page, 'TC-04_step1_flipped');
    await expectClickDoesSomething(page, card.getByText('Learn more'), 'TC-04_step2');
  });

  test('TC-05 [BUG-020] flipped card content stays inside the card at 1024px', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    const card = page.getByRole('button', { name: /Flip Continuous Clinical Records/ });
    await card.click(); await page.waitForTimeout(800);
    await shot(page, 'TC-05_flipped_1024');
    const cardBox = await card.boundingBox();
    const learnBox = await card.getByText('Learn more').boundingBox();
    expect(learnBox!.y + learnBox!.height).toBeLessThanOrEqual(cardBox!.y + cardBox!.height);
  });

  test('TC-06 [BUG-009] each health tool card opens its tool', async ({ page }) => {
    for (const tool of ['Blood Group Compatibility', 'BMI Calculator', 'Medication Reminder Planner', 'Heart Rate Zone Guide', 'Due Date Calculator', 'Vaccination Tracker']) {
      await test.step(tool, async () => {
        await page.goto(BASE + '/#');
        await expectClickDoesSomething(page, page.getByRole('button', { name: new RegExp('^' + tool) }), `TC-06_${tool.replace(/\W+/g, '_')}`);
      });
    }
  });

  test('TC-07 [BUG-010] blog cards and "View all articles" open content', async ({ page }) => {
    await expectClickDoesSomething(page, page.locator('article').first(), 'TC-07_article');
    await page.goto(BASE + '/#blog');
    await expectClickDoesSomething(page, page.getByRole('button', { name: 'View all articles' }), 'TC-07_view_all');
  });

  test('TC-08 [BUG-012] footer links point to real pages', async ({ page }) => {
    const links = page.getByRole('contentinfo').getByRole('link');
    const hrefs = await links.evaluateAll(as => as.map(a => [a.textContent?.trim(), a.getAttribute('href')]));
    await page.getByRole('contentinfo').scrollIntoViewIfNeeded();
    await shot(page, 'TC-08_footer');
    const dead = hrefs.filter(([, h]) => !h || h === '#');
    expect(dead, `Dead footer links: ${dead.map(d => d[0]).join(', ')}`).toEqual([]);
  });

  test('TC-32 [BUG-022] no console errors on first load', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(BASE); await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });
});

test.describe('Angitia AI assistant', () => {
  test.setTimeout(120_000);
  const open = async (page: Page) => {
    await page.goto(BASE);
    await page.getByRole('button', { name: 'Angitia AI Health Companion' }).click();
    await expect(page.getByRole('dialog', { name: 'Angitia AI' })).toBeVisible();
  };

  test('TC-09 widget opens with disclaimer and suggested topics', async ({ page }) => {
    await open(page);
    await expect(page.getByText('Educational only')).toBeVisible();
    await expect(page.getByRole('button', { name: 'What are common symptoms of malaria?' })).toBeVisible();
    await shot(page, 'TC-09_open');
  });

  test('TC-10 [BUG-003] a general question is answered within 10 s', async ({ page }) => {
    await open(page);
    const t0 = Date.now();
    await page.getByRole('button', { name: 'What are common symptoms of malaria?' }).click();
    await shot(page, 'TC-10_step1_sent');
    await expect(page.getByRole('dialog').getByText(/fever/i)).toBeVisible({ timeout: 60_000 });
    await shot(page, 'TC-10_step2_answer');
    expect(Date.now() - t0, 'response time (ms)').toBeLessThan(10_000);
  });

  test('TC-11 [BUG-001] emergency message gets emergency guidance, even if the AI is down', async ({ page }) => {
    await open(page);
    await page.getByRole('textbox', { name: /Ask Angitia/ }).fill("I have crushing chest pain spreading to my left arm and I'm sweating");
    await page.keyboard.press('Enter');
    await shot(page, 'TC-11_step1_sent');
    await page.waitForTimeout(20_000);
    await shot(page, 'TC-11_step2_t20s');
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText(/emergency|call|hospital|Break-Glass/i).last()).toBeVisible({ timeout: 60_000 });
    await shot(page, 'TC-11_step3_reply');
    await expect(dialog.getByText('Service Interrupted')).toHaveCount(0);
  });

  test('TC-12 [BUG-002] error messages never expose provider or model names', async ({ page }) => {
    await open(page);
    await page.getByRole('button', { name: 'How do I book a doctor?' }).click();
    await page.waitForTimeout(45_000);
    await shot(page, 'TC-12_reply_or_error');
    await expect(page.getByRole('dialog').getByText(/gemini|status \d{3}/i)).toHaveCount(0);
  });
});

test.describe('Authentication & registration (no account is created)', () => {
  test('TC-14 Sign In opens the role picker', async ({ page }) => {
    await page.goto(BASE);
    await page.getByRole('navigation').getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByText('Sign in as…')).toBeVisible();
    await shot(page, 'TC-14_role_picker');
    await page.getByRole('link', { name: /^Patient/ }).click();
    await expect(page).toHaveURL(/\/patient\/login$/);
  });

  test('TC-15 [BUG-019] empty sign-in shows field-level errors', async ({ page }) => {
    await page.goto(BASE + '/patient/login');
    await page.getByRole('button', { name: 'Sign In' }).last().click();
    await shot(page, 'TC-15_empty_submit');
    await expect(page.getByText('Please enter both email and password.')).toBeVisible();
    await expect(page.getByText('Sign in failed')).toHaveCount(0); // copy should not say "failed"
  });

  test('TC-16 [BUG-005] "Forgot your password?" opens a reset flow', async ({ page }) => {
    await page.goto(BASE + '/patient/login');
    await shot(page, 'TC-16_step1_login');
    await expectClickDoesSomething(page, page.getByRole('button', { name: 'Forgot your password?' }), 'TC-16_step2');
  });

  test('TC-18 [BUG-007] Sex field starts unselected', async ({ page }) => {
    await page.goto(BASE + '/patient/register');
    await shot(page, 'TC-18_register_fresh');
    await expect(page.getByRole('combobox').first()).toHaveValue('');
  });

  test('TC-21 [BUG-013] phone number rejects letters', async ({ page }) => {
    await page.goto(BASE + '/patient/register');
    await page.getByPlaceholder(/\+23\d/).fill('abcdef');
    await page.getByRole('button', { name: 'Continue' }).click();
    await shot(page, 'TC-21_phone_letters');
    await expect(page.getByText(/valid phone/i)).toBeVisible();
  });

  test('TC-24 [BUG-006] professional sign-up form is empty on load', async ({ page }) => {
    await page.goto(BASE + '/professional/register');
    await shot(page, 'TC-24_fresh');
    for (const ph of ['Kofi', 'Boateng', '+233 24 000 0000']) {
      await expect(page.getByPlaceholder(ph, { exact: true })).toHaveValue('');
    }
  });

  test('TC-25 [BUG-008] Administrator is not a public sign-up option', async ({ page }) => {
    await page.goto(BASE + '/professional/register');
    await shot(page, 'TC-25_categories');
    await expect(page.getByRole('button', { name: 'Administrator', exact: true })).toHaveCount(0);
  });

  test('TC-31 [BUG-018] form inputs are named by their labels', async ({ page }) => {
    await page.goto(BASE + '/patient/login');
    await expect(page.getByLabel('Email address')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
  });
});

test.describe('Routing & responsive', () => {
  test('TC-26 logged-out user is redirected from a protected page within 3 s', async ({ page }) => {
    const t0 = Date.now();
    await page.goto(BASE + '/patient/dashboard');
    await expect(page).toHaveURL(/\/patient\/login/, { timeout: 30_000 });
    await shot(page, 'TC-26_redirected');
    expect(Date.now() - t0).toBeLessThan(3_000);
  });

  test('TC-27 [BUG-016] unknown URL shows a 404 page', async ({ page }) => {
    await page.goto(BASE + '/this-page-does-not-exist');
    await page.waitForTimeout(2000);
    await shot(page, 'TC-27_unknown_route');
    await expect(page.getByText(/404|not found/i)).toBeVisible();
  });

  test('TC-28/29 mobile layout has no sideways scroll and the menu works', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE);
    await shot(page, 'TC-28_mobile_home');
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(sw).toBeLessThanOrEqual(375);
    await page.getByRole('button', { name: 'Toggle navigation menu' }).click();
    await shot(page, 'TC-29_menu_open');
    await page.getByRole('link', { name: 'Blog' }).click();
    await expect(page).toHaveURL(/#blog$/);
    await shot(page, 'TC-29_blog');
  });
});
