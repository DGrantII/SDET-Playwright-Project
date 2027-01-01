// import { expect } from "@playwright/test";
// import { planetariumTest } from "./interfaces/fixtures.js";

// planetariumTest.beforeEach(async ({ loginPage, request }) => {
//   const reset = await request.post("http://localhost:8080/reset");
//   expect(reset.ok(), "Expected database to reset").toBeTruthy();
//   await loginPage.navigateToLogin();
//   await loginPage.login("Batman", "Iamthenight1939");
// });

// planetariumTest("Testing New Tab", async ({ homePage, page, context }) => {
//   const newPage = await context.newPage();
//   await newPage.goto("http://localhost:8080/planetarium/");
//   await expect(newPage, "Expected to be on the home page").toHaveTitle("Home");
//   await expect(
//     newPage.getByRole('heading', { name: 'Welcome to the Home Page' }),
//     "Expected header to contain username"
//   ).toContainText("null");
// });