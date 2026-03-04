const { When, Then, Given } = require('@cucumber/cucumber');
const {POManager} = require('../../pageobjects/POManager');
const {expect} = require('@playwright/test');
const playwright = require('@playwright/test');

Given('a login to Ecommerce application with {string} and {string}',{timeout : 100*1000}, async function (userName, password) {
    // Write code here that turns the phrase above into concrete actions
    //Login Page
    const loginPage = this.poManager.getLoginPage();
    await loginPage.navigateToURL();
    await loginPage.validLogin(userName, password);

    });

When('Add {string} to Cart',{timeout : 100*1000},  async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    //Dashboard Page
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();
    });

Then('Verify {string} is displayed in the Cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.cartPage = this.poManager.getCartPage();
    const isVisible = await this.cartPage.verifyProductInCart(productName);
    expect(isVisible).toBeTruthy();
    await this.cartPage.goToCheckout();
    });

When('Enter valid country and place the Order', async function () {
    // Write code here that turns the phrase above into concrete actions
     const checkoutPage = this.poManager.getCheckoutPage();
    await checkoutPage.selectCountry();
    });

Then('Verify order is present in Myorders page', async function () {
    // Write code here that turns the phrase above into concrete actions
    //Order Details Page
    const orderDetailsPage = this.poManager.getOrderDetailsPage();
    const confirmationMessage = await orderDetailsPage.verifyOrderConfirmation();
    expect(confirmationMessage).toContain(" Thankyou for the order. ");
    const orderID = await orderDetailsPage.getOrderID(); 
    await orderDetailsPage.navigateToMyOrders();

    //My Orders Page
    const myOrdersPage = this.poManager.getMyOrdersPage();
    const extOrder = await myOrdersPage.findOrderById(orderID);
    expect(extOrder).toBeTruthy();
     
    
    });   