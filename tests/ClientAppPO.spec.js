const {test, expect} = require('@playwright/test');
const {customtest} = require('./utils/tes-base');
const {POManager} = require('../pageobjects/POManager');
//json-->string-->object
const testData = JSON.parse(JSON.stringify(require("./utils/placeorderTestData.json")));

for(const data of testData)
{
test(`Client App Login for ${data.productName}`, async ({browser,page}) =>
{
    const poManager = new POManager(page);
    const cc ="4542 9931 9292 2293";
    const products = page.locator(".card-body ");

    //Login Page

    const loginPage = poManager.getLoginPage();
    await loginPage.navigateToURL();

    await loginPage.validLogin(data.userName,data.password);

    //Dashboard Page

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    //Cart Page
    const cartPage = poManager.getCartPage();
    const isVisible = await cartPage.verifyProductInCart(data.productName);
    expect(isVisible).toBeTruthy();
    await cartPage.goToCheckout();

    //Checkout Page
    const checkoutPage = poManager.getCheckoutPage();
    await checkoutPage.selectCountry();

    //Order Details Page
    const orderDetailsPage = poManager.getOrderDetailsPage();
    const confirmationMessage = await orderDetailsPage.verifyOrderConfirmation();
    expect(confirmationMessage).toContain(" Thankyou for the order. ");
    const orderID = await orderDetailsPage.getOrderID(); 
    await orderDetailsPage.navigateToMyOrders();

    //My Orders Page
    const myOrdersPage = poManager.getMyOrdersPage();
    const extOrder = await myOrdersPage.findOrderById(orderID);
    expect(extOrder).toBeTruthy();
     
     const address = page.locator(".address").first();
     const billAdd = await address.locator(".text").first().textContent();
     console.log(billAdd);
     expect(billAdd.includes(data.userName)).toBeTruthy();

});
}
customtest.only(`Client App Login `, async ({browser,page,testDataForOrder}) =>
{
    const poManager = new POManager(page);
    const cc ="4542 9931 9292 2293";
    const products = page.locator(".card-body ");

    //Login Page

    const loginPage = poManager.getLoginPage();
    await loginPage.navigateToURL();

    await loginPage.validLogin(testDataForOrder.userName,testDataForOrder.password);

    //Dashboard Page

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    //Cart Page
    const cartPage = poManager.getCartPage();
    const isVisible = await cartPage.verifyProductInCart(testDataForOrder.productName);
    expect(isVisible).toBeTruthy();
    await cartPage.goToCheckout();

    //Checkout Page
    const checkoutPage = poManager.getCheckoutPage();
    await checkoutPage.selectCountry();


});


