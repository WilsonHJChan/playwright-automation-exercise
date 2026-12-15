import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { SignupPage } from "../pages/SignupPage";
import { AccountCreationPage } from "../pages/AccountCreationPage";
import { testUser } from "../data/testData";

test("User can signup", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);
    const accountCreationPage = new AccountCreationPage(page);

    const email = `john${Date.now()}@test.com`;

    await loginPage.open();

    await loginPage.goToLogin();

    await signupPage.signup(
        testUser.firstName,
        email
    );

    await accountCreationPage.fillAccountInfo(
        testUser.title,
        testUser.password,
        "13",
        "10",
        "2008"
    );

    await accountCreationPage.fillAddressInfo(
        testUser.firstName,
        testUser.lastName,
        testUser.company,
        testUser.address1,
        testUser.address2,
        testUser.country,
        testUser.state,
        testUser.city,
        testUser.zipcode,
        testUser.mobile
    );

    await accountCreationPage.createAccount();

    await expect(
        page.getByText("Account Created!")
    ).toBeVisible();

});