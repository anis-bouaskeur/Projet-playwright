import{test,expect} from "@playwright/test"

test.beforeEach("setup", async ({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByRole("textbox",{name:"Username"}).fill("standard_user");
    await page.getByRole("textbox",{name:"Password"}).fill("secret_sauce");
    await page.getByRole("button",{name:"Login"}).click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test("add product", async ({page})=>{

    await page.locator("#add-to-cart-sauce-labs-backpack").click();
    //await expect(page.getByRole("button",{name:"Remove"})).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeTruthy();

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText("1");

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    
})