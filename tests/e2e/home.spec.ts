import { expect, test } from '@playwright/test';

test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toBeVisible();
});

test('home page shows welcome heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Bienvenido');
});

test('turnos page is accessible', async ({ page }) => {
  await page.goto('/turnos');
  await expect(page.locator('h1')).toContainText('Turnos');
});

test('perros page is accessible', async ({ page }) => {
  await page.goto('/perros');
  await expect(page.locator('h1')).toContainText('Perros');
});
