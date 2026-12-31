# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: planet.spec.ts >> Happy Planet Creation: {planetName:Alderaan, filename:tests/imageData/JPG.jpg}
- Location: tests\planet.spec.ts:40:5

# Error details

```
Error: Expected planet to exist in table

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - button "Logout" [ref=f1e2]
  - generic [ref=f1e3]:
    - heading "Welcome to the Home Page Batman" [level=1] [ref=f1e4]
    - combobox [ref=f1e5]:
      - option "Moon"
      - option "Planet" [selected]
    - generic [ref=f1e6]:
      - textbox "name for celestial body to be deleted" [ref=f1e7]
      - button "Delete" [ref=f1e8]
    - generic [ref=f1e9]:
      - textbox "Enter Planet Name" [ref=f1e10]: Alderaan
      - button "Choose File" [ref=f1e11]
      - button "Submit Planet" [active] [ref=f1e12]
  - table [ref=f1e14]:
    - rowgroup [ref=f1e15]:
      - row [ref=f1e16]:
        - columnheader "Type" [ref=f1e17]
        - columnheader "ID" [ref=f1e18]
        - columnheader "Name" [ref=f1e19]
        - columnheader "Owner" [ref=f1e20]
      - row [ref=f1e21]:
        - cell "planet" [ref=f1e22]
        - cell "1" [ref=f1e23]
        - cell "Earth" [ref=f1e24]
        - cell "1" [ref=f1e25]
        - cell [ref=f1e26]
      - row [ref=f1e28]:
        - cell "moon" [ref=f1e29]
        - cell "1" [ref=f1e30]
        - cell "Luna" [ref=f1e31]
        - cell "1" [ref=f1e32]
        - cell [ref=f1e33]
```

# Test source

```ts
  1  | import fs from "fs";
  2  | import { parse } from "csv-parse/sync";
  3  | import { expect } from "@playwright/test";
  4  | import { planetariumTest } from "./interfaces/fixtures.js";
  5  | import { HomePOM } from "./poms/HomePage.js";
  6  | 
  7  | // Declaring interfaces for the CSV test data
  8  | interface HappyPlanetCreationInterface {
  9  |     planetName:string,
  10 |     filename:string
  11 | }
  12 | interface SadPlanetCreationInterface {
  13 |     planetName:string,
  14 |     filename:string,
  15 |     errorMessage:string
  16 | }
  17 | 
  18 | // Parsing the test data from CSV files
  19 | const happyPlanetCreationData = parse<HappyPlanetCreationInterface>(fs.readFileSync(new URL('./testData/happyPlanetCreation.csv', import.meta.url)), {
  20 |     columns: true,
  21 |     skip_empty_lines: true
  22 | });
  23 | const sadPlanetCreationData = parse<SadPlanetCreationInterface>(fs.readFileSync(new URL('./testData/sadPlanetCreation.csv', import.meta.url)), {
  24 |     columns: true,
  25 |     skip_empty_lines: true
  26 | });
  27 | 
  28 | // Logging in as Batman and resetting database before each test
  29 | planetariumTest.beforeEach(async ({ loginPage, homePage, request }) => {
  30 |     const reset = await request.post("http://localhost:8080/reset");
  31 |     expect(reset.ok(), "Expected database to reset").toBeTruthy();
  32 |     await loginPage.navigateToLogin();
  33 |     const message = await loginPage.login("Batman", "Iamthenight1939");
  34 |     expect(message, "Expected login to be successful").toBeNull();
  35 |     await homePage.selectOption("planet");
  36 | });
  37 | 
  38 | // Happy planet creation tests
  39 | for (const record of happyPlanetCreationData) {
  40 |     planetariumTest(
  41 |         `Happy Planet Creation: {planetName:${record.planetName}, filename:${record.filename}}`,
  42 |         async ({ homePage }) => {
  43 |             await homePage.createPlanet(record.planetName, record.filename);
  44 |             const result = await homePage.validatePlanet(record.planetName);
  45 |             console.log(result);
> 46 |             expect(result, "Expected planet to exist in table").toBeTruthy();
     |                                                                 ^ Error: Expected planet to exist in table
  47 |         }
  48 |     )
  49 | }
  50 | 
  51 | // Sad planet creation tests
  52 | for (const record of sadPlanetCreationData) {
  53 |     planetariumTest(
  54 |         `Sad Planet Creation: {planetName:${record.planetName}, filename:${record.filename}}`,
  55 |         async ({ homePage, page }) => {
  56 |             if (!record.planetName) {
  57 |                 record.planetName = "";
  58 |             }
  59 | 
  60 |             let message:string = "";
  61 |             const dialogPromise = page.waitForEvent("dialog");
  62 | 
  63 |             page.on("dialog", async dialog => {
  64 |                 message = dialog.message();
  65 |                 await dialog.accept();
  66 |             });
  67 | 
  68 |             await homePage.createPlanet(record.planetName, record.filename);
  69 |             await dialogPromise;
  70 |             expect(message, "Expected error message to match").toEqual(record.errorMessage);
  71 |         }
  72 |     )
  73 | }
```