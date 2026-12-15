export class SignupPage {

    constructor(page) {
        this.page = page;
    }

    async signup(name, email) {
        await this.page
            .getByRole("textbox", { name: "Name" })
            .fill(name);

        await this.page
            .locator("form")
            .filter({ hasText: "Signup" })
            .getByPlaceholder("Email Address")
            .fill(email);

        await this.page
            .getByRole("button", { name: "Signup" })
            .click();
    }

}