import { remote } from 'webdriverio';


describe('Login Scenario', function(){

    it('Login Sucess Scenario', async()=>{
        //this.retries(2);

        await browser.url("/loginpagePractise/")
        console.log(await browser.getTitle());
        const allCookies = await browser.getCookies();
        console.log('All Cookies:', allCookies);

        await expect(browser).toHaveTitle(expect.stringContaining("LoginPage Practise | Rahul Shetty Academy"));
        await browser.$("#username").setValue("rahulshettyacademy");
        await browser.$("#password").setValue("learning");
        await browser.$("//span[text()=' User']").click();
        await browser.$("#okayBtn").click();
        const dropdown= await browser.$("select.form-control");
        await dropdown.selectByVisibleText("Consultant");
        await browser.$('#signInBtn').click();
        browser.waitUntil(async() =>
             await $('$a.btn-primary').getText()===' Checkout ( 0 )',
        {
            timeout: 5000,
            timeoutMsg: "Not moved to next page"
            
        })
        const newpageTitle= await browser.getTitle();
        console.log("Title is" + newpageTitle);
        //await browser.saveScreenshot('screenshot.png');
    }
    )
    xit('Login fail Scenario1', async()=>{

        await browser.url("https://rahulshettyacademy.com/loginpagePractise/")
        console.log(await browser.getTitle());
        const allCookies = await browser.getCookies();
        console.log('All Cookies:', allCookies);

        await expect(browser).toHaveTitle(expect.stringContaining("LoginPage Practise | Rahul Shetty Academy"));
        await browser.$("#username").setValue("rahulshettyacademy");
        await browser.$("#password").setValue("learng");
        await browser.$("//span[text()=' User']").click();
        await browser.$("#okayBtn").click();
        const dropdown= await browser.$("select.form-control");
        await dropdown.selectByVisibleText("Consultant");
        await browser.$('#signInBtn').click();
        console.log(browser.getTitle());
        await browser.saveScreenshot('screenshot.png');
    }
    )

})