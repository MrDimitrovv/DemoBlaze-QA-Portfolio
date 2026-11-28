const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('TC_UI_018 - Verify checkout modal opens successfully after adding product to cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
    await page.getByRole('link', { name: 'Iphone 6 32gb' }).click();
    await page.getByRole('link', { name: 'Add to cart' }).click();

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Product added');
        await dialog.accept();
    });

    await homePage.openCart();
    await page.getByRole('button', { name: 'Place Order' }).click();
    await expect(page.locator('#orderModal')).toBeVisible();
});

test('TC_UI_019 - Verify order can be placed with valid details', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();

    await page.getByRole('link', { name: 'Iphone 6 32gb' }).click();

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Product added');
        await dialog.accept();
    });

    await page.getByRole('link', { name: 'Add to cart' }).click();

    await homePage.openCart();
    await page.getByRole('button', { name: 'Place Order' }).click();
    await expect(page.locator('#name')).toBeVisible();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCheckoutForm('James McGraw', 'Nassau', 'New Providence', '1234 5678 9012 3456', '12', '2027');

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Thank you for your purchase!');
        await dialog.accept();
    });
    await page.getByRole('button', { name: 'Purchase' }).click();
});

test ('TC_UI_020 - Verify cart is empty after successful purchase', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
    await page.getByRole('link', { name: 'Iphone 6 32gb' }).click();

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Product added');
        await dialog.accept();
    });

    await page.getByRole('link', { name: 'Add to cart' }).click();

    await homePage.openCart();
    await page.getByRole('button', { name: 'Place Order' }).click();
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCheckoutForm('James McGraw', 'Nassau', 'New Providence', '1234 5678 9012 3456', '12', '2027');

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Thank you for your purchase!');
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'Purchase' }).click();
    await homePage.navigate();
    await expect (page.locator('#cartur')).toBeVisible();
    await homePage.openCart();
    await expect(page.locator('.success td:nth-child(2)')).toHaveCount(0);
});