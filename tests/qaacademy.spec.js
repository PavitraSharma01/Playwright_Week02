import { test, expect } from "@playwright/test";

test("vtech form", async ({ page }) => {
  await page.goto("https://vinothqaacademy.com/demo-site/");
  await expect(page).toHaveTitle(/Demo Site/);

  // Name
  await page.getByLabel("First Name").fill("Pavitra");
  await expect(page.getByLabel("First Name")).toHaveValue("Pavitra");
  await page.getByLabel("Last Name").fill("Sharma");

  // Gender
  await page.locator('//label[@for="vfb-31-1"]').click();
  await expect(page.locator("#vfb-31-1")).toBeChecked();
  // Course Interested
  await page.getByLabel("Java").check();
  await page.getByLabel("Functional Testing").check();
  await expect(page.getByLabel("Java")).toBeChecked();

  // Address
  //await expect(address).toBeEditable();
  await page.getByLabel("Address").fill("Gharuan");
  await page.getByLabel("Street Address").fill("Gharaun Road");
  await page.getByLabel("City").fill("Mohali");
  await page.getByLabel("State / Province / Region").fill("Punjab");
  await page.getByLabel("Postal / Zip Code").fill("140413");
  

  // Country (custom dropdown → fallback locator)
  await page.locator('(//b[@role="presentation"])[1]').click();
  const countrySearch = page.locator('//input[@type="search"]');
  await expect(countrySearch).toBeVisible();
  // page.locator('(//b[@role="presentation"])[1]').click();
  await page.locator('//input[@type="search"]').fill("India");
  await page.keyboard.press("Enter");

  // Email
  await page.getByLabel("Email").fill("sharmapavitra316@gmail.com");
  await expect(page.getByLabel("Email")).toHaveAttribute("type", "email");

  // Date
  await page.getByLabel("Date of Demo").fill("07/08/2003");

  // Time (custom dropdowns)
  await page.locator('(//b[@role="presentation"])[2]').click();
  await page.locator('//input[@class="select2-search__field"]').fill("07");
  await page.keyboard.press("Enter");

  await page.locator('(//b[@role="presentation"])[3]').click();
  await page.locator('//input[@class="select2-search__field"]').fill("30");
  await page.keyboard.press("Enter");

  // Mobile
  await page.getByLabel("Mobile Number").fill("7017629961");

  // Query
  await page.getByLabel("Enter your query").fill("Assignment Topbrains");

  // Verification
  await page.getByLabel("Please enter two digits as displayed in Example").fill("33");

  // Submit
  await expect(page.getByRole("button", { name: "Submit" })).toBeEnabled();
  await page.getByRole("button", { name: "Submit" }).click();

  await page.waitForTimeout(3000);
  await page.screenshot({ path: "screenshots/vtech.png" });
  //await expect(page).toHaveScreenshot('vtech.png"')
});