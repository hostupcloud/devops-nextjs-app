import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const usersDataPath = path.join(process.cwd(), 'data', 'users.json');
const originalUsers = [
  { id: 1, name: 'Alice', email: 'alice@example.com', role: 'admin' },
  { id: 2, name: 'Bob', email: 'bob@example.com', role: 'developer' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com', role: 'viewer' },
];

test.describe('Users CRUD', () => {
  test.beforeEach(() => {
    fs.writeFileSync(usersDataPath, JSON.stringify(originalUsers, null, 2));
  });

  test.afterAll(() => {
    fs.writeFileSync(usersDataPath, JSON.stringify(originalUsers, null, 2));
  });

  test('add a new user via the form', async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Name').fill('Dave');
    await page.getByPlaceholder('Email').fill('dave@example.com');
    await page.locator('select').selectOption('developer');
    await page.getByRole('button', { name: 'Add User' }).click();

    // Verify new user appears in table
    await expect(page.getByRole('cell', { name: 'Dave', exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'dave@example.com' })).toBeVisible();
  });

  test('delete a user and verify removal', async ({ page }) => {
    await page.goto('/');

    // Wait for users to load
    await expect(page.getByRole('cell', { name: 'Alice', exact: true })).toBeVisible();

    // Find Alice's row and click Delete
    const aliceRow = page.locator('tr', { hasText: 'Alice' });
    await aliceRow.getByRole('button', { name: 'Delete' }).click();

    // Verify Alice is removed
    await expect(page.getByRole('cell', { name: 'Alice', exact: true })).not.toBeVisible();
  });
});
