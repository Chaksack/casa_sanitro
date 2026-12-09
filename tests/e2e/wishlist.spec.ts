import { expect, test } from '@playwright/test'

test('saves a product to the wishlist from its card and removes it again', async ({ page }) => {
  await page.goto('/categories/casa-sanitro/plumbing/taps-mixers')
  await page.getByRole('button', { name: 'Save Single-Lever Basin Mixer to wishlist' }).click()
  await expect(page.getByRole('button', { name: 'Remove Single-Lever Basin Mixer from wishlist' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('link', { name: 'Wishlist, 1 saved' })).toBeVisible()

  await page.getByRole('link', { name: 'Wishlist, 1 saved' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Wishlist' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Single-Lever Basin Mixer' })).toBeVisible()

  // Saved across reloads (localStorage)
  await page.reload()
  await expect(page.getByRole('link', { name: 'Single-Lever Basin Mixer' })).toBeVisible()

  await page.getByRole('button', { name: 'Remove Single-Lever Basin Mixer from wishlist' }).click()
  await expect(page.getByText('Save products for later')).toBeVisible()
})

test('adds a product with options to the cart from its card', async ({ page }) => {
  await page.goto('/categories/casa-sanitro/plumbing/taps-mixers')
  await page.getByRole('button', { name: /^Add to cart\s+Single-Lever Basin Mixer$/ }).click()

  const dialog = page.getByRole('dialog', { name: /Choose options/ })
  await expect(dialog).toBeVisible()
  await dialog.getByRole('radio', { name: 'Matte black' }).click()
  await dialog.getByRole('button', { name: 'Add to cart', exact: true }).click()

  const drawer = page.getByRole('dialog', { name: /Cart/ })
  await expect(drawer).toBeVisible()
  await expect(drawer.getByText('Matte black')).toBeVisible()
})
