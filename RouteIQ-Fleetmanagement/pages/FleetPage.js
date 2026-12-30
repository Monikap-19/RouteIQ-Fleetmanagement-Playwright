const { expect } = require('@playwright/test');
const config = require('../config/config');

class FleetPage {
  async wait() {
    await this.page.waitForTimeout(config.pageWait);
  }


  setPage(page) {
    this.page = page;
    this.addButton = page.locator("//button[contains(.,'Add vehicle')]");
    this.filterBox = page.locator("//input[contains(@placeholder,'Filter vehicle')]");
    this.rows = page.locator("//input[@type='checkbox'] | //*[@role='checkbox']");
    this.popup = page.locator("//*[contains(text(),'Add new fleet vehicle')]");
    this.deletePopup = page.locator("//*[normalize-space(text())='Confirm Delete']/ancestor::*[.//button[contains(.,'Yes, Delete')]][1]");
    this.yesDeleteButton = this.deletePopup.locator("xpath=.//button[contains(.,'Yes, Delete')]");
    this.deleteCancelButton = this.deletePopup.locator("xpath=.//button[normalize-space(.)='Cancel']");
    this.cancelButton = page.locator("//button[normalize-space(.)='Cancel']");
    this.registerButton = page.locator("//button[contains(.,'Register & activate')]");
    this.regNumber = page.locator("//input[@placeholder='MH-04-JK-5512']");
    this.model = page.locator("//input[@placeholder='Eicher Pro 2049']");
    this.obd = page.locator("//input[@placeholder='OBD-IN-88914-B']");
    this.payload = page.getByText(/payload capacity/i).locator('xpath=following::input[1]');
    this.volume = page.getByText(/volumetric capacity/i).locator('xpath=following::input[1]');
    this.odometer = page.getByText(/initial odometer/i).locator('xpath=following::input[1]');
    this.fuel = page.getByText(/fuel calibration/i).locator('xpath=following::input[1]');
    this.homeNode = page.getByText(/home terminal node/i).locator('xpath=following::*[self::select or self::input or self::button][1]');
    this.driver = page.getByText(/assigned primary driver/i).locator('xpath=following::select[1]');
    this.corridor = page.locator("//select[contains(.,'Add corridor')]");
  }

  async openOnboarding() {
    if (!this.page.url().includes('onboarding')) {
      await this.page.click("//*[contains(text(),'Onbording') or contains(text(),'Onboarding')]");
    }
  }


  async completeOnboarding() {
    const dashboard = this.page.locator("//button[contains(.,'Enter Operations Dashboard')]");
    for (let i = 0; i < 6; i++) {
      await this.wait();
      if (await dashboard.isVisible()) {
        await dashboard.click();
        break;
      }
      const sms = this.page.getByRole('checkbox', { name: /SMS/i });
      if (await sms.isVisible()) {
        await sms.uncheck();
      }
      await this.page.click("//button[(starts-with(normalize-space(.),'Continue') and not(contains(.,'SSO'))) or contains(.,'Confirm Roles')]");
    }
  }

  async openFleet() {
    await this.wait();
    await this.page.click("//*[normalize-space(text())='Fleet Management']");
    await this.wait();
  }

  async search(number) {
    await this.filterBox.fill(number);
    await this.wait();
  }

  async clickAddVehicle() {
    await this.addButton.click();
    await expect(this.corridor.locator('option').nth(1)).toBeAttached({ timeout: 20000 });
    await this.wait();
  }

  async clickFuelType(power) {
    await this.page.locator(`//button[contains(.,'${power}')]`).last().click();
  }

  async clickRegister() {
    await this.registerButton.scrollIntoViewIfNeeded();
    if (await this.registerButton.isEnabled()) {
      await this.registerButton.click();
    }
    await this.wait();
  }

  
  row(index) {
    return this.page.locator(`(//*[@type='checkbox' or @role='checkbox']/ancestor::*[count(.//button)>=2][1])[${index}]`);
  }

  async getNumber(index) {
    await expect(this.row(index)).toBeVisible();
    const lines = (await this.row(index).innerText()).split(/[\n\t]+/);
    const number = lines.map((line) => line.replace(/^\s*IND\b/, '').trim()).find((line) => line !== '');
    expect(number, 'vehicle number not found in this row').toBeTruthy();
    return number;
  }


  async clickEdit(index) {
    const buttons = this.row(index).locator('button');
    await buttons.nth((await buttons.count()) - 2).click();
    await this.wait();
  }

  async clickDelete(index) {
    await this.row(index).locator('button').last().click();
    await this.wait();
  }

  
  async getError() {
    await this.wait();
    const errors = await this.page.locator("//*[@role='alert' or contains(@class,'text-destructive') or contains(@class,'text-red') or @data-sonner-toast or starts-with(normalize-space(text()),'Enter a value')]").allInnerTexts();
    let message = errors.join(' ').replaceAll('*', '').trim(); 
    const field = this.page.locator('form:not([novalidate]) input:invalid');
    if ((await field.count()) > 0) {
      message = message + ' ' + (await field.first().evaluate((box) => box.validationMessage));
    }
    return message.trim();
  }

  async clickTab(tab) {
    await this.page.getByRole('button', { name: new RegExp('^' + tab + '\\s*\\d+') }).click();
    await this.wait();
  }

 
  async clickPanelTab(tab) {
    await this.page.getByText(new RegExp('^' + tab)).last().click();
    await this.wait();
  }

  async isSomethingOpened() {
    const popups = await this.page.getByRole('dialog').count();
    return this.page.url() !== this.oldUrl || popups > this.oldPopups;
  }

  corridorTag(name) {
    return this.page.locator("//select[contains(.,'Add corridor')]/../*[not(self::select)]").filter({ hasText: name });
  }
}
  mapBox() {
    return this.page.locator("xpath=//div[contains(@class,'leaflet-container')]");
  }

  async mapView() {
    await this.wait();
    const pane = this.page.locator("xpath=//div[contains(@class,'leaflet-map-pane')]");
    return pane.evaluate((map) => map.getAttribute('style') + [...map.querySelectorAll('img')].map((img) => img.src));
  }

  async dragMap() {
    const map = this.mapBox();
    await map.dragTo(map, { sourcePosition: { x: 200, y: 150 }, targetPosition: { x: 80, y: 80 } });
  }

  async scrollMap() {
    await this.mapBox().hover();
    await this.page.mouse.wheel(0, -300);
  }

  async clickZoomIn() {
    await this.page.locator("xpath=//a[contains(@class,'leaflet-control-zoom-in')]").click({ force: true });
  }

  async clickVehicleNumber(index) {
    await this.page.locator(`xpath=(//input[@type='checkbox'] | //*[@role='checkbox'])[${index}]`).click();
    await this.wait();
  }

module.exports = { FleetPage };
