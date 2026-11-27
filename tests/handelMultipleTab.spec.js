const{expect, test}=require('@playwright/test')
test("handle multiple tab",async function ({browser}) {
    
const context=await browser.newContext
const page=await context.newPage()
await page.goto("https://freelance-learn-automation.vercel.app/login")
const[newPage]=await Promise.all(
    [
    context

    ]
)


    
})