# Planetarium Playwright Test Suite

An end-to-end UI test suite built with Playwright and TypeScript for the Planetarium web application. The suite validates registration, login, logout, planet and moon creation/deletion, ownership, cascade behavior, image uploads, and negative validation paths.

## Technology Stack

- Playwright Test
- TypeScript
- Java (Planetarium application server)
- CSV test data with `csv-parse`
- Chromium
- HTML Playwright reporting

## Project Structure

```text
application/
  Planetarium.jar       # Planetarium web application
  planetarium.db        # Application database
  setup-reset.sql       # Database reset setup
tests/
  *.spec.ts             # Playwright test suites
  interfaces/           # Custom fixtures and fixture types
  poms/                 # Page Object Models
  testData/             # CSV data for positive and negative cases
  imageData/            # JPG, PNG, and GIF upload fixtures
playwright.config.ts    # Test, browser, timeout, and web server settings
tsconfig.json           # TypeScript configuration
package.json            # Node dependencies
```

## Prerequisites

Install:

- [Node.js](https://nodejs.org/) and npm
- Java Runtime Environment
- Chromium

## Installation

From the project directory:

```powershell
npm install
npx playwright install chromium
```

## Running the Tests

Playwright automatically starts `application/Planetarium.jar` and waits for the application at `http://localhost:8080`.

Run the complete suite:

```powershell
npx playwright test
```

Run a specific test file:

```powershell
npx playwright test tests/registration.spec.ts
npx playwright test tests/login.spec.ts
npx playwright test tests/planet.spec.ts
npx playwright test tests/moon.spec.ts
```

Run a test in headed mode:

```powershell
npx playwright test --headed
```

Open the HTML report from a completed run:

```powershell
npx playwright show-report
```

## Test Configuration

The configuration in `playwright.config.ts` uses:

- Chromium with the Desktop Chrome viewport
- A 2-second test timeout
- A 2-second action timeout
- One worker
- Full parallel mode
- HTML reporting
- Tracing on the first retry
- Automatic application startup with `java -jar application/Planetarium.jar`

CI retries failed tests twice and sets `forbidOnly` to prevent committed `test.only` calls.

## Application Data

Several suites reset the Planetarium database before each test by calling:

```text
POST http://localhost:8080/reset
```

The reset endpoint can also be called manually while the application is running:

```powershell
curl.exe -X POST http://localhost:8080/reset
```

## Test Accounts

The login suite uses the following seeded users:

| Username | Password |
| --- | --- |
| Batman | Iamthenight1939 |
| Superman | Iamop1938 |

## Test Coverage

### Registration

- Valid and invalid usernames and passwords
- Successful account creation
- Login page navigation
- Registration dialogs and expected error messages

### Login

- Successful and unsuccessful login
- Logout
- Registration navigation
- Direct navigation protection
- Session behavior across a new browser tab

### Planets

- CSV-driven planet creation
- JPG and PNG image uploads
- Invalid names and unsupported file types
- Planet deletion
- Planet ownership

### Moons

- CSV-driven moon creation
- JPG and PNG image uploads
- Invalid moon names and planet IDs
- Unsupported file types
- Moon deletion
- Moon ownership
- Cascade deletion when a parent planet is removed

## Custom Fixtures and Page Objects

`tests/interfaces/fixtures.ts` provides shared page fixture objects:

- `loginPage`
- `registrationPage`
- `homePage`

The corresponding classes in `tests/poms/` encapsulate locators and user interactions. This keeps test cases focused on expectations and data while centralizing page behavior.