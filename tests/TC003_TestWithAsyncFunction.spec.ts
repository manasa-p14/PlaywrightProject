
/*

without test runner
===========
Using Asyncchronous Function(IIFE): Immediate invoke function expression
----------------
-for manual browser setup and execution
(()=>{
  console.log("Hello all");

})();

*/

import {Browser,BrowserContext,expect,Page,chromium } from "@playwright/test"

(async()=>{

//start the browser chromium microsoft edge
//launch():promise<Browser>; Returns the browser instance.
let browser:Browser=await chromium.launch({headless:false,channel:'msedge'});

//open isolated window: context
//newContext():Promise<BrowserContext): Creates a new browser context. It wont share cookies/cache with other contexts.
let context:BrowserContext=await browser.newContext();

//open new tab: page
//newPage():Promise<page>: Creates a new page in the browser context.
let page:Page=await context.newPage();

await page.goto("https://automationplayground.com/crm/");

//assert title
await expect(page).toHaveTitle("Customer Service");
console.log("Application title is: "+await page.title());

//to close session
//await page.close();
//await context.close();
await browser.close();

})();