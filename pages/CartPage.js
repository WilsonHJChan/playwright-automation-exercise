export class CartPage {

    constructor(page) {
        this.page = page;
    }

    getProduct(productName) {
        return this.page
            .getByRole("link", { name: productName });
    }

    removeProduct() {
        return this.page
            .locator(".cart_quantity_delete")
            .first()
            .click();
    }
    
    getEmptyCartMessage() {
        return this.page.getByText("Cart is empty!");
}

}