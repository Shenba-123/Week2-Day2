import { test, expect } from '@playwright/test';

test('Login to Salesforce and Create Lead', async ({ page }) => {

    test.setTimeout(120000);

    // Open Salesforce
    await page.goto('https://login.salesforce.com/');

    await page.getByPlaceholder('Enter your email address...').fill('shenba.hicet@gmail.com');

    await page.getByRole('button', { name: 'Continue' }).click();

    await page.waitForLoadState('networkidle');

    await page.locator('input[type="password"]').first().fill('Shen@123');

    await page.getByRole('button', { name: /log in/i }).click();

    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'App Launcher' }).click();

    await page.getByText('View All').click();

    await page.getByText('Sales').click();

    await page.getByRole('link', { name: 'Leads' }).click();

    await page.getByRole('button', { name: 'New' }).click();

    await page.locator('button[name="salutation"]').click();
    await page.getByText('Mrs.').click();

    // Lead Details
    const firstName = 'shenba';
    const lastName = 'valli';

    await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    await page.getByRole('textbox', { name: 'Company' }).fill('TestLeaf');

    await page.getByRole('button', { name: 'Save' }).click();

    await expect(
        page.getByText(`${firstName} ${lastName}`)
    ).toBeVisible();

    console.log('Lead Created Successfully');
});