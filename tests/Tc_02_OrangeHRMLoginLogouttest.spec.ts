
/*
Assignment4:
Write script for Login and Logout Functionality of Orangehrm using cssSelector
Use URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

*/
import{test,expect} from "@playwright/test"
test("Test for OrangeHRM application using for CSS commands",async({page})=>{
//open application
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

//Username: tagname with attribute

await page.locator("input[placeholder='Username']").fill("Admin");

//password: tagname with attribute
await page.locator("input[type='password']").fill("admin123");
//login button: tagname.classname
await page.locator("button.oxd-button").click();
await page.waitForTimeout(3000);
//hyperlink
//await page.locator("span.oxd-userdropdown-tab").last().click();









})