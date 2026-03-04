class MyOrdersPage
{
    constructor(page)
    {
        this.page = page;
        this.ordersTable = page.locator("tbody")
        this.orderRows = page.locator("tbody tr");
    }

    async findOrderById(orderID)
    {
        await this.ordersTable.waitFor();
        for(let i =0; i< await this.orderRows.count();i++)
     {
        const extOrder =await this.orderRows.nth(i).locator("th").textContent();
        console.log(extOrder);
        if(orderID.includes(extOrder))
        {
            await this.orderRows.nth(i).locator("button").first().click();
            console.log("order id extracted");
            return true;
        }

     }
        return false;
    }
}
module.exports = {MyOrdersPage};