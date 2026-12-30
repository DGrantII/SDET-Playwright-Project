// import { type Locator, type Page, type Dialog } from "@playwright/test";
// import { LoginPOM } from "./loginPage.js";

// export class HomePOM {
//     readonly page: Page;
//     readonly logoutButton: Locator;
//     readonly dropdown: Locator;
//     readonly deleteInput: Locator;
//     readonly deleteButton: Locator;

//     /**
//      * Used to initialize the Home POM
//      * @param page The page fixture
//      */
//     constructor(page: Page) {
//         this.page = page;
//         this.logoutButton = page.getByRole('button', { name: 'Logout' });
//         this.dropdown = page.locator('#locationSelect');
//         this.deleteInput = page.getByRole('textbox', { name: 'name for celestial body to be' });
//         this.deleteButton = page.getByRole('button', { name: 'Delete' });
//     }

//     /**
//      * Method to login as Batman
//      */
//     async loginAsBatman(): Promise<string | null> {
//         const loginPage = new LoginPage(this.page);
//         await loginPage.navigateToLogin();
//         const message = await loginPage.login("Batman", "Iamthenight1939");
//         return message;
//     }

//     /**
//      * Method to login as Superman
//      */
//     async loginAsSuperman(): Promise<string | null> {
//         const loginPage = new LoginPage(this.page);
//         await loginPage.navigateToLogin();
//         const message = await loginPage.login("Superman", "Iamop1938");
//         return message;
//     }

//     /**
//      * Method to click the logout button
//      */
//     async logout() {
//         await this.logoutButton.click();
//     }

//     /**
//      * Method to select a value from the dropdown
//      * @param value The value to select: either "planet" or "moon"
//      */
//     async selectOption(value: string) {
//         await this.dropdown.selectOption(value);
//     }

//     /**
//      * Method to delete a planet or moon
//      * @param name The name of the planet or moon to delete
//      * @returns The alert message, or null if no alert was displayed
//      */
//     async deleteCelestialBody(name: string): Promise<string | null> {
//         await this.deleteInput.fill(name);

//         let alertMessage: string | null = null;
//         let dialogHandled: Promise<void> | undefined;
//         const handleDialog = (dialog: Dialog) => {
//             alertMessage = dialog.message();
//             dialogHandled = dialog.accept();
//         }
//         this.page.on("dialog", handleDialog);

//         try {
//             await this.deleteButton.click();
//             if (dialogHandled) await dialogHandled;
//             return alertMessage;
//         } finally {
//             this.page.off("dialog", handleDialog);
//         }
//     }

//     /**
//      * Method to create a moon
//      * @param name The name of the moon to create
//      * @param planetId The ID of the planet the moon is owned by
//      * @param image Optional. The image associated with the moon
//      * @returns The alert message, or null if no alert was displayed
//      */
//     async createMoon(name: string, planetId: string, image?: string): Promise<string | null> {
//         await this.page.getByRole('textbox', { name: 'Enter Moon Name' }).fill(name);
//         await this.page.getByRole('textbox', { name: 'Enter Orbited Planet Id' }).fill(planetId);

//         if (image) {
//             await this.page.getByRole('button', { name: 'Choose File' }).setInputFiles(image);
//         }

//         let alertMessage: string | null = null;
//         let dialogHandled: Promise<void> | undefined;
//         const handleDialog = (dialog: Dialog) => {
//             alertMessage = dialog.message();
//             dialogHandled = dialog.accept();
//         }
//         this.page.on("dialog", handleDialog);

//         try {
//             await this.page.getByRole('button', { name: 'Submit Moon' }).click();
//             if (dialogHandled) await dialogHandled;
//             return alertMessage;
//         } finally {
//             this.page.off("dialog", handleDialog);
//         }
//     }

//     /**
//      * Method to create a planet
//      * @param name The name of the planet to create
//      * @param image Optional. The image associated with the planet
//      * @returns The alert message, or null if no alert was displayed
//      */
//     async createPlanet(name: string, image?: string): Promise<string | null> {
//         await this.selectOption("planet");
//         await this.page.getByRole('textbox', { name: 'Enter Planet Name' }).fill(name);

//         if (image) {
//             await this.page.getByRole('button', { name: 'Choose File' }).setInputFiles(image);
//         }

//         let alertMessage: string | null = null;
//         let dialogHandled: Promise<void> | undefined;
//         const handleDialog = (dialog: Dialog) => {
//             console.log('Alert triggered');
//             alertMessage = dialog.message();
//             dialogHandled = dialog.accept();
//         }
//         this.page.on("dialog", handleDialog);

//         try {
//             await this.page.getByRole('button', { name: 'Submit Planet' }).click();
//             console.log(dialogHandled);
//             if (dialogHandled) await dialogHandled;
//             console.log(alertMessage);
//             return alertMessage;
//         } finally {
//             this.page.off("dialog", handleDialog);
//         }
//     }

//     /**
//      * Method to check if a planet appears in the table
//      * @param planetName Name of the planet
//      * @returns True if the planet appears. False otherwise
//      */
//     async validatePlanet(planetName: string): Promise<boolean> {
//         let cell = this.page.getByRole('cell', { name:planetName });
//         await cell.waitFor({state: 'visible', timeout: 1000});
//         return (await cell.isVisible());
//     }
// }