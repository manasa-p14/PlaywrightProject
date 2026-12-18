
//start playwright test runner
import{test} from "@playwright/test"

test("Test for launch google application",async({page})=>{   //page fixture is executable environment

   //open application
   await page.goto("https://www.google.com")


})

test("test for launch of facebook application", async({page})=>{

   //open application
   await page.goto("https://www.facebook.com");
})