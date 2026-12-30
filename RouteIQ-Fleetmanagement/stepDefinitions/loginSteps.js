const { Given, When, Then, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const assert = require('assert');
const config = require('../config/config');
const { LoginPage } = require('../pages/LoginPage');

setDefaultTimeout(config.stepTimeout);

let login;

Given('User launches the browser', async function () {
  login = new LoginPage();
  await login.openBrowser();
  await expect(login.page).toHaveURL(new RegExp('cloudfront'));
});

Given('User logs out of the app', async function () {
  await login.logout();
  await expect(login.page.locator("//button[@type='submit']")).toBeEnabled();
});

When('User enters the organization code {string}', async function (org) {
  await login.enterOrg(org);
  await expect(login.page.locator("//input[@autocomplete='organization']")).toHaveValue(org);
});

When('User enters the email {string}', async function (email) {
  await login.enterEmail(email);
  await expect(login.page.locator("//input[@id='email']")).toHaveValue(email);
});

When('User enters the password {string}', async function (password) {
  await login.enterPassword(password);
  await expect(login.page.locator("//input[@id='password']")).toHaveAttribute('type', 'password');
  await expect(login.page.locator("//input[@id='password']")).toHaveValue(password);
});

When('User clicks the Sign in button', async function () {
  await login.clickSignIn();
});

When('User clicks the hub {string}', async function (hub) {
  await login.clickHub(hub);
});

When('User clicks the Launch Operations Dashboard button', async function () {
  await login.clickLaunch();
});

Then('Page should not have the {string} button', async function (name) {
  await expect(login.page.getByRole('button', { name: name, exact: true })).toHaveCount(0);
});

When('User clicks on Continue with SSO', async function () {
  await login.clickSSO();
});

Then('Login URL should match {string}', async function (url) {
  try {
    await expect(login.page).toHaveURL(new RegExp(url));
  } catch (error) {
    assert.fail('Expected page did not open: ' + url);
  }
});

Then('Page should show the text {string}', async function (text) {
  await expect(login.page.getByText(text).first(), text + ' is not shown').toBeVisible();
});

Then('Login error should be {string}', async function (error) {
  const message = await login.getError();
  expect(message, 'error message is wrong or missing').toMatch(new RegExp(error, 'i'));
});

// choose the Google account by hand (2 minutes time)
Then('SSO login should open {string}', async function (text) {
  const nextPage = login.page.getByText(text).first();
  const error = login.page.getByText('No RouteIQ account found').first();
  try {
    await expect(nextPage.or(error)).toBeVisible({ timeout: 120000 });
  } catch (e) {
    assert.fail('Continue with SSO failed: next page did not open');
  }

  if (await error.isVisible()) {
    const message = await error.innerText();
    await this.attach(await login.page.screenshot(), 'image/png');
    await login.page.getByText('Back to login').click();
    await expect(login.page.locator("//button[@type='submit']")).toBeVisible();
    assert.fail('Continue with SSO failed: ' + message);
  }
});

After({ tags: '@login' }, async function () {
  await this.attach(await login.page.screenshot(), 'image/png');
  await login.browser.close();
});
