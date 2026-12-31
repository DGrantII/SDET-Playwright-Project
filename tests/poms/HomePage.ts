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
     * Method to select an option from the dropdown
     * @param value The option to select from the dropdown. Either "planet" or "moon"
     */
    async selectOption(value:string) {
        await this.page.locator('#locationSelect').selectOption(value);
    }

    /**
     * Method to create a planet
     * @param planetName The name of the planet
     * @param filename The relative path to the image
     */
    async createPlanet(planetName:string, filename:string|null = null) {
        await this.page.getByRole('textbox', { name: 'Enter Planet Name' }).fill(planetName);
        if (filename) {
            await this.page.getByRole('button', { name: 'Choose File' }).setInputFiles(filename);
        }
        await this.page.getByRole('button', { name: 'Submit Planet' }).click();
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
     * Method to get the locator all rows containing a planet
     * @returns Array of Locators for each row containing a planet
     */
    async getPlanetRow():Promise<Array<Locator>> {
        return await this.page.getByRole('row', { name: 'planet'}).all();
    }
}