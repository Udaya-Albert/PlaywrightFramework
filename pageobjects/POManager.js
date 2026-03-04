const {LoginPage} = require('../pageobjects/LoginPage');
const {DashboardPage} = require('../pageobjects/DashboardPage');
const {CartPage} = require('../pageobjects/CartPage');
const {CheckoutPage} = require('../pageobjects/CheckoutPage');
const {OrderDetailsPage} = require('../pageobjects/OrderDetailsPage');
const {MyOrdersPage} = require('../pageobjects/MyOrdersPage');

class POManager
{

    constructor(page)
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.myOrdersPage = new MyOrdersPage(this.page);
        this.checkoutPage = new CheckoutPage(this.page);
        this.orderDetailsPage = new OrderDetailsPage(this.page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getDashboardPage()
    {
        return this.dashboardPage;
    }

    getCartPage()
    {
        return this.cartPage
    }
    getCheckoutPage()
    {
        return this.checkoutPage;
    }
    getOrderDetailsPage()
    {
        return this.orderDetailsPage;
    }
    getMyOrdersPage()
    {
        return this.myOrdersPage;
    }
}
module.exports = {POManager};