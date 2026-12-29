import fs from 'fs';
import { test, expect } from '@playwright/test';
import { RegistrationPage } from './poms/RegistrationPage.js';
import { parse } from 'csv-parse/sync';

// Declaring interfaces for the CSV test data to map to
interface HappyRegistrationInterface {
    username: string;
    password: string;
}
interface SadRegistrationInterface {
    username: string;
    password: string;
    errorMessage: string;
}

// Parsing the test data from the CSV files
const happyUserData = parse<HappyRegistrationInterface>(fs.readFileSync(new URL('./testData/happyUserCreation.csv', import.meta.url)), {
    columns: true,
    skip_empty_lines: true
});
const sadUserData = parse<SadRegistrationInterface>(fs.readFileSync(new URL('./testData/sadUserCreation.csv', import.meta.url)), {
    columns: true,
    skip_empty_lines: true
});

// Resetting the database before each run
test.beforeEach(async ({ request }) => {
    const reset = await request.post("http://localhost:8080/reset");
    expect(reset.ok()).toBeTruthy();
});

// Happy user registration tests
for (const record of happyUserData) {
    test(`Happy registration: ${record.username}, ${record.password}`, async ({ page }) => {
        const registrationPage = new RegistrationPage(page);
        await registrationPage.navigateToRegistration();
        const message = await registrationPage.register(record.username, record.password);
        expect(message).toBeNull();
    });
}

// Sad user registration tests
for (const record of sadUserData) {
    test(`Sad registration: ${record.username}, ${record.password}`, async ({ page }) => {
        const registrationPage = new RegistrationPage(page);
        await registrationPage.navigateToRegistration();
        const message = await registrationPage.register(record.username, record.password);
        expect(message).toEqual(record.errorMessage);
    });
}