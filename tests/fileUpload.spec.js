import{expect,test} from '@playwright/test'
test("upload file",async function({page}){
await page.goto("https://the-internet.herokuapp.com/upload")
await page.locator("#file-upload").setInputFiles("C:\\Users\\ADMIN\\Desktop\\khatiani 1.pdf")
await page.locator("#file-submit").click()
await expect(page.locator("//h3")).toHaveText("File Uploaded!")


})