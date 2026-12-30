import fs from "fs";
import { parse } from "csv-parse/sync";
import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/fixtures.js";

// Declaring interfaces for the CSV test data
interface HappyRegistrationInterface {
    username: string,
    password: string
}
interface SadRegistrationInterface {
    username: string,
    password: string,
    errorMessage: string
}

// Parsing the test data from CSV files
const happyRegistrationData = parse<HappyRegistrationInterface>(fs.readFileSync(new URL('./testData/happyUserCreation.csv', import.meta.url)), {
    columns: true,
    skip_empty_lines: true
});
const sadRegistrationData = parse<SadRegistrationInterface>(fs.readFileSync(new URL('./testData/sadUserCreation.csv', import.meta.url)), {
    columns: true,
    skip_empty_lines: true
});

// Navigating to registration page and resetting database before each run
planetariumTest.beforeEach(async ({ registrationPage, request }) => {
    await registrationPage.navigateToRegistration();
    const reset = await request.post("http://localhost:8080/reset");
    expect(reset.ok()).toBeTruthy();
});

// Happy user registration tests
for (const record of happyRegistrationData) {
    planetariumTest(
        `Happy Registration: {username:${record.username}, password:${record.password}}`,
        async ({ registrationPage, page }) => {
            const message = await registrationPage.register(record.username, record.password);
            expect(message, "Expected alert box message to match").toEqual("Account created successfully");
            await expect(page, "Expected redirection to login page").toHaveTitle("Planetarium Login");
        }
    );
}

// Sad user registration tests
for (const record of sadRegistrationData) {
    planetariumTest(
        `Sad Registration: {username: ${record.username}, password:${record.password}}`,
        async ({ registrationPage }) => {
            const message = await registrationPage.register(record.username, record.password);
            expect(message, "Expected alert box message to match").toEqual(record.errorMessage);
        }
    );
}

// Clicking the link to return to login page test
planetariumTest("Clicking login link", async ({ registrationPage, page }) => {
    await registrationPage.navigateToLogin();
    await expect(page, "Expected to be on the login page").toHaveTitle("Planetarium Login");
});