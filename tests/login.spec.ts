import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/fixtures.js";

// Navigating to login page before each run
planetariumTest.beforeEach(async ({ loginPage, page }) => {
    await loginPage.navigateToLogin();
    await expect(page, "Ensuring user is on login page").toHaveTitle("Planetarium Login");
});

