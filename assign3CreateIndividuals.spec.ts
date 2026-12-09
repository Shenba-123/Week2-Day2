
import { test, expect } from '@playwright/test';

test('Create Individuals in Salesforce', async ({ page }) => {

    test.setTimeout(120000);

    await page.goto('https://login.salesforce.com/', {
        waitUntil: 'domcontentloaded'
    });

    // Switch to username login
    await page.getByText('Log In with Username', {
        exact: true
    }).click();

    await page.locator('#username').waitFor({
        state: 'visible',
        timeout: 30000
    });

    await page.locator('#username').fill('Shenba');

    // Wait for password field
    await page.locator('input[type="password"]').waitFor({
        state: 'visible',
        timeout: 30000
    });

    await page.locator('input[type="password"]').fill('Welcome@123');

    await page.locator('#Login').click();

    await page.waitForURL(
        url => !url.toString().includes('login.salesforce.com'),
        { timeout: 90000 }
    );

    await page.waitForLoadState('domcontentloaded');

    // Open App Launcher
    await page.getByRole('button', {
        name: /app launcher/i
    }).click();

    // View All
    await page.getByRole('button', {
        name: /view all/i
    }).click();

    // Open Individuals
    await page.getByText('Individuals', {
        exact: true
    }).click();

    await page.waitForTimeout(3000);

    // Open Individuals navigation menu
    await page.getByRole('button', {
        name: /show navigation menu/i
    }).click();

    // New Individual
    await page.getByText('New Individual', {
        exact: true
    }).click();

    // Enter Last Name
    const lastName = 'kumar';

    await page.getByLabel('Last Name').fill(lastName);

    // Save
    await page.getByRole('button', {
        name: 'Save',
        exact: true
    }).click();

    // Verify Individual creation
    await expect(
        page.locator('lightning-formatted-name')
    ).toContainText(lastName, {
        timeout: 30000
    });

    console.log('Individual Created Successfully');

});
