import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/fixtures.js";

// Navigating to login page before each run
planetariumTest.beforeEach(async ({ loginPage, page }) => {
    await loginPage.navigateToLogin();
    await expect(page, "Ensuring user is on login page").toHaveTitle("Planetarium Login");
});

// Happy user login
[
    {username: "Batman", password: "Iamthenight1939"},
    {username: "Superman", password: "Iamop1938"}
].forEach(record => {
    planetariumTest(
        `Happy User Login: {username:${record.username}, password:${record.password}}`,
        async ({ loginPage, page }) => {
            await loginPage.login(record.username, record.password);
            await expect(page, "Expected redirection to home page").toHaveTitle("Home");
        }
    );
});

// Sad user login
[
    {username: "Joker", password: "Iamthenight1939"},
    {username: "Batman", password: "Iamthekite2013"}
].forEach(record => {
    planetariumTest(
        `Sad User Login: {username:${record.username}, password:${record.password}}`,
        async ({ loginPage, page }) => {
            // Initializing dialog message and setting up wait for dialog
            let message = "";
            const dialogPromise = page.waitForEvent("dialog");

            // Creating handler for the dialog box
            page.on("dialog", async dialog => {
                message = dialog.message();
                await dialog.accept();
            });

            await loginPage.login(record.username, record.password);
            await dialogPromise;
            expect(message, "Expected error message to match").toEqual("Invalid credentials");
            await expect(page, "Expected no redirection").toHaveTitle("Planetarium Login");
        }
    );
});

// Test clicking register link
planetariumTest(
    "Navigate to Registration",
    async ({ loginPage, page }) => {
        await loginPage.navigateToRegistration();
        await expect(page, "Expected to be on registration page").toHaveTitle("Account Creation");
    }
)

// Navigate to home without logging in test
planetariumTest(
    "Navigate to Home without Login",
    async ({ page }) => {
        await page.goto("http://localhost:8080/planetarium");
        await expect(page, "Expected to be redirected to login").toHaveTitle("Planetarium Login");
    }
);

// Logout test
planetariumTest(
    "Logout",
    async ({ loginPage, homePage, page }) => {
        await loginPage.login("Batman", "Iamthenight1939");
        await homePage.logout();
        await expect(page, "Expected to be redirected to login").toHaveTitle("Planetarium Login");
    }
);

// Testing opening a new tab while logged in
planetariumTest("Testing Open New Tab", async ({ loginPage, context }) => {
    await loginPage.login("Batman", "Iamthenight1939");
    const newPage = await context.newPage();
    await newPage.goto("http://localhost:8080/planetarium/");
    await expect(newPage, "Expected to be on the home page").toHaveTitle("Home");
    await expect(
        newPage.getByRole('heading', { name: 'Welcome to the Home Page' }),
        "Expected header to contain username"
    ).toContainText("Batman");
});