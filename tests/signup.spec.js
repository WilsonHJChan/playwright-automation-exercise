import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { SignupPage } from "../pages/SignupPage";
import { AccountCreationPage } from "../pages/AccountCreationPage";

test("User can signup", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);
    const accountCreationPage = new AccountCreationPage(page);

    const firstName = "John";
    const lastName = "Wong";
    const email = `john${Date.now()}@test.com`;

    await loginPage.open();

    await loginPage.goToLogin();

    await signupPage.signup(
        firstName,
        email
    );

    await accountCreationPage.fillAccountInfo(
        "Mr.",
        "password123",
        "13",
        "10",
        "2008"
    );

    await accountCreationPage.fillAddressInfo(
        firstName,
        lastName,
        "Test Company",
        "123 Main Street",
        "Unit 1",
        "New Zealand",
        "Ontario",
        "Toronto",
        "12345",
        "123456789"
    );

    await accountCreationPage.createAccount();

    await expect(
        page.getByText("Account Created!")
    ).toBeVisible();

});