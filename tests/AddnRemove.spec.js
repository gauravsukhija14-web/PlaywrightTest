import { expect,test } from "@playwright/test"
test("AddnRemove Element",async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/")
   await page.getByText('Add/Remove Elements').click()
   const AddElement=await page.getByRole('button',{name:'Add Element'})
   const deleteElement= await page.getByRole("button",{name:"Delete"})
   for(let i=0;i<2;i++){
    await AddElement.click()
   }
   await expect(deleteElement).toHaveCount(3)
   await page.waitForTimeout(5000)

})
