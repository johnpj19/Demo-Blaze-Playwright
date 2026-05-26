const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {

        this.page = page;
        this.loginPage = page.locator('#login2');
        this.usernameInput = page.locator('#loginusername');
        this.passwordInput = page.locator('#loginpassword');
        this.loginButton = page.locator('button[onclick="logIn()"]');
        this.successLogin = page.locator('#nameofuser');
    }

    async navigate (){
        await this.page.goto('https://www.demoblaze.com/');
    }
    async clickLogin() {
        await this.loginPage.click();
    }

    async enterDetailsAndClick(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async confirmLogin(username) {
        await expect(this.successLogin).toContainText(`Welcome ${username}`);
    }

}
module.exports = { LoginPage };


