import { type Page, type Dialog, type Locator } from "@playwright/test";

export class HomePOM {
    // Initializing page and some page elements
    readonly page:Page;

    /**
     * Used to initialize the Home POM
     * @param page The page fixture
     */
    constructor(page:Page) {
        this.page = page;
    }

    /**
     * Method to click the Logout button
     */
    async logout() {
        await this.page.getByRole('button', { name: 'Logout'}).click();
    }

    /**
     * Method to select an option from the dropdown
     * @param value The option to select from the dropdown. Either "planet" or "moon"
     */
    async selectOption(value:string) {
        await this.page.locator('#locationSelect').selectOption(value);
    }

    /**
     * Method to create a planet
     * @param planetName The name of the planet
     * @param filename Optional. The relative path to the image
     */
    async createPlanet(planetName:string, filename:string|null = null) {
        await this.page.getByRole('textbox', { name: 'Enter Planet Name' }).fill(planetName);
        if (filename) {
            await this.page.getByRole('button', { name: 'Choose File' }).setInputFiles(filename);
        }
        await this.page.getByRole('button', { name: 'Submit Planet' }).click();
    }

    /**
     * Method to create a moon
     * @param moonName The name of the moon
     * @param planetId The planet ID for the planet the moon orbits
     * @param filename Optional. The relative path to the image
     */
    async createMoon(moonName:string, planetId:string, filename:string|null = null) {
        await this.page.getByRole('textbox', { name: 'Enter Moon Name' }).fill(moonName);
        await this.page.getByRole('textbox', { name: 'Enter Orbited Planet Id' }).fill(planetId);
        if (filename) {
            await this.page.getByRole('button', { name: 'Choose File' }).setInputFiles(filename);
        }
        await this.page.getByRole('button', { name: 'Submit Moon' }).click();
    }

    /**
     * Method to delete a planet
     * @param planetName The name of the planet
     */
    async deletePlanet(planetName:string) {
        await this.page.getByRole('textbox', { name: 'name for celestial body'}).fill(planetName);
        await this.page.getByRole('button', { name: 'Delete' }).click();
    }

    /**
     * Method to delete a moon
     * @param moonName The name of the moon
     */
    async deleteMoon(moonName:string) {
        await this.page.getByRole('textbox', { name: 'name for celestial body' }).fill(moonName);
        await this.page.getByRole('button', { name: 'Delete' }).click();
    }

    /**
     * Method to get the of locator all rows containing a planet
     * @returns Array of Locators for each row containing a planet
     */
    async getPlanetRow():Promise<Array<Locator>> {
        return await this.page.getByRole('row', { name: 'planet'}).all();
    }

    /**
     * Method to get the of locator of all rows containing a moon
     * @returns Array of locators for each row containing a moon
     */
    async getMoonRow():Promise<Array<Locator>> {
        return await this.page.getByRole('row', { name: 'moon'}).all();
    }
}