export class LoginPage {

    constructor(page) {
        this.page = page;
    }

    async open() {
        await this.page
            .goto("https://automationexercise.com");
    }

    async goToLogin() {
        await this.page
            .getByRole("link", { name: "Signup / Login" })
            .click();
    }

    async login(email, password) {
        await this.page
            .locator("form")
            .filter({ hasText: "Login" })
            .getByPlaceholder("Email Address")
            .fill(email);

        await this.page
            .getByPlaceholder("Password")
            .fill(password);

        await this.page
            .getByRole("button", { name: "Login" })
            .click();
    }
}