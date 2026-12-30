import fs from "fs";
import { parse } from "csv-parse/sync";
import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/loginFixture.js";

// Declaring interfaces for the CSV test data
interface HappyRegistrationInterface {
    username: string,
    password: string
}

// Parsing the test data from CSV files
const happyRegistrationData = parse<HappyRegistrationInterface>(fs.readFileSync(new URL('./testData/happyUserCreation.csv', import.meta.url)), {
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
        async ({ registrationPage }) => {
            const message = await registrationPage.register(record.username, record.password);
            console.log(message);
            expect(message, "Expected alert box message to match").toEqual("Account created successfully");
        });
}