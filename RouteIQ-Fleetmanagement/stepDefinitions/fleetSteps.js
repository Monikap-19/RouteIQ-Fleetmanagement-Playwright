const { Given, When, Then, After, AfterAll } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const assert = require('assert'); // assert failures are shown red in Allure
const { LoginPage } = require('../pages/LoginPage');
const { FleetPage } = require('../pages/FleetPage');

let fleet;
let fleetUrl;
let number; 
let emptyField;
let corridorName;
let clickedButton;
let download;

function newNumberFrom(value) {
  return value.replace(/\d{4}$/, String(Math.floor(Math.random() * 9000) + 1000));
}


When('User completes the onboarding pages', async function () {
  fleet = new FleetPage();
  fleet.setPage(LoginPage.currentPage);
  await fleet.openOnboarding();
  await fleet.completeOnboarding();
});

When('User clicks the Fleet Management menu', async function () {
  await fleet.openFleet();
  await expect(fleet.addButton).toBeEnabled();
  fleetUrl = fleet.page.url();
});

Given('User is on the Fleet Management page', async function () {
  assert.ok(fleetUrl, 'Fleet login did not finish. Run the whole fleet.feature file.');
  emptyField = '';
  await fleet.page.goto(fleetUrl);
  await expect(fleet.addButton).toBeEnabled();
  await fleet.wait();
});


When('User clicks the {string} tab', async function (tab) {
  await fleet.clickTab(tab);
});

Then('Vehicle list should be shown', async function () {
  expect(await fleet.rows.count(), 'vehicle list is empty').toBeGreaterThan(0);
});

Then('No vehicle should be shown', async function () {
  await expect(fleet.rows, 'filter is not working').toHaveCount(0);
});

When('User clicks the {string} dropdown', async function (name) {
  const dropdown = fleet.page.locator(`//select[contains(.,'${name}')]`);
  await expect(dropdown).toBeEnabled();
  await dropdown.focus();
});

When('User selects {string} in the {string} dropdown', async function (option, name) {
  await fleet.page.locator(`//select[contains(.,'${name}')]`).selectOption({ label: option });
  await fleet.wait();
});

Then('{string} should be selected in the {string} dropdown', async function (option, name) {
  await expect(fleet.page.locator(`//select[contains(.,'${name}')]`).locator('option:checked')).toHaveText(option);
});


When('User waits for the Export CSV button', async function () {
  await expect(fleet.rows.first()).toBeVisible({ timeout: 30000 });
  await fleet.wait();
  await fleet.wait();
});

When('User clicks the Export CSV button', async function () {
  const waiting = fleet.page.waitForEvent('download', { timeout: 60000 });
  await fleet.page.getByText('Export CSV').click();
  download = await waiting;
});

Then('A file ending with {string} should be downloaded', async function (type) {
  expect(download.suggestedFilename()).toContain(type);
});

When('User searches the vehicle number {string}', async function (value) {
  number = value;
  await fleet.search(value);
});


When('User clicks the Add vehicle button', async function () {
  await fleet.clickAddVehicle();
  await expect(fleet.popup).toBeVisible();
});

async function type(field, value) {
  await field.fill(value);
  await expect(field, 'the app cleared the typed value').toHaveValue(value);
}

When('User enters the registration number {string}', async function (value) {
  number = newNumberFrom(value);
  await type(fleet.regNumber, number);
});

When('User enters the model {string}', async function (value) {
  await type(fleet.model, value);
});

When('User clicks the fuel type {string}', async function (power) {
  await fleet.clickFuelType(power);
});

When('User enters the payload capacity {string}', async function (value) {
  if (value === '') {
    emptyField = 'Payload capacity';
  }
  await type(fleet.payload, value);
});

When('User enters the volumetric capacity {string}', async function (value) {
  if (value === '') {
    emptyField = 'Volumetric capacity';
  }
  await type(fleet.volume, value);
});

When('User selects the body type {string}', async function (bodyType) {
  const body = fleet.page.locator("//select[contains(.,'Dry Van')]");
  await body.selectOption({ label: bodyType });
  await expect(body.locator('option:checked')).toHaveText(bodyType);
});

When('User enters the OBD unit {string}', async function (value) {
  await type(fleet.obd, value);
});

When('User enters the odometer reading {string}', async function (value) {
  await type(fleet.odometer, value);
});

When('User enters the fuel level {string}', async function (value) {
  await fleet.fuel.fill(value);
});

When('User clicks the Home terminal node', async function () {
  try {
    await fleet.homeNode.click({ timeout: 2000 });
  } catch (error) {
    console.log('Home terminal node could not be clicked');
  }
});

When('User selects driver option {string}', async function (index) {
  const value = await fleet.driver.locator('option').nth(Number(index)).getAttribute('value');
  await fleet.driver.selectOption({ index: Number(index) });
  await expect(fleet.driver, 'driver is not selected').toHaveValue(value);
});

When('User selects corridor option {string}', async function (index) {
  if (index !== '') {
    corridorName = (await fleet.corridor.locator('option').nth(Number(index)).textContent()).trim();
    await fleet.corridor.selectOption({ index: Number(index) });
    await fleet.wait();
  }
});

When('User clicks the Register button', async function () {
  await fleet.clickRegister();
});

When('User clicks the Cancel button', async function () {
  await fleet.cancelButton.last().click();
  await fleet.wait();
});


Then('Vehicle should be saved', async function () {
  let message = '';
  if (await fleet.popup.isVisible()) {
    message = await fleet.getError(); 
  }
  if (emptyField) {
    message = emptyField + ' has no * mark but the app forces it. ' + message;
  }
  try {
    await expect(fleet.popup).toBeHidden({ timeout: 15000 });
  } catch (error) {
    assert.fail('Vehicle not saved. ' + message);
  }
  await fleet.search(number);
  await expect(fleet.page.getByText(number).first()).toBeVisible();
});

Then('Add vehicle popup should stay open', async function () {
  await expect(fleet.popup, 'wrong data got saved').toBeVisible();
});

Then('Add vehicle popup should be closed', async function () {
  await expect(fleet.popup).toBeHidden();
});

Then('Error message should contain {string}', async function (error) {
  const message = await fleet.getError();
  await this.attach('Error shown: ' + message, 'text/plain');
  expect(message, 'Error message is wrong or missing').toMatch(new RegExp(error, 'i'));
});

Then('Home terminal node should open with options', async function () {
  try {
    await fleet.homeNode.click({ timeout: 5000 });
    expect(await fleet.homeNode.locator('option').count()).toBeGreaterThan(1);
  } catch (error) {
    assert.fail('Home terminal node is not clickable');
  }
});

Then('The corridor should be added', async function () {
  await expect(fleet.corridorTag(corridorName).first(), 'corridor is not added').toBeVisible();
});

Then('The corridor should not be added', async function () {
  await expect(fleet.corridorTag(corridorName)).toHaveCount(0);
});

Then('Driver should be {string}', async function (driver) {
  await expect(fleet.driver.locator('option:checked')).toHaveText(driver);
});


When('User clicks Edit on vehicle number {int} in the list', async function (index) {
  number = await fleet.getNumber(index);
  await fleet.clickEdit(index);
  await expect(fleet.regNumber).toBeEditable();
});

When('User changes the registration number to {string}', async function (value) {
  if (value === '') {
    await fleet.regNumber.fill(''); // the old number stays for the check after Cancel
  } else {
    number = newNumberFrom(value);
    await type(fleet.regNumber, number);
  }
});

When('User clicks the Save changes button', async function () {
  await fleet.page.locator("//button[contains(.,'Save changes')]").click();
});

Then('Success message should be {string}', async function (message) {
  const toast = fleet.page.getByText(message);
  await expect(toast, 'success message is not shown').toContainText(message);
  await this.attach('Message: ' + (await toast.innerText()), 'text/plain');
});

When('User clicks Delete on vehicle number {int} in the list', async function (index) {
  number = await fleet.getNumber(index);
  await fleet.clickDelete(index);
});

Then('Delete popup should show that vehicle number', async function () {
  await expect(fleet.deletePopup).toContainText(number);
});

When('User clicks the Yes Delete button', async function () {
  await expect(fleet.yesDeleteButton).toBeEnabled();
  await fleet.yesDeleteButton.click();
});

When('User clicks Cancel on the delete popup', async function () {
  await expect(fleet.deleteCancelButton).toBeEnabled();
  await fleet.deleteCancelButton.click();
  await fleet.wait();
});

Then('Delete popup should be closed', async function () {
  await expect(fleet.deletePopup, 'delete popup did not close').toHaveCount(0);
});

Then('That vehicle should be in the list', async function () {
  await fleet.search(number);
  await expect(fleet.page.getByText(number).first()).toBeVisible();
});

Then('That vehicle should not be in the list', async function () {
  await fleet.search(number);
  await expect(fleet.page.getByText(number, { exact: true }), 'vehicle is not deleted').toHaveCount(0);
});

When('User clicks vehicle number {int} in the list', async function (index) {
  number = await fleet.getNumber(index);
  await fleet.page.getByText(number).first().click();
  await fleet.wait();
});

When('User clicks the {string} panel tab', async function (tab) {
  await fleet.clickPanelTab(tab);
});

When('User scrolls down to the {string} button', async function (button) {
  clickedButton = button;
  try {
    await fleet.page.getByText(button).scrollIntoViewIfNeeded();
  } catch (error) {
    assert.fail(button + ' button is not working');
  }
});

When('User clicks the {string} button in the side panel', async function (button) {
  fleet.oldUrl = fleet.page.url();
  fleet.oldPopups = await fleet.page.getByRole('dialog').count();
  try {
    await fleet.page.getByText(button).click();
  } catch (error) {
    assert.fail(button + ' button is not working');
  }
  await fleet.wait();
});

Then('A new page or popup should open', async function () {
  assert.ok(await fleet.isSomethingOpened(), clickedButton + ' button is not working');
});

After({ tags: '@fleet' }, async function () {
  if (LoginPage.currentPage && !LoginPage.currentPage.isClosed()) {
    await this.attach(await LoginPage.currentPage.screenshot(), 'image/png');
  }
});

AfterAll(async function () {
  if (fleet) {
    await fleet.page.context().browser().close();
  }
  let mapBefore;

When('User drags the map', async function () {
  mapBefore = await fleet.mapView();
  await fleet.dragMap();
});

When('User scrolls on the map', async function () {
  mapBefore = await fleet.mapView();
  await fleet.scrollMap();
});

When('User clicks the map zoom button', async function () {
  mapBefore = await fleet.mapView();
  await fleet.clickZoomIn();
});

Then('Map should change', async function () {
  assert.ok((await fleet.mapView()) !== mapBefore, 'map did not change');
});
});
