const {test, expect} = require('@playwright/test');
const {HomePage } = require('../pages/HomePage');

test('TC_UI_001 - Verify homepage loads successfully', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/');

    await expect(page).toHaveTitle(/STORE/);

    await expect(page.locator('#login2')).toBeVisible();
    await expect(page.locator('#signin2')).toBeVisible();
    await expect(page.locator('#cartur')).toBeVisible();
});

test ('TC_UI_002 - Verify contact form submission', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/');
    await page.getByRole('link', { name: 'Contact' }).click();

    await expect(page.locator('#exampleModal')).toBeVisible();

    await page.locator('#recipient-email').fill('QA_Profile@example.test');
    await page.locator('#recipient-name').fill('QA Profile');
    await page.locator('#message-text').fill('This is a test message for the contact form.');

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Thanks for the message!!');
        await dialog.accept();
    });
    await page.getByRole('button', { name: 'Send message' }).click();
});

test ('TC_UI_003 - Verify About Us modal opens successfully', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/');
    await page.getByRole('link', { name: 'About us' }).click();
    await expect(page.locator('#videoModal')).toBeVisible();
});


