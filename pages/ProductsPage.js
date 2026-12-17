export class ProductsPage {

    constructor(page) {
        this.page = page;
    }

    async goToProducts() {
        await this.page
            .getByRole("link", { name: "Products" })
            .click();
    }

    async addProductToCart(productName) {

        const product = this.page
            .locator(".product-image-wrapper")
            .filter({ hasText: productName });

        await product
            .locator(".productinfo .add-to-cart")
            .click();
    }

    async viewCart() {
        await this.page
            .locator(".modal-content")
            .getByRole("link", { name: "View Cart" })
            .click();
    }

}