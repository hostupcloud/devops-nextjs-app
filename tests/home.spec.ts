import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const usersDataPath = path.join(process.cwd(), 'data', 'users.json');
const productsDataPath = path.join(process.cwd(), 'data', 'products.json');

const originalUsers = [
  { id: 1, name: 'Alice', email: 'alice@example.com', role: 'admin' },
  { id: 2, name: 'Bob', email: 'bob@example.com', role: 'developer' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com', role: 'viewer' },
];
const originalProducts = [
  { id: 1, name: 'Laptop', price: 999.99, stock: 50 },
  { id: 2, name: 'Mouse', price: 29.99, stock: 200 },
  { id: 3, name: 'Keyboard', price: 79.99, stock: 150 },
];

test.describe('Home Page', () => {
  test.beforeEach(() => {
    fs.writeFileSync(usersDataPath, JSON.stringify(originalUsers, null, 2));
    fs.writeFileSync(productsDataPath, JSON.stringify(originalProducts, null, 2));
  });

  test.afterAll(() => {
    fs.writeFileSync(usersDataPath, JSON.stringify(originalUsers, null, 2));
    fs.writeFileSync(productsDataPath, JSON.stringify(originalProducts, null, 2));
  });

  test('page loads with correct title', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText('DevOps Demo App');
  });

  test('users tab is active by default and shows users table', async ({ page }) => {
    await page.goto('/');

    // Users tab should have blue background (active)
    const usersTab = page.getByRole('button', { name: 'Users' });
    await expect(usersTab).toHaveClass(/bg-blue-600/);

    // Should show pre-seeded users
    await expect(page.getByRole('cell', { name: 'Alice', exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Bob', exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Charlie', exact: true })).toBeVisible();
  });

  test('products tab switches correctly and shows products table', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Products' }).click();

    // Should show pre-seeded products
    await expect(page.getByRole('cell', { name: 'Laptop' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Mouse' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Keyboard' })).toBeVisible();
  });

  test('tab styling toggles correctly', async ({ page }) => {
    await page.goto('/');

    const usersTab = page.getByRole('button', { name: 'Users' });
    const productsTab = page.getByRole('button', { name: 'Products' });

    // Initially Users tab is active
    await expect(usersTab).toHaveClass(/bg-blue-600/);
    await expect(productsTab).not.toHaveClass(/bg-blue-600/);

    // Click Products tab
    await productsTab.click();
    await expect(productsTab).toHaveClass(/bg-blue-600/);
    await expect(usersTab).not.toHaveClass(/bg-blue-600/);
  });
});
