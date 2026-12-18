/*
Assignment no-6
==================
Navigate to https://automationplayground.com/crm/ app and
 automate login and logout using Xpath
*/


import{test,expect} from "@playwright/test"

test("Test for CRM application login and logout process",async({page})=>{

//open application
await page.goto("https://automationplayground.com/crm");



await page.waitForTimeout(3000);


})