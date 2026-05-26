const { expect } = require('@playwright/test');

class PhonePage {
    constructor(page) {

        this.page = page;
        this.categoryPhone = page.locator('#itemc[onclick="byCat(\'phone\')"]');
        this.selectPhone = page.getByRole('link', { name: 'Nokia lumia 1520' });
        this.addToCart = page.getByRole('link', { name: 'Add to cart' });
    }

    async phoneSelect() {
        await this.categoryPhone.click();
        await this.selectPhone.click();
        // Handle alert dialog

        this.page.on('dialog', async dialog => {
            await expect(dialog.message()).toContain('Product added.');
            await dialog.accept();
        });
        await this.addToCart.click();
    }

    }
module.exports = { PhonePage };