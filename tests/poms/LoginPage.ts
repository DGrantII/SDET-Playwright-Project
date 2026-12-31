import { type Locator, type Page, type Dialog } from "@playwright/test";

export class LoginPOM {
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
     * Method to the credentials and returns a dialog message, or null after a successful login.
     * @param username The username to input
     * @param password The password to input
     * @returns The dialog message, or null if no dialog was displayed
     */
    async login(username: string, password: string): Promise<string | null> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);

        // The app checks credentials asynchronously, so the dialog may appear after click resolves.
        let resolveDialog!: (message: string) => void;
        let rejectDialog!: (error: Error) => void;
        const dialogMessage = new Promise<string>((resolve, reject) => {
            resolveDialog = resolve;
            rejectDialog = reject;
        });

        const handleDialog = (dialog: Dialog) => {
            // Read the message before accepting the dialog to unblock the page.
            const message = dialog.message();
            dialog.accept().then(
                () => resolveDialog(message),
                rejectDialog
            );
        };

        this.page.once("dialog", handleDialog);
        // Successful authentication navigates instead of showing a dialog.
        const successfulLogin = this.page
            .waitForURL(url => url.pathname.endsWith("/planetarium"), { waitUntil: "commit" })
            .then(() => null);

        try {
            // Return the dialog message on failure, or null when login navigation succeeds.
            const [, message] = await Promise.all([
                this.submitButton.click(),
                Promise.race([dialogMessage, successfulLogin])
            ]);
            return message;
        } finally {
            // Clean up the listener when the login outcome completes without a dialog.
            this.page.off("dialog", handleDialog);
        }
    }
}