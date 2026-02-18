import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const productsDataPath = path.join(process.cwd(), 'data', 'products.json');
const originalProducts = [
  { id: 1, name: 'Laptop', price: 999.99, stock: 50 },
  { id: 2, name: 'Mouse', price: 29.99, stock: 200 },
  { id: 3, name: 'Keyboard', price: 79.99, stock: 150 },
];

test.describe('Products CRUD', () => {
  test.beforeEach(() => {
    fs.writeFileSync(productsDataPath, JSON.stringify(originalProducts, null, 2));
  });

  test.afterAll(() => {
    fs.writeFileSync(productsDataPath, JSON.stringify(originalProducts, null, 2));
  });

  test('add a new product via the form', async ({ page }) => {
    await page.goto('/');

    // Switch to Products tab
    await page.getByRole('button', { name: 'Products' }).click();

    await page.getByPlaceholder('Product Name').fill('Monitor');
    await page.getByPlaceholder('Price').fill('349.99');
    await page.getByPlaceholder('Stock').fill('25');
    await page.getByRole('button', { name: 'Add Product' }).click();

    // Verify new product appears in table
    await expect(page.getByText('Monitor')).toBeVisible();
    await expect(page.getByText('$349.99')).toBeVisible();
  });

  test('delete a product and verify removal', async ({ page }) => {
    await page.goto('/');

    // Switch to Products tab
    await page.getByRole('button', { name: 'Products' }).click();

    // Wait for products to load
    await expect(page.getByText('Laptop')).toBeVisible();

    // Find Laptop's row and click Delete
    const laptopRow = page.locator('tr', { hasText: 'Laptop' });
    await laptopRow.getByRole('button', { name: 'Delete' }).click();

    // Verify Laptop is removed
    await expect(page.getByText('Laptop')).not.toBeVisible();
  });
});
