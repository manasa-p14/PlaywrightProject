
/*
Assignment 5: Automate from website 3 test cases with css selector
Navigate to this application 
https://practicetestautomation.com/practice-test-login/

TestData:
Use next credentials to execute Login:
Username: student
Password: Password123

Test case 1: Positive LogIn test
Open page
Type username student into Username field
Type password Password123 into Password field
Push Submit button
Verify new page URL contains practicetestautomation.com/logged-in-successfully/
Verify new page contains expected text ('Congratulations' or 'successfully logged in')
Verify button Log out is displayed on the new 

*/

import{test,expect} from "@playwright/test"
test("Test for prcticetestautomation application using for CSS commands",async({page})=>{
//open application
await page.goto("https://practicetestautomation.com/practice-test-login/");

//Username: tagname with attribute

await page.locator("input[type='text']").fill("student");

//password: tagname with attribute
await page.locator("input[type='password']").fill("Password123");
//submit button: tagname.classname
await page.locator("button.btn").click();
await page.waitForTimeout(3000);


//url
await expect(page).toHaveURL(/logged\-in\-successfully/);

//Verify new page contains expected text ('Congratulations' or 'successfully logged in')
await expect(page.locator("body")).toContainText(/Congratulations|successfully logged in/i);

//Verify button Log out is displayed on the new 
await page.locator("a.wp-block-button__link").click();

})