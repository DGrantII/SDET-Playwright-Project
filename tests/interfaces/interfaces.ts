import type { LoginPOM } from "../poms/loginPage.js";
import type { RegistrationPOM } from "../poms/registrationPage.js";
import type { HomePOM } from "../poms/HomePage.js";

export interface PlanetariumFixtures {
    loginPage: LoginPOM,
    registrationPage: RegistrationPOM,
    homePage: HomePOM
}