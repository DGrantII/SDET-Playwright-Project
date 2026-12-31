import fs from "fs";
import { parse } from "csv-parse/sync";
import { expect } from "@playwright/test";
import { planetariumTest } from "./interfaces/fixtures.js";
import { HomePOM } from "./poms/HomePage.js";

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
// for (const record of happyPlanetCreationData) {
//     planetariumTest(
//         `Happy Planet Creation: {planetName:${record.planetName}, filename:${record.filename}}`,
//         async ({ homePage }) => {
//             await homePage.createPlanet(record.planetName, record.filename);
//             const result = await homePage.validatePlanet(record.planetName);
//             expect(result, "Expected planet to exist in table").toBeTruthy();
//         }
//     )
// }

// Sad planet creation tests
for (const record of sadPlanetCreationData) {
    planetariumTest(
        `Sad Planet Creation: {planetName:${record.planetName}, filename:${record.filename}}`,
        async ({ homePage, page }) => {
            if (!record.planetName) {
                record.planetName = "";
            }

            let message:string = "";
            const dialogPromise = page.waitForEvent("dialog");

            page.on("dialog", async dialog => {
                message = dialog.message();
                await dialog.accept();
            });

            await homePage.createPlanet(record.planetName, record.filename);
            await dialogPromise;
            expect(message, "Expected error message to match").toEqual(record.errorMessage);
        }
    )
}