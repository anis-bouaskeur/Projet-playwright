import{test,expect} from '@playwright/test';

test('firt test', async function ({page}){
    // Aller sur le site sauce demo
    await page.goto('https://www.saucedemo.com/')

})

test('second test', async ({page})=>{
        // Aller sur le site sauce demo
    await page.goto('https://www.saucedemo.com/')

})