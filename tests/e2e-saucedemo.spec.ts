import { test, expect } from '@playwright/test';

const PASSWORD = 'secret_sauce';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('1. login válido llega al inventario', async ({ page }) => {
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', PASSWORD);
  await page.click('[data-test="login-button"]');
  await expect(page.locator('.inventory_list')).toBeVisible();
  await expect(page).toHaveURL(/inventory/);
});

test('2. usuario bloqueado muestra el error correcto', async ({ page }) => {
  await page.fill('[data-test="username"]', 'locked_out_user');
  await page.fill('[data-test="password"]', PASSWORD);
  await page.click('[data-test="login-button"]');
  await expect(page.locator('[data-test="error"]')).toContainText(
    'Sorry, this user has been locked out'
  );
});

test('3. ordenar por precio menor a mayor deja la lista ordenada', async ({ page }) => {
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', PASSWORD);
  await page.click('[data-test="login-button"]');
  await page.selectOption('[data-test="product-sort-container"]', 'lohi');
  const prices = await page.locator('.inventory_item_price').allTextContents();
  const numbers = prices.map((p) => parseFloat(p.replace('$', '')));
  const sorted = [...numbers].sort((a, b) => a - b);
  expect(numbers).toEqual(sorted);
});

test('4. agregar al carrito suma 1 en el ícono', async ({ page }) => {
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', PASSWORD);
  await page.click('[data-test="login-button"]');
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('5. checkout completo llega a la confirmación', async ({ page }) => {
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', PASSWORD);
  await page.click('[data-test="login-button"]');
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('.shopping_cart_link');
  await page.click('[data-test="checkout"]');
  await page.fill('[data-test="firstName"]', 'Natanael');
  await page.fill('[data-test="lastName"]', 'Orozco');
  await page.fill('[data-test="postalCode"]', '06600');
  await page.click('[data-test="continue"]');
  await page.click('[data-test="finish"]');
  await expect(page.locator('.complete-header')).toContainText(
    'Thank you for your order!'
  );
});
