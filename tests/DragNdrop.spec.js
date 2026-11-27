import {test, expect} from '@playwright/test'
test("Drag and drop operation", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com")
    await page.getByText('Drag and Drop').click()
    await page.locator('#column-a').dragTo(page.locator('#column-b'))
    await page.waitForTimeout(6000)

}
)
