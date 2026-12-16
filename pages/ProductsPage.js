export class ProductsPage {

    constructor(page) {
        this.page = page;
    }

    async goToProducts() {
        await this.page
            .getByRole("link", { name: "Products" })
            .click();
    }

    async addSleevelessDressToCart() {

        const product = this.page
            .locator(".product-image-wrapper")
            .filter({ hasText: "Sleeveless Dress" });

        await product
            .locator(".productinfo .add-to-cart")
            .click();
    }

    async viewCart() {
        await this.page
            .getByText("View Cart")
            .click();
    }

}