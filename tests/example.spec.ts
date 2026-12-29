import { test, expect } from '@playwright/test';
import { RegistrationPage } from './poms/RegistrationPage.js';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:8080');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Planetarium/);
});

test('test register', async ({ page, request }) => {
  const reset = await request.post("http://localhost:8080/reset");
  expect(reset.ok()).toBeTruthy();
  const registrationPage = new RegistrationPage(page);
  await registrationPage.navigateToRegistration();
  const message = await registrationPage.register("DefaultUsername", "DefaultPassword01");
  expect(message).toBeNull();
});
