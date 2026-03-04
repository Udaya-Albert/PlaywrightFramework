class CartPage
{

    constructor(page)
    {
        this.page = page;
        this.waitForCart =page.locator("div li");
        this.productName =page.locator("div li h3");
        this.checkoutButton = page.locator("text=Checkout");
    }

    async verifyProductInCart(productName)
    {
        await this.waitForCart.first().waitFor();
             return await this.productName.filter({ hasText: productName }).isVisible();
             
    }

    async goToCheckout()
    {
       await this.checkoutButton.click(); 
    }
}

module.exports = {CartPage};