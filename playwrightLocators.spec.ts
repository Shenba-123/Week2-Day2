
import { test, expect } from "@playwright/test";

test("Verify ParaBank navigation using alternative locators", async ({ page }) => {

    // STEP 1: Open ParaBank website
    await page.goto("https://parabank.parasoft.com/parabank/index.htm");

    // STEP 2: Verify and click Forgot login info
    const forgotLink = page.locator('a[href*="lookup.htm"]');

    await expect(forgotLink).toBeVisible();
    await forgotLink.click();

    // STEP 3: Return to ParaBank home page
    await page.goBack();

    // STEP 4: Verify and click ParaBank logo
    const logo = page.locator('img[title="ParaBank"]');

    await expect(logo).toBeVisible();
    await logo.click();

    // STEP 5: Click Locations
    const locationsLink = page.locator('a').filter({
        hasText: /^Locations$/
    }).first();

    await locationsLink.click();

    // STEP 6: Click Search icon
    const searchIcon = page.locator('svg').nth(1);

    await searchIcon.click();

    // STEP 7: Enter Chennai in Search textbox
    const searchBox = page.locator('input[name="search"]');

    await searchBox.fill("chennai");

    // STEP 8: Verify entered value
    await expect(searchBox).toHaveValue("chennai");

    await page.waitForTimeout(3000);

    console.log("Current URL:", page.url());
    console.log("Current Title:", await page.title());

});
