const { chromium } = require('@playwright/test');
const config = require('../config/config');

class LoginPage {
  async openBrowser() {
    this.browser = await chromium.launch({ headless: config.headless });
    this.page = await this.browser.newPage();
    this.page.setDefaultTimeout(config.timeout);
    LoginPage.currentPage = this.page;
    await this.page.goto(config.baseUrl);
  }

  async wait() {
    await this.page.waitForTimeout(config.pageWait);
  }

  async logout() {
    await this.page.click("//span[contains(@class,'sm:inline-block')]");
    await this.page.click("//button[normalize-space(.)='Logout']");
    await this.page.click("//button[contains(.,'Yes, Logout')]");
  }

  async enterOrg(org) {
    await this.page.fill("//input[@autocomplete='organization']", org);
  }

  async enterEmail(email) {
    await this.page.fill("//input[@id='email']", email);
  }

  async enterPassword(password) {
    await this.page.fill("//input[@id='password']", password);
  }

  async clickSignIn() {
    await this.page.locator("//button[@type='submit']").click({ force: true });
    await this.wait();
  }

  async clickSSO() {
    await this.page.click("//*[contains(text(),'Continue with SSO')]");
    await this.wait();
  }

  async clickHub(hub) {
    await this.wait();
    await this.page.click(`//*[normalize-space(text())='${hub}']`);
  }

  async clickLaunch() {
    await this.page.click("//button[contains(.,'Launch Operations Dashboard')]");
    await this.wait();
  }

 
  async getError() {
    await this.wait();
    const errors = await this.page.locator("//*[@role='alert' or contains(@class,'text-destructive') or contains(@class,'text-red') or @data-sonner-toast or contains(text(),'not allowed to be empty') or contains(text(),'is required')]").allInnerTexts();
    let message = errors.join(' ').replaceAll('*', '').trim();
    const field = this.page.locator('form:not([novalidate]) input:invalid');
    if ((await field.count()) > 0) {
      message = message + ' ' + (await field.first().evaluate((box) => box.validationMessage));
    }
    return message.trim();
  }
}

module.exports = { LoginPage };
