import { type Locator, type Page, type Dialog } from "@playwright/test";
import { url } from "inspector";

export class RegistrationPOM {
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

    /**
     * Method to navigate to registration page
     */
    async navigateToRegistration() {
        await this.page.goto("http://localhost:8080/register");
    }

    /**
     * Method to navigate to login page
     */
    async navigateToLogin() {
        await this.loginLink.click();
    }

    /**
     * Submits the credentials and returns a dialog message or null
     * @param username The username to input
     * @param password The password to input
     * @returns The dialog message
     */
    async register(username: string, password: string): Promise<string | null> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);

        let resolveDialog!: (message: string) => void;
        let rejectDialog!: (message: Error) => void;
        const dialogMessage = new Promise<string>((resolve, reject) => {
            resolveDialog = resolve;
            rejectDialog = reject;
        });

        const handleDialog = (dialog: Dialog) => {
            const message = dialog.message();
            dialog.accept().then(
                () => resolveDialog(message),
                rejectDialog
            );
        };

        this.page.once("dialog", handleDialog);

        try {
            const [, message] = await Promise.all([
                this.submitButton.click(),
                Promise.race([dialogMessage])
            ]);
            return message;
        } finally {
            this.page.off("dialog", handleDialog);
        }
    }
}