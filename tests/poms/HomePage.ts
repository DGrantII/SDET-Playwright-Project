import { type Locator, type Page, type Dialog } from "@playwright/test";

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

    async createPlanet(planetName:string, filename:string|null = null) {
        await this.page.getByRole('textbox', { name: 'Enter Planet Name' }).fill(planetName);
        if (filename) {
            await this.page.getByRole('button', { name: 'Choose File' }).setInputFiles(filename);
        }

        // The app checks credentials asynchronously, so the dialog may appear after click resolves.
        let resolveDialog!: (message:string) => void;
        let rejectDialog!: (error:Error) => void;
        const dialogMessage = new Promise<string>((resolve, reject) => {
            resolveDialog = resolve;
            rejectDialog = reject;
        });

        const handleDialog = (dialog:Dialog) => {
            // Read the message before accepting the dialog to unblock the page.
            const message = dialog.message();
            dialog.accept().then(
                () => resolveDialog(message),
                rejectDialog
            );
        };

        this.page.once("dialog", handleDialog);
        
        try {
            const [, message] = await Promise.all([
                this.page.getByRole('button', { name: 'Submit Planet' }).click(),
                Promise.race([dialogMessage])
            ]);
            return message;
        } finally {
            this.page.off("dialog", handleDialog);
        }
    }
}