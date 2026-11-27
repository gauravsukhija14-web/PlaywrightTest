const {expect, test} =require('@playwright/test')

test("Login test",async function({page}){
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("input[placeholder='Username']").fill("Admin")
await page.locator("input[placeholder='Password']").fill("adqmin123")
await page.locator("//button[normalize-space()='Login']").click()
const errorMsg=await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent()
console.log("error msg" + "errorMsg");
expect(errorMsg==="Invalid creredentials").toBeTruthy()
})