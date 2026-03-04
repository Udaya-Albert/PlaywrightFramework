const {test, expect} = require('@playwright/test');

test('Client App Login', async ({browser,page}) =>
{
    const email = "udayaalbert@gmail.com";
    const cc ="4542 9931 9292 2293";
    const productName = "ZARA COAT 3"
    const products = page.locator(".card-body ");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Mytesting3@");
     await page.getByRole("button",{name:"Login"}).click();
     await page.waitForLoadState('networkidle');
     await page.locator(".card-body b").first().waitFor();
    
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
    .getByRole("button",{name:"Add To Cart"}).click();
    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();

     await page.locator("div li").first().waitFor();
     await expect(page.getByText("ZARA COAT 3")).toBeVisible();
     await page.getByRole("button",{name:"Checkout"}).click();

    await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay:100});
    await page.getByRole("button",{name:"India"}).nth(1).click();
    await page.getByText("PLACE ORDER").click();

     
     await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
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
