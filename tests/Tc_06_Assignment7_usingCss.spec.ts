
/*
Assignment no-7
===================
Navigate to https://tutorialsninja.com/demo/index.php?route=account/login app
and automate using xpath login and logout 

*/


import{test,expect} from "@playwright/test"

test("Test for application login with xpath", async({page})=>{
//url
await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
//email
await page.locator("//input[@id='input-email']").fill("manasa.puttaparthi@gmail.com");
//password
await page.locator("//input[@id='input-password']").fill("Loveyoudad@1");
//login button
await page.locator("//input[@type='submit']").click();
//account URL check assertion
await expect(page).toHaveURL(/account\/account/);
console.log("Current url is: "+page.url()); //to print current URL we use page.url() method

//to get text
await expect(page.locator("//h2").first()).toHaveText("My Account");
console.log("Text is: "+await page.locator("//h2").first().innerText());//print the exact text in console

//await page.waitForTimeout(3000);
let allOptions:string[]=await page.locator("div.list-group>a").allInnerTexts();
console.log("Total elements are: "+allOptions.length);//13

await expect(page.locator("div.list-group>a")).toHaveCount(13);
//toHaveCount(13) returns:Ensures the Locator resolves to an exact number of DOM nodes.

//print every text
for(let option of allOptions)
{
    console.log(option);
}

console.log(allOptions);

await page.waitForTimeout(5000);


})