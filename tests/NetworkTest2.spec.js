const {test, expect} = require('@playwright/test');


test('Client App Login', async ({browser,page}) =>
{
    const email = "udayaalbert@gmail.com";
    const cc ="4542 9931 9292 2293";
    const productName = "ZARA COAT 3"
    const products = page.locator(".card-body ");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Mytesting3@");
     await page.locator("[value='Login']").click();
     await page.waitForLoadState('networkidle');
     await page.locator(".card-body b").first().waitFor();

     await page.locator("button[routerlink*='/myorders']").click();
     await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route => route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=686948747974979749'}))
        await page.locator("button:has-text('View')").first().click()
        ;
        await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");



});