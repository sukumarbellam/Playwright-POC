import { test, expect } from '@playwright/test';

test('Login to Salesforce', async ({ page }) => {
  await page.goto('https://test.salesforce.com/');

  await page.locator('#username').fill('sal.kishan@norcal.aaa.com.crdevqa');
  await page.locator('#password').fill('Salesforce@1234');

  await page.locator('#Login').click();

  await page.waitForLoadState('networkidle');

  await expect(page).toHaveURL(/home|lightning|setup|one\/one.app/);
});