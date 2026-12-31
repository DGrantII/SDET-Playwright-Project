import fs from "fs";
import { parse } from "csv-parse/sync";
import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/fixtures.js";
import { HomePOM } from "./poms/homePage.js";

// Declaring interfaces for the CSV test data
interface HappyPlanetCreationInterface {
    planetName:string,
    filename:string
}
interface SadPlanetCreationInterface {
    planetName:string,
    filename:string,
    errorMessage:string
}

// Parsing the test data from CSV files
const happyPlanetCreationData = parse<HappyPlanetCreationInterface>(fs.readFileSync(new URL('./testData/happyPlanetCreation.csv', import.meta.url)), {
    columns: true,
    skip_empty_lines: true
});
const sadPlanetCreationData = parse<SadPlanetCreationInterface>(fs.readFileSync(new URL('./testData/sadPlanetCreation.csv', import.meta.url)), {
    columns: true,
    skip_empty_lines: true
});

// Logging in as Batman and resetting database before each test
planetariumTest.beforeEach(async ({ loginPage, homePage, request }) => {
    const reset = await request.post("http://localhost:8080/reset");
    expect(reset.ok(), "Expected database to reset").toBeTruthy();
    await loginPage.navigateToLogin();
    const message = await loginPage.login("Batman", "Iamthenight1939");
    expect(message, "Expected login to be successful").toBeNull();
    await homePage.selectOption("planet");
});

// Happy planet creation tests
for (const record of happyPlanetCreationData) {
    planetariumTest(
        `Happy Planet Creation: {planetName:${record.planetName}, filename:${record.filename}}`,
        async ({ homePage, page }) => {
            await homePage.createPlanet(record.planetName, record.filename);
            await expect(page.getByRole('cell', { name: record.planetName, exact: true }), "Expected planet to exist in table").toBeVisible();
        }
    )
}

// Sad planet creation tests
for (const record of sadPlanetCreationData) {
    planetariumTest(
        `Sad Planet Creation: {planetName:${record.planetName}, filename:${record.filename}}`,
        async ({ homePage, page }) => {
            if (!record.planetName) {
                record.planetName = "";
            }

            // Initializing dialog message and setting up wait for dialog
            let message:string = "";
            const dialogPromise = page.waitForEvent("dialog");

            // Creating a handler for the dialog box
            page.on("dialog", async dialog => {
                message = dialog.message();
                await dialog.accept();
            });

            await homePage.createPlanet(record.planetName, record.filename);
            await dialogPromise;
            expect(message, "Expected error message to match").toEqual(record.errorMessage);
        }
    );
}

// Happy planet deletion
planetariumTest("Happy Planet Deletion: Earth", async ({ homePage, page }) => {
    const PLANET_NAME = "Earth";
    await homePage.deletePlanet(PLANET_NAME);
    await expect(page.getByRole('cell', { name: PLANET_NAME, exact: true }), "Expected planet not to exist").not.toBeVisible();
});

// Sad planet deletion
[
    "Krypton", "Mars", "Luna"
].forEach(planetName => {
    planetariumTest(
        `Sad Planet Deletion: ${planetName}`,
        async ({ homePage, page }) => {
            let message:string = "";
            const dialogPromise = page.waitForEvent("dialog");

            // Creating handler for dialog box
            page.on("dialog", async dialog => {
                message = dialog.message();
                dialog.accept();
            });

            await homePage.deletePlanet(planetName);
            await dialogPromise;
            expect(message, "Expected error message to match").toEqual("Invalid planet name");
        }
    );
});

// Validate planet belongs to creator
planetariumTest("Validating planet ownership", async ({ homePage, page }) => {
    await homePage.createPlanet('ZDR');
    await homePage.createPlanet('Nidavellir');
    const rows = await homePage.getPlanetRow();
    for (const row of rows) {
        await expect(row.getByRole('cell').nth(3), "Expected planet ID to match").toContainText('1');
    }
});