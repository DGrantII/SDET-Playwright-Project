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

planetariumTest("Testing Planet Creation", async ({ homePage, page }) => {
  let message:string = "";
  let count = 0;
  const dialogPromise = page.waitForEvent("dialog");
            page.on("dialog", async dialog => {
              count++;
                message = "Invalid planet name";
                console.log(`Inside: ${message}`);
                await dialog.accept();
            });
  await page.pause();
  await homePage.createPlanet("Earth");
  await dialogPromise;
  console.log(`Ouside: ${message}`);
  console.log(`Count: ${count}`);
  expect(message, "Expected error message to match").toEqual("Invalid planet name");
});

