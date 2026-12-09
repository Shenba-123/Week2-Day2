
import { test, expect } from '@playwright/test';

test('Edit Individuals in Salesforce', async ({ page }) => {

    test.setTimeout(180000);

    await page.goto('https://login.salesforce.com/');

    // Complete Salesforce login manually
    await page.pause();

    // Open App Launcher
    await page.getByRole('button', {
        name: /app launcher/i
    }).click();

    // Click View All
    await page.getByRole('button', {
        name: /view all/i
    }).click();

    // Select Individuals
    await page.getByText('Individuals', {
        exact: true
    }).click();

    await page.waitForTimeout(3000);

    // Click Individuals tab
    await page.getByRole('link', {
        name: 'Individuals',
        exact: true
    }).click();

    // Search Individual by Last Name
    const lastName = 'Kumar';

    const searchBox = page.getByPlaceholder('Search this list...');

    await searchBox.fill(lastName);
    await searchBox.press('Enter');

    await page.waitForTimeout(3000);

    // Locate Individual record
    const individualRow = page.locator('tr').filter({
        hasText: lastName
    }).first();

    await expect(individualRow).toBeVisible();

    // Click Dropdown / Row Actions
    await individualRow.getByRole('button').click();

    // Select Edit
    await page.getByRole('menuitem', {
        name: 'Edit'
    }).click();

    // Select Salutation
    await page.getByRole('combobox', {
        name: /salutation/i
    }).click();

    await page.getByRole('option', {
        name: 'Mr.'
    }).click();

    // Enter First Name
    const firstName = 'Shenba';

    await page.getByLabel('First Name').fill(firstName);

    // Save
    await page.getByRole('button', {
        name: 'Save',
        exact: true
    }).click();

    // Verify First Name
    await expect(
        page.getByText(firstName, { exact: true }).first()
    ).toBeVisible();

    console.log('Individual Updated Successfully');

});
