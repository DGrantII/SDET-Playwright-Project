# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: registration.spec.ts >> Sad registration: Batman, DefaultPassw0rd
- Location: tests\registration.spec.ts:45:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: "Invalid username"
Received: null
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Create Account" [level=1] [ref=e3]
  - generic [ref=e4]:
    - textbox "Username" [ref=e5]: Batman
    - textbox "Password" [ref=e6]: DefaultPassw0rd
    - button "Create" [active] [ref=e7] [cursor=pointer]
    - link "login" [ref=e8] [cursor=pointer]:
      - /url: /
```

# Test source

```ts
  1  | import fs from 'fs';
  2  | import { test, expect } from '@playwright/test';
  3  | import { RegistrationPage } from './poms/RegistrationPage.js';
  4  | import { parse } from 'csv-parse/sync';
  5  | 
  6  | // Declaring interfaces for the CSV test data to map to
  7  | interface HappyRegistrationInterface {
  8  |     username: string;
  9  |     password: string;
  10 | }
  11 | interface SadRegistrationInterface {
  12 |     username: string;
  13 |     password: string;
  14 |     errorMessage: string;
  15 | }
  16 | 
  17 | // Parsing the test data from the CSV files
  18 | const happyUserData = parse<HappyRegistrationInterface>(fs.readFileSync(new URL('./testData/happyUserCreation.csv', import.meta.url)), {
  19 |     columns: true,
  20 |     skip_empty_lines: true
  21 | });
  22 | const sadUserData = parse<SadRegistrationInterface>(fs.readFileSync(new URL('./testData/sadUserCreation.csv', import.meta.url)), {
  23 |     columns: true,
  24 |     skip_empty_lines: true
  25 | });
  26 | 
  27 | // Resetting the database before each run
  28 | test.beforeEach(async ({ request }) => {
  29 |     const reset = await request.post("http://localhost:8080/reset");
  30 |     expect(reset.ok()).toBeTruthy();
  31 | });
  32 | 
  33 | // Happy user registration tests
  34 | for (const record of happyUserData) {
  35 |     test(`Happy registration: ${record.username}, ${record.password}`, async ({ page }) => {
  36 |         const registrationPage = new RegistrationPage(page);
  37 |         await registrationPage.navigateToRegistration();
  38 |         const message = await registrationPage.register(record.username, record.password);
  39 |         expect(message).toBeNull();
  40 |     });
  41 | }
  42 | 
  43 | // Sad user registration tests
  44 | for (const record of sadUserData) {
  45 |     test(`Sad registration: ${record.username}, ${record.password}`, async ({ page }) => {
  46 |         const registrationPage = new RegistrationPage(page);
  47 |         await registrationPage.navigateToRegistration();
  48 |         const message = await registrationPage.register(record.username, record.password);
> 49 |         expect(message).toEqual(record.errorMessage);
     |                         ^ Error: expect(received).toEqual(expected) // deep equality
  50 |     });
  51 | }
```