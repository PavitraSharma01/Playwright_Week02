// import {test,expect} from "@playwright/test"

// test("", async({page})=>{
//     test.slow()
//     await page.goto("https://demoqa.com/automation-practice-form")
//     await expect(page).toHaveTitle(/demosite/);

//     await page.getByPlaceholder("First Name", {exact:true}).fill("Pavitra")
//     await page.getByPlaceholder("Last Name", {exact:true}).fill("Sharma")
//     await expect(page.getByPlaceholder("First Name")).toHaveValue("Pavitra");


//     await page.getByPlaceholder("name@example.com", {exact:true}).fill("pavitra@example.com")
    
//     await page.locator('//input[@id="gender-radio-1"]').click()
//     await expect(page.locator('#gender-radio-1')).toBeChecked();

    
//     await page.getByPlaceholder("Mobile Number", {exact:true}).fill("1234567890")



//     // await subjectInput.fill("Phy");
//     // await page.locator('.subjects-auto-complete__menu').locator('text=Physics').click();

//     // await subjectInput.fill("Che");
//     // await page.locator('.subjects-auto-complete__menu').locator('text=Chemistry').click();

//     // await subjectInput.fill("Mat");
//     // await page.locator('.subjects-auto-complete__menu').locator('text=Maths').click();


//     // await expect(page.locator(".subjects-auto-complete__multi-value__label")).toHaveText(["Physics", "Chemistry", "Maths"]);


//     await page.locator('//input[@id="hobbies-checkbox-1"]').click()
//     await page.locator('//input[@id="hobbies-checkbox-2"]').click()
//     await page.locator('//input[@id="hobbies-checkbox-3"]').click()
//     await expect(page.locator('#hobbies-checkbox-1')).toBeChecked();


    
//     await page.getByPlaceholder("Current Address", {exact:true}).fill("Gharuan, Mohali, Punjab, 140413, India")
//     await page.locator('//div[@class="css-19bb58m"]').click()
//     await page.locator('//div[text()="Uttar Pradesh"]').click()
//     await expect(page.locator('#city')).toBeVisible();

//     await page.locator('//input[@id="react-select-4-input"]')
//     await page.locator('//div[text()="Lucknow"]').click()

//     await page.waitForTimeout(5000)

//     await page.locator('//button[@id="submit"]').click()
//     await expect(page.locator('.modal-content')).toBeVisible();

    
// })


import { test, expect } from "@playwright/test";

test("", async ({ page }) => {
  await page.goto("https://demoqa.com/automation-practice-form");
  await expect(page).toHaveTitle(/demosite/);

  await page.getByPlaceholder("First Name").fill("Pavitra");
  await expect(page.getByPlaceholder("First Name")).toHaveValue("Pavitra");

  await page.getByPlaceholder("Last Name").fill("Sharma");

  await page.getByPlaceholder("name@example.com").fill("pavitra@example.com");

  await page.locator('//input[@id="gender-radio-1"]').click()
  await expect(page.locator("#gender-radio-1")).toBeChecked();

  const mobile = page.getByPlaceholder("Mobile Number");
  await mobile.fill("1234567890");
  await expect(mobile).toHaveAttribute("maxlength", "10");

  const subjectInput = page.locator(".subjects-auto-complete__input");
  await subjectInput.fill("Maths");
  await page.getByText("Maths", { exact: true }).click();

  await page.getByLabel("Sports").click();
  await expect(page.locator("#hobbies-checkbox-1")).toBeChecked();

  const address = page.getByPlaceholder("Current Address");
  await address.fill("Gharuan, Mohali, Punjab, 140413, India");
  await expect(address).toBeEditable();

  await page.locator("#state").click();
  await page.getByText("Uttar Pradesh").click();


  await page.locator("#city").click();
  await page.getByText("Lucknow").click();



  const submitBtn = page.getByRole("button", { name: "Submit" });
  await expect(submitBtn).toBeEnabled();
  await submitBtn.click();


  await expect(page.getByText("Thanks for submitting the form")).toBeVisible();
  await expect(page.locator("#example-modal-sizes-title-lg")).toHaveText("Thanks for submitting the form");
  await page.waitForTimeout(3000);
  await page.screenshot({ path: "screenshots/toolsqa.png" });
  //await expect(page).toHaveScreenshot('toolsqa.png"')
});