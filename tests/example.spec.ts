import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/fixtures.js";

planetariumTest.beforeEach(async ({ loginPage, homePage, request }) => {
    const reset = await request.post("http://localhost:8080/reset");
    expect(reset.ok(), "Expected database to reset").toBeTruthy();
    await loginPage.navigateToLogin();
    const message = await loginPage.login("Batman", "Iamthenight1939");
    expect(message, "Expected login to be successful").toBeNull();
    await homePage.selectOption("planet");
});

planetariumTest("Testing Planet Creation", async ({ homePage }) => {
  const message = await homePage.createPlanet("Earth");
  console.log(message);
  expect(message, "message").not.toBeNull();
});

