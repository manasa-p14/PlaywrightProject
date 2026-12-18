
//start test runner
import {test,expect} from "@playwright/test";

test("Test for google title and url validation",async({page})=>{

    //open application
    await page.goto("https://www.google.com");

    //get the title of application: title():promise<string>
    let appTitle:string=await page.title();
    console.log("Title is: "+appTitle);
    

    //Generic Assertion:variable level GenericAssertions,here autowait of 5sec is not applicable
    expect(appTitle).toBe("Google"); //pass

  //Page level assertion: autowait of 5sec is applicable
   // await expect(page).toHaveTitle("Googleapp"); //Error will throw after 5sec autowait 
   
   await expect(page).toHaveTitle("Google"); //pass
    console.log("Application title is: "+appTitle);

    //get the current url in console
    let currentUrl=page.url();
    console.log(currentUrl);
   
    //assert this url: Generic exact equality:toBe()  partial match: toContain()
    expect(currentUrl).toBe("https://www.google.com/");

    //partial match: google.com
    expect(currentUrl).toContain("google.com");
  

    //assertion with PW methods: url validation: toHaveurl()
    await expect(page).toHaveURL("https://www.google.com/"); //exact match/full match
    
    //partial assertion is possible with regular expression
    //assert that url should have google: toHaveURL(/partial text/)
    //before every special character use in pattern \ back slash
    await  expect(page).toHaveURL(/google/);
    
    //assert that url should have google.com
    await expect(page).toHaveURL(/google\.com\//);
   
    await expect(page).toHaveURL(/https\:\/\/www\.google\.com\//);
     console.log("Current Url is: "+currentUrl);

  // vakidate title
  /* let expTitle="google";
  if(appTitle=== expTitle)
{
    console.log("Title matched!");
}
else
    {
    console.log("Title not matched!");
    }
}) */
})
