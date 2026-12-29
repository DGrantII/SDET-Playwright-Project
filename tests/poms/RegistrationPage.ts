import { type Locator, type Page, type Dialog } from "@playwright/test";

export class RegistrationPage {
    // Initializing page and the page elements
    readonly page: Page;
    readonly loginLink: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;

    /**
     * Used to initialize the Registration POM
     * @param page The page fixture 
     */
    constructor(page: Page) {
        this.page = page;
        this.loginLink = page.getByRole('link', { name: 'login' });
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.submitButton = page.getByRole('button', { name: 'Create' });
    }

    async navigateToRegistration() {
        await this.page.goto("http://localhost:8080/register");
    }

    /**
     * Method to navigate to login page
     */
    async navigateToLogin() {
        await this.loginLink.click();
    }

    async register(username: string, password: string): Promise<string | null> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);

        let alertMessage: string | null = null;
        let dialogHandled: Promise<void> | undefined;

        const handleDialog = (dialog: Dialog) => {
            alertMessage = dialog.message();
            dialogHandled = dialog.accept();
        }

        this.page.on("dialog", handleDialog);

        try {
            await this.submitButton.click();
            if (dialogHandled) await dialogHandled;
            return alertMessage;
        } finally {
            this.page.off("dialog", handleDialog);
        }
    }
}