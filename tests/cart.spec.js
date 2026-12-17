import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";
import { CartPage } from "../pages/CartPage";
import { products } from "../data/products";

const productsToTest = [
    products.sleevelessDress,
    products.blueTop
];

test.describe("Shopping Cart", () => {

    for (const product of productsToTest) {

        test(`User can add ${product} to cart`, async ({ page }) => {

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

            await productsPage.addProductToCart(product);

            await productsPage.viewCart();

            await expect(
                cartPage.getProduct(product)
            ).toBeVisible();

        });

    }

    test("User can remove a product from the cart", async ({ page }) => {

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

        await productsPage.addProductToCart(products.sleevelessDress);

        await productsPage.viewCart();

        await cartPage.removeProduct();

        await expect(
            cartPage.getEmptyCartMessage()
        ).toBeVisible();

    });

});