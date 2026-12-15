import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("User can login", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.goToLogin();

    await loginPage.login(
        "123123@gmail.com",
        "123123"
    );

    await expect(page.getByText("Logged in as John Wong")).toBeVisible();

});