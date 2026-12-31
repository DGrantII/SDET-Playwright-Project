// import { expect } from "@playwright/test";
// import { planetariumTest } from "./interfaces/fixtures.js";

// planetariumTest.beforeEach(async ({ loginPage, homePage, request }) => {
//   const reset = await request.post("http://localhost:8080/reset");
//   expect(reset.ok(), "Expected database to reset").toBeTruthy();
//   await loginPage.navigateToLogin();
//   const message = await loginPage.login("Batman", "Iamthenight1939");
//   expect(message, "Expected login to be successful").toBeNull();
//   await homePage.selectOption("moon");
// });

// planetariumTest("Testing Moon Creation", async ({ homePage, page }) => {
//   const moonName = "Xandar";
//   const filename = "tests/imageData/JPG.jpg";
//   await homePage.createMoon(moonName, '1', filename);
//   await expect(page.getByRole('cell', { name: moonName, exact: true }), "Expected moon to exist in table").toBeVisible();
// });