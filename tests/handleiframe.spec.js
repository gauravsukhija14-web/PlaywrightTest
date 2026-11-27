const{expect,test}=require('@playwright/test')
test("handle frame",async function({page}){
await page.goto("https://docs.oracle.com/javase/8/docs/api/")
const iframe=await page.frameLocator("//frame[name='packageListFrame']")
await iframe.locator("//a[text()='java.applet']").click()
await page.pause();
})