const {test, expect,request} = require('@playwright/test');
const {APIUtils} = require('./utils/APIUtils');
const loginPayload = {userEmail: "udayaalbert@gmail.com",userPassword:"Mytesting3@"};
const orderPayLoad = {orders:[{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
const fakePayLoadOrders = {data : [], message : "No Orders" };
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
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route =>
        {
            const response = await page.request.fetch(route.request());
            let body =JSON.stringify(fakePayLoadOrders);
            route.fulfill(
                {
                    response,
                    body,
                }
        );
    }
    );
        

        await page.locator("button[routerlink*='/myorders']").click();
        await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    
     console.log(await page.locator(".mt-4").textContent());
    
   


});
