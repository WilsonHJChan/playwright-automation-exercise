export class AccountCreationPage {

    constructor(page) {
        this.page = page;
    }

    async fillAccountInfo(title, password, day, month, year) {

        await this.page
            .getByRole("radio", { name: title })
            .check();

        await this.page
            .getByRole("textbox", { name: "Password *" })
            .fill(password);

        await this.page
            .locator("#days")
            .selectOption(day);

        await this.page
            .locator("#months")
            .selectOption(month);

        await this.page
            .locator("#years")
            .selectOption(year);

        await this.page
            .getByRole("checkbox", { name: "Sign up for our newsletter!" })
            .check();

        await this.page
            .getByRole("checkbox", { name: "Receive special offers from" })
            .check();
    }

    async fillAddressInfo(
        firstName,
        lastName,
        company,
        address,
        address2,
        country,
        state,
        city,
        zipcode,
        mobileNumber
    ) {

        await this.page
            .getByRole("textbox", { name: "First name *" })
            .fill(firstName);

        await this.page
            .getByRole("textbox", { name: "Last name *" })
            .fill(lastName);

        await this.page
            .getByRole("textbox", { name: "Company", exact: true })
            .fill(company);

        await this.page
            .getByRole("textbox", { name: "Address * (Street address, P." })
            .fill(address);

        await this.page
            .getByRole("textbox", { name: "Address 2" })
            .fill(address2);

        await this.page
            .getByLabel("Country *")
            .selectOption(country);

        await this.page
            .getByRole("textbox", { name: "State *" })
            .fill(state);

        await this.page
            .getByRole("textbox", { name: "City * Zipcode *" })
            .fill(city);

        await this.page
            .locator("#zipcode")
            .fill(zipcode);

        await this.page
            .getByRole("textbox", { name: "Mobile Number *" })
            .fill(mobileNumber);
    }

    async createAccount() {

        await this.page
            .getByRole("button", { name: "Create Account" })
            .click();
    }

}