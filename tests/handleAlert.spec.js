import{expect, test} from '@playwright/test'
test("Handle Alert",async function({page}){
await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
await page.locator("//button[normalize-space()='Click for JS Alert']").click()
await page.waitForTimeout(4000)
})

test("Handle Confirm box", async function({page}) {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
     page.on("dialog", async DD => {
       await expect(DD.type()).toContain("confirm")
        await expect(DD.message()).toContain("I am a JS Confirm")
        await DD.dismiss()
    })
    await page.locator("(//button[normalize-space()='Click for JS Confirm'])[1]").first().click()
    await page.waitForTimeout(4000)
})


test.only("Handle prompt", async function({page}) {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
     page.on("dialog", async DD => {
       await expect(DD.type()).toContain("prompt")
        await expect(DD.message()).toContain("I am a JS prompt")
        await DD.accept('gaurav')
      
    })
      
    await page.locator("//button[normalize-space()='Click for JS Prompt']").first().click()
    await page.waitForTimeout(4000)
})