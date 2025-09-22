describe('Login Scenario', ()=>{

    it('@smoke Login Fail Scenario', async()=>{

        await browser.url("https://rahulshettyacademy.com/loginpagePractise/")
        console.log(await browser.getTitle());
        const allCookies = await browser.getCookies();
        console.log('All Cookies:', allCookies);

        await expect(browser).toHaveTitle(expect.stringContaining("LoginPage Practise | Rahul Shetty Academy"));
        await browser.$("#username").setValue("rahulshettyacademy");
        await browser.$("#password").setValue("leaing");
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