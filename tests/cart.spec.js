import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";
import { CartPage } from "../pages/CartPage";

test("User can add Sleeveless Dress to cart", async ({ page }) => {

    await page.route("**/*", async route => {
        const url = route.request().url();

        if (
            url.includes("googleads") ||
            url.includes("googlesyndication") ||
            url.includes("doubleclick")
        ) {
            await route.abort();
        } else {
            await route.continue();
        }
    });

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();

    await productsPage.goToProducts();

    await productsPage.addSleevelessDressToCart();

    await productsPage.viewCart();

    await expect(cartPage.getSleevelessDress()).toBeVisible();

});