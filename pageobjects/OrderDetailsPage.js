class OrderDetailsPage

{
    constructor(page)
    {
        this.page = page;
        this.confirmationText =  page.locator(".hero-primary");
        this.orderID = page.locator(".em-spacer-1 .ng-star-inserted");
        this.myOrdersButton = page.locator("button[routerlink*='/myorders']");
    }
async verifyOrderConfirmation()
{
        await this.confirmationText.waitFor();
        return await this.confirmationText.textContent();
}

async getOrderID()
{
    return await this.orderID.textContent();
}

async navigateToMyOrders()
{
    await this.myOrdersButton.click();
}
}
module.exports = {OrderDetailsPage};