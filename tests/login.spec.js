import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("User can login", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.goToLogin();

    await loginPage.login(
        process.env.TEST_EMAIL,
        process.env.TEST_PASSWORD
    );

    await expect(
        page.getByText("Logged in as")
    ).toBeVisible();

});