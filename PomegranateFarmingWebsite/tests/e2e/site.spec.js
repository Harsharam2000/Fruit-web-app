const { test, expect } = require('@playwright/test');

const contactPayload = {
  name: 'Ram',
  location: 'Village A',
  message: 'Leaf tips are browning after irrigation',
};

test.describe('Pomegranate Farming Website E2E', () => {
  test('loads homepage and interacts with planner', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Pomegranate Farming/);
    await expect(page.locator('[data-translate="heroTitle"]')).toBeVisible();

    await page.locator('[data-stage]').selectOption('flowering');
    await page.locator('[data-concern]').selectOption('spots');
    await page.locator('[data-translate="btnGenerateChecklist"]').click();

    await expect(page.locator('[data-result-title]')).toHaveText(/New plantation|Bahar regulation|Fruit development|Harvest/);
    await expect(page.locator('[data-result-list] li')).toHaveCountGreaterThan(0);
  });

  test('submits contact form and shows success note', async ({ page }) => {
    await page.goto('/#contact');

    await page.fill('#f-name', contactPayload.name);
    await page.fill('#f-loc', contactPayload.location);
    await page.fill('#f-msg', contactPayload.message);
    await page.click('#contact button[type="submit"]');

    await expect(page.locator('[data-form-note]')).toContainText(/Message sent|संदेश भेज दिया गया|సందేశం సర్వర్‌కి పంపబడింది/);
  });
});
