class CheckoutPage {
    constructor(page) {
        this.page = page;
    }

    async fillCheckoutForm(name, country, city, card, month, year) {
        await this.page.locator('#name').fill(name);
        await this.page.locator('#country').fill(country);
        await this.page.locator('#city').fill(city);
        await this.page.locator('#card').fill(card);
        await this.page.locator('#month').fill(month);
        await this.page.locator('#year').fill(year);
    }
}

module.exports = { CheckoutPage };
