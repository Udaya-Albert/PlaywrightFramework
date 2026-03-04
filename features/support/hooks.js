const playwright = require('@playwright/test');
const { Before, After, AfterStep, Status } = require('@cucumber/cucumber');
const {POManager} = require('../../pageobjects/POManager');

Before(async function () {
    const browser = await playwright.chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});

After(async function () {
    await this.page.close();
 
});

AfterStep(async function (result)
{
    if (result.status === Status.FAILED) {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
    }
});