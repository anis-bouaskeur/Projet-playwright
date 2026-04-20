import{test,expect} from '@playwright/test';

test("login valide", async ({page})=>{
    await page.goto("https://www.saucedemo.com/");

    //saisir le username
    await page.locator("#user-name").fill("standard_user");
    //saisire password
    await page.locator("#password").fill("secret_sauce");
    //click sur le button
    await page.locator("#login-button").click();
    //assertion
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    //prendre une capture d'écran 
    await page.screenshot({path:"login valide.png",fullPage: true})
    //ae
})

test("login invalide", async ({page})=>{
    await page.goto("https://www.saucedemo.com/");

    // //saisir le username
    // await page.locator("#user-name").fill("standard_user");
    // //saisire password
    // await page.locator("#password").fill("secret_sauc");
    // //click sur le button
    // await page.locator("#login-button").click();
    // //assertion
    // //await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    // await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
    // //await page.screenshot({path:"login invalide.png",fullPage: true})
    try{
    await page.locator("#user-name").fill("standard_user");
    //saisire password
    await page.locator("#password").fill("secret_sauc");
    //click sur le button
    await page.locator("#login-button").click();
    //assertion
    //await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
}catch(error){
    await page.screenshot({path:"login invalid.png",fullPage: true})
    
}

})