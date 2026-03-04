const {test, expect,request} = require('@playwright/test');
const {APIUtils} = require('./utils/APIUtils');
const loginPayload = {userEmail: "udayaalbert@gmail.com",userPassword:"Mytesting3@"};
const orderPayLoad = {orders:[{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let response;


test.beforeAll(async() =>
{
        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext,loginPayload);
        response = await apiUtils.createOrder(orderPayLoad);

});


test('Place the order', async ({page}) =>
{
   
    await page.addInitScript(value =>
    {
        window.localStorage.setItem('token',value);
    },response.token);

    const email = "udayaalbert@gmail.com";
    const cc ="4542 9931 9292 2293";
    const productName = "ZARA COAT 3"
    await page.goto("https://rahulshettyacademy.com/client/");
     await page.locator("button[routerlink*='/myorders']").click();
     await page.locator("tbody").waitFor();
     const rows = await page.locator("tbody tr");
    
     for(let i =0; i< await rows.count();i++)
     {
        const extOrder =await rows.nth(i).locator("th").textContent();
        console.log(extOrder);
        if(response.orderId.includes(extOrder))
        {
            await rows.nth(i).locator("button").first().click();
            console.log("order id extracted");
            break;
        }

     }
    
     const orderIDDetails = await page.locator(".col-text").textContent();
     page.pause();
     expect(response.orderId.includes(orderIDDetails)).toBeTruthy();
     const address = page.locator(".address").first();
     const billAdd = await address.locator(".text").first().textContent();
     console.log(billAdd);
     expect(billAdd.includes(email)).toBeTruthy();


});
