
import { test, expect } from '@playwright/test';

test('Edit Lead', async ({ page }) => {

    test.setTimeout(90000);

    await page.goto('http://leaftaps.com/opentaps/control/main');

    await page.getByRole('textbox', { name: 'Username' })
        .fill('DemoSalesManager');

    await page.getByRole('textbox', { name: 'Password' })
        .fill('crmsfa');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByRole('link', { name: /CRM\/SFA/i }).click();

    await page.getByRole('link', { name: 'Leads' }).click();

    await page.getByRole('link', { name: 'Create Lead' }).click();

    await page.locator('#createLeadForm_companyName').fill('Testleaf');

    await page.locator('#createLeadForm_firstName').fill('Shenba');

    await page.locator('#createLeadForm_lastName').fill('Kumar');

    await page.locator('input[name="submitButton"]').click();

    await expect(
        page.locator('#viewLead_lastName_sp')
    ).toContainText('Kumar');

    await page.getByRole('link', { name: 'Edit' }).click();

    await page.locator('#updateLeadForm_companyName')
        .fill('TestLeaf Technologies');

    await page.getByRole('button', { name: 'Update' }).click();

    await expect(
        page.locator('#viewLead_companyName_sp')
    ).toContainText('TestLeaf Technologies');

    console.log('Lead updated successfully');

});
