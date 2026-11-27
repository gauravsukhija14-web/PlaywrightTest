import{expect,test} from 'playwright/test'
test("dropdown handle", async function({page}){
await page.goto("https://freelance-learn-automation.vercel.app/signup")
await page.locator("#state").selectOption({label:"Goa"})
await page.waitForTimeout(1000)
await page.locator("#state").selectOption({value:"Himachal Pradesh"})
await page.waitForTimeout(2000)
await page.locator("#state").selectOption({index:8})
await page.waitForTimeout(3000)
const value=await page.locator("#state").textContent()
await expect(value.includes("Delhi")).toBeTruthy()



})