class CheckoutPage
{
    constructor(page)
    {

        this.page = page;
        this.countryInput = page.locator("[placeholder*='Country']");
        this.countryDropdown = page.locator(".ta-results");
        this.countryDropdownButton = this.countryDropdown.locator("button");
        this.submitButton = page.locator(".action__submit");
    }

    async selectCountry()
    {

    await this.countryInput.pressSequentially("ind",{delay:100});
     await this.countryDropdown.waitFor();
     const optionsCount = await this.countryDropdownButton.count();
     for(let i = 0; i < optionsCount; ++i)
     {
        const text = await this.countryDropdownButton.nth(i).textContent();
        if (text === " India")
        {
            await this.countryDropdownButton.nth(i).click();
            break;
        }
     }

     // await expect(page.locator(".user___name [type='text']").first()).toHaveValue(email);
     await this.submitButton.click();
    }
}

module.exports = {CheckoutPage};