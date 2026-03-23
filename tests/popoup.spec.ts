import { test, expect } from '@playwright/test';

test('handle new tab', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Windows.html');

  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('#Tabbed button').click()
  ]);

  await newPage.waitForLoadState();

  await expect(newPage).toHaveURL(/.*automationtesting/);
});
