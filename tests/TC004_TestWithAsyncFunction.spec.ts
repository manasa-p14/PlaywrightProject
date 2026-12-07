import { Browser, BrowserContext, chromium,expect,Page } from "@playwright/test";

(async()=>{

//Open chrome browser from chromium instance
let browser:Browser=await chromium.launch({headless:false,channel:'chrome'});

//open isolated window: context
let context:BrowserContext=await browser.newContext();

//open new tab: page
let page:Page=await context.newPage();
await page.goto("https://tutorialsninja.com/demo/index.php?");

//Assert or validate title
//get the title with validate for /demo/index.php
await expect(page).toHaveTitle("Your Store");
console.log("Application title is: "+await page.title());

    //assert that url should have /demo/index.php
    await expect(page).toHaveURL(/demo\/index\.php/);

    const currentUrl = page.url();
    console.log("Current Url is: " + currentUrl);

})()