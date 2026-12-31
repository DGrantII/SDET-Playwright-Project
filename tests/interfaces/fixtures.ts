import { test as base } from "@playwright/test";
import type { PlanetariumFixtures } from "./interfaces.js";
import { LoginPOM } from "../poms/loginPage.js";
import { RegistrationPOM } from "../poms/registrationPage.js";
import { HomePOM } from "../poms/homePage.js";

export const planetariumTest = base.extend<PlanetariumFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPOM = new LoginPOM(page);
        await use(loginPOM);
    },
    registrationPage: async ({ page }, use) => {
        const registrationPOM = new RegistrationPOM(page);
        await use(registrationPOM);
    },
    homePage: async ({ page }, use) => {
        const homePOM = new HomePOM(page);
        await use(homePOM);
    }
})