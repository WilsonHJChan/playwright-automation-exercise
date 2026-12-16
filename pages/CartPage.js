export class CartPage {

    constructor(page) {
        this.page = page;
    }

    getSleevelessDress() {
        return this.page
            .getByRole("link", { name: "Sleeveless Dress" });
    }

}