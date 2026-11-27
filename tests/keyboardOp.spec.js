import {expect, test} from '@playwright/test'
test("keyboard operation",async function({page}){
await page.goto("https://orangehrm.com/book-a-free-demo")
await page.locator("//input[@id='Form_getForm_FullName']").click()
await page.keyboard.type("Mukesh Otwani")
await page.keyboard.press("ArrowLeft")
await page.keyboard.down("Shift")
for(let i=0; i<3;i++)
{
    await page.keyboard.press("ArrowLeft")
}
await page.keyboard.up("Shift")
await page.keyboard.press("Backspace")

await page.waitForTimeout(2000)
   await page.keyboard.press("Enter");
await page.waitForTimeout(3000)
})