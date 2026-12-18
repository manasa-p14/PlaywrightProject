
/*
Assignment 3:Practice navigation methods.
Steps
Open https://www.amazon.in/
open https://www.google.com/
get the title and print same
Navigate back
get the title and print same
Navigate forward
get the title and print same
Reload page
*/

import{test,expect} from "@playwright/test"
test("Test for navigation commands in playwright",async({page})=>{

//open amazon application
await page.goto("https://www.amazon.in");

//open google application
await page.goto("https://www.google.com");

//get the title and print same
//assertion
console.log("Application title is: "+await page.title());

//navigate or goBack
await page.goBack();
console.log("Application title is: "+await page.title());

//navigate goForward
await page.goForward();
await page.waitForTimeout(2000);
console.log("Application title is: " + await page.title());

await page.reload();










})