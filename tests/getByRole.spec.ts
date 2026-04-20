import{test,expect} from '@playwright/test';

test.beforeEach("setup", async ({page})=>{
    await page.goto("https://www.saucedemo.com/");
})
//pour mener à faire un bon nettoyage de nos script et les rendre propre pour le prochain script
test.afterEach("tearDown", async ({page})=>{
    await page.context().clearCookies()
    await page.evaluate(()=>localStorage.clear())
})

test("login valide", {tag:"@valide"}, async ({page})=>{
    //await page.goto("https://www.saucedemo.com/");
    await page.getByRole("textbox",{name:"Username"}).fill("standard_user");
    await page.getByRole("textbox",{name:"Password"}).fill("secret_sauce");
    await page.getByRole("button",{name:"Login"}).click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test("login invalide", {tag:["@smok","@reression"]}, async ({page})=>{
    //await page.goto("https://www.saucedemo.com/");
    await page.getByRole("textbox",{name:"Username"}).fill("standard_user");
    await page.getByRole("textbox",{name:"Password"}).fill("secret_sauc");
    await page.getByRole("button",{name:"Login"}).click();
    await expect(page.getByRole("heading",{name:"Epic sadface: Username and password do not match any user in this service"})).toBeVisible();
})