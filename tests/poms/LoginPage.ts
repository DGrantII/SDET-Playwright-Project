import { type Locator, type Page, type Dialog } from "@playwright/test";

export class LoginPage {
    // Initializing page and the page elements
    readonly page: Page;
    readonly registrationLink: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;

    /**
     * Used to initialize the Login POM
     * @param page The page fixture
     */
    constructor(page: Page) {
        this.page = page;
        this.registrationLink = page.getByRole('link', { name: 'Create an Account' });
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.submitButton = page.getByRole('button', { name: 'Login' });
    }

    /**
     * Method to navigate to login page
     */
    async navigateToLogin() {
        await this.page.goto("http://localhost:8080/");
    }

    /**
     * Method to navigate the the registration page
     */
    async navigateToRegistration() {
        await this.registrationLink.click();
    }

    /**
     * 
     * @param username The username to input
     * @param password The password to input
     * @returns The alert message, or null if no alert was displayed
     */
    async login(username: string, password: string): Promise<string | null> {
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