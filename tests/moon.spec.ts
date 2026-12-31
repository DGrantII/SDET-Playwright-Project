import fs from "fs";
import { parse } from "csv-parse/sync";
import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/fixtures.js";
import { HomePOM } from "./poms/homePage.js";

// Declaring interfaces for the CSV test data
interface HappyMoonCreationInterface {
    moonName:string,
    planetId:string,
    filename:string
}
interface SadMoonCreationInterface {
    moonName:string,
    planetId:string,
    filename:string,
    errorMessage:string
}

// Parsing the test data from CSV files
const happyMoonCreationData = parse<HappyMoonCreationInterface>(fs.readFileSync(new URL('./testData/happyMoonCreation.csv', import.meta.url)), {
    columns: true,
    skip_empty_lines: true
});
const sadMoonCreationData = parse<SadMoonCreationInterface>(fs.readFileSync(new URL('./testData/sadMoonCreation.csv', import.meta.url)), {
    columns: true,
    skip_empty_lines: true
});

// Logging in as Batman and resetting database before each test
planetariumTest.beforeEach(async ({ loginPage, homePage, request }) => {
    const reset = await request.post("http://localhost:8080/reset");
    expect(reset.ok(), "Expected database to reset").toBeTruthy();
    await loginPage.navigateToLogin();
    await loginPage.login("Batman", "Iamthenight1939");
    await homePage.selectOption("moon");
});

// Happy moon creation tests
for (const record of happyMoonCreationData) {
    planetariumTest(
        `Happy Moon Creation: {moonName:${record.moonName}, planetId:${record.planetId}, filename:${record.filename}}`,
        async ({ homePage, page }) => {
            await homePage.createMoon(record.moonName, record.planetId, record.filename);
            await expect(page.getByRole('cell', { name: record.moonName, exact: true}), "Expected moon to exist in table").toBeVisible();
        }
    )
}

// Sad moon creation tests
for (const record of sadMoonCreationData) {
    planetariumTest(
        `Sad Moon Creation: {moonName:${record.moonName}, planetId:${record.planetId}, filename:${record.filename}`,
        async ({ homePage, page }) => {
            if (!record.moonName) {
                record.moonName = "";
            }

            // Initialize dialog message and setting up wait for dialog
            let message = "";
            const dialogPromise = page.waitForEvent("dialog");

            // Creating a handler for the dialog box
            page.on("dialog", async dialog => {
                message = dialog.message();
                await dialog.accept();
            });

            await homePage.createMoon(record.moonName, record.planetId, record.filename);
            await dialogPromise;
            expect(message, "Expected error message to match").toEqual(record.errorMessage);
        }
    )
}

// Happy moon deletion
planetariumTest("Happy Moon Deletion: Luna", async ({ homePage, page }) => {
    const MOON_NAME = "Luna";
    await homePage.deleteMoon(MOON_NAME);
    await expect(page.getByRole('cell', { name: MOON_NAME, exact: true }), "Expected moon to no longer exist").not.toBeVisible();
});

// Sad moon deletion
[
    "Endor", "Titan", "Earth"
].forEach(moonName => {
    planetariumTest(
        `Sad Moon Deletion: ${moonName}`,
        async ({ homePage, page }) => {
            let message = "";
            const dialogPromise = page.waitForEvent("dialog");

            // Creating handler for dialog box
            page.on("dialog", async dialog => {
                message = dialog.message();
                dialog.accept();
            });

            await homePage.deleteMoon(moonName);
            await dialogPromise;
            expect(message, "Expected error message to match").toEqual("Invalid moon name");
        }
    );
});

// Cascading moon deletion
planetariumTest(
    `Cascading Moon Deletion: Earth`,
    async({ homePage, page }) => {
        await homePage.selectOption("planet");
        await homePage.deletePlanet("Earth");
        await expect (page.getByRole('cell', { name: "Luna", exact: true }), "Expected moon to no longer exist").not.toBeVisible();
    }
)

// Validate moon belongs to planet
planetariumTest("Validating Moon Ownership", async ({ homePage, page }) => {
    await homePage.createMoon('Concordia', '1');
    const rows = await homePage.getMoonRow();
    for (const row of rows) {
        await expect(row.getByRole('cell').nth(3), "Expected owner to match").toContainText('1');
    }
})