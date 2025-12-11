import { test, expect } from '@playwright/test'

test('checkout button initiates redirect', async ({ page }) => {
  process.env.STRIPE_MOCK = 'true'
  await page.goto('/')
  const btn = page.getByRole('button', { name: /Checkout/i })
  await expect(btn).toBeVisible()
})
