const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { PhonePage } = require('../pages/PhonePage');

test('Valid Login Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const phonePage = new PhonePage(page);
    const username = 'johnpjoseph19';
    const password = 'johnpjoseph19';
    await loginPage.navigate();
    await loginPage.clickLogin();
    await loginPage.enterDetailsAndClick(username, password);
    await loginPage.confirmLogin(username);
    await phonePage.phoneSelect();
});