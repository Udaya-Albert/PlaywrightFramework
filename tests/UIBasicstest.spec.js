const {test, expect} = require('@playwright/test');


test('Browser Playwright test', async ({browser})=>
{
    //chrome
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

});

test('Page Playwright test', async ({browser,page})=>
{
    
    const username = page.locator("#username")
    const signIn = page.locator("#signInBtn")
    const cardTitles = page.locator(".card-body a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  
    // console.log(await page.title());
    //await expect(page).toHaveTitle("Google");
    await page.locator("#username").fill("rahulshetty");
    await page.locator("[type='password']").fill("learning");
    await page.locator("#signInBtn").click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    username.fill("");
    await username.fill("rahulshettyacademy");
    await signIn.click();
    console.log(await page.locator(".card-body a").first().textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);


});

test.only('UI controls', async ({browser,page})=>
{
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username = page.locator("#username")
    const signIn = page.locator("#signInBtn")
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    const doclink = page.locator("[href*='documents-request']");
    await expect(doclink).toHaveAttribute("class","blinkingText");


    page.pause();
    
});

test.only('child windows handle', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("#username")
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
    
    const [newPage] = await Promise.all(
    [
    context.waitForEvent('page'), //listen to new page event - 
    documentLink.click(),
    ]
    ) //new page opened
    const text = await newPage.locator(".red").textContent();
    console.log(text);
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    console.log(domain);
    page.pause();
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").textContent());
    //username is filled at runtime from domain value so textContent will not help to return the value instead use 
    //inputValue()
    console.log(await page.locator("#username").inputValue());


});
