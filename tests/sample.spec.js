const {expect, test} =require('@playwright/test')
test("My first test", async function({page}){
    expect(18).toBe(18)

})
test("my second test",async function({page}){

expect("gaurav").toBe("gaurav")})

test('My third test',async function({page}){
expect('Sukhija').toContain('S')

await page.goto("https://www.google.com/")
const url=await page.url
console.log("Title is"+url)
const title=await page.title
console.log("title is"+title)
await expect(page).toHaveTitle("Google")
})