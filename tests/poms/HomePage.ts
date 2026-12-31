import { type Page, type Dialog } from "@playwright/test";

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
     * Method to check if planet exists in planet table
     * @param planetName The name of the planet
     * @returns Returns true if planet exists in planet table; false otherwise
     */
    async validatePlanet(planetName:string): Promise<boolean> {
        return await this.page.getByRole('cell', {name: planetName}).isVisible();
    }
}