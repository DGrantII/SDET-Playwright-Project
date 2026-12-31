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
    async login(username:string, password:string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}