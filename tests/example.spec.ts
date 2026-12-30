import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/loginFixture.js";

planetariumTest.beforeEach(async ({ loginPage, request }) => {
  await loginPage.navigateToLogin();
  await request.post("http://localhost:8080/reset");
});

planetariumTest("Testing Login", async ({ loginPage }) => {
  const message = await loginPage.login("Batman", "Iamthenight1939");
  expect(message, "No alert message appears").toBeNull();
});

[
  {username: "DefaultUsername", password: "DefaultPassw0rd"},
  {username: "DefaultUsername2", password: "Password-_00000000000000000000"}
].forEach(({ username, password }) => {
  planetariumTest(`Test Regis: ${username}, ${password}`,async ({ registrationPage }) => {
    await registrationPage.navigateToRegistration();
    const message = await registrationPage.register(username, password);
    console.log(message);
    expect(message, "Checking message").toEqual("Account created successfully");
  });
});
