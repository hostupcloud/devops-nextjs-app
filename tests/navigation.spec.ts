import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('API Docs link points to /api-docs', async ({ page }) => {
    await page.goto('/');
    const apiDocsLink = page.getByRole('link', { name: 'API Docs' });
    await expect(apiDocsLink).toHaveAttribute('href', '/api-docs');
  });

  test('tab switching between Users and Products works', async ({ page }) => {
    await page.goto('/');

    // Start on Users tab — should see Users List heading
    await expect(page.getByText('Users List')).toBeVisible();
    await expect(page.getByText('Products List')).not.toBeVisible();

    // Switch to Products
    await page.getByRole('button', { name: 'Products' }).click();
    await expect(page.getByText('Products List')).toBeVisible();
    await expect(page.getByText('Users List')).not.toBeVisible();

    // Switch back to Users
    await page.getByRole('button', { name: 'Users' }).click();
    await expect(page.getByText('Users List')).toBeVisible();
  });

  test('footer text is present', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.getByText('DevOps Lab - Program 3: Building Web UI & Connecting to REST API')
    ).toBeVisible();
  });
});
