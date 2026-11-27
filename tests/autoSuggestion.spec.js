import { expect,test } from "@playwright/test";
test("handle auto suggestion using keyboard", async function({page}){
await page.goto("https://www.google.com/")
await page.locator("//textarea[@id='ti6dpd']").fill("Mukesh Otwani")
await page.waitForSelector("//li[@role='presentation']")
await page.keyboard.press("ArrowDown")
await page.keyboard.press("ArrowDown")
await page.waitForTimeout(5000)
await page.keyboard.press("Enter")
await page.waitForTimeout(7000

)
})

test.only("handle auto suggestion using loop", async function({page}){
await page.goto("https://www.google.com/")
await page.locator("//textarea[@id='ti6dpd']").fill("Mukesh Otwani")
await page.waitForSelector("//li[@role='presentation']")
const element=await page.$$("//li[@role='presentation']")
for(let i=0;i<element.length;i++)
{
    const text=await element[i].textContent()
    if(text.includes('Playwright'))
    {
        await element[i].click()
        break
    }
}

await page.waitForTimeout(5000)

})
