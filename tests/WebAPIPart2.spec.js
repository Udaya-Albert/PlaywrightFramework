const {test, expect} = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>
{
    const context =await browser.newContext();
    const page =await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("udayaalbert@gmail.com");
    await page.locator("#userPassword").fill("Mytesting3@");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});
})

test('Client App Login', async ({browser}) =>
{
    const email = "udayaalbert@gmail.com";
    const cc ="4542 9931 9292 2293";
    const productName = "ZARA COAT 3"
    const page = await webContext.newPage();
     await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body ");
     await page.waitForLoadState('networkidle');
     await page.locator(".card-body b").first().waitFor();
     const titles = await page.locator(".card-body b").allTextContents();
     console.log(titles);
     const count = await products.count();
     for( let i = 0;i < count; ++i)
     {
        console.log("in for loop");
        if(await products.nth(i).locator("b").textContent() === productName)
        {
            console.log("product name matches");
            console.log(await products.nth(i).locator("text= Add To Cart").textContent());
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
     }
     await page.locator("[routerlink*='cart']").click();
     await page.locator("div li").first().waitFor();
     const bool =await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
     expect(bool).toBeTruthy();
     await page.locator("text=Checkout").click();
     await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:100});
     const dropdown = page.locator(".ta-results");
     await dropdown.waitFor();
     const optionsCount = await dropdown.locator("button").count();
     for(let i = 0; i < optionsCount; ++i)
     {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
     }

     // await expect(page.locator(".user___name [type='text']").first()).toHaveValue(email);
     await page.locator(".action__submit").click();
     await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
     const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
     console.log(orderID);
     await page.locator("button[routerlink*='/myorders']").click();
     await page.locator("tbody").waitFor();
     const rows = await page.locator("tbody tr");
    
     for(let i =0; i< await rows.count();i++)
     {
        const extOrder =await rows.nth(i).locator("th").textContent();
        console.log(extOrder);
        if(orderID.includes(extOrder))
        {
            await rows.nth(i).locator("button").first().click();
            console.log("order id extracted");
            break;
        }

     }
    
     const orderIDDetails = await page.locator(".col-text").textContent();
     expect(orderID.includes(orderIDDetails)).toBeTruthy();
     const address = page.locator(".address").first();
     const billAdd = await address.locator(".text").first().textContent();
     console.log(billAdd);
     expect(billAdd.includes(email)).toBeTruthy();






});
