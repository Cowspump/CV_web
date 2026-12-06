import { expect, test } from '@playwright/test'

test('the loading screen appears before the app script and leaves after mount', async ({ page }) => {
  let release: () => void = () => undefined
  const pending = new Promise<void>(resolve => { release = resolve })
  await page.route(/\/assets\/index-[^/]+\.js$/, async route => {
    await pending
    await route.continue()
  })
  try {
    await page.goto('/projects?lang=ru', { waitUntil: 'commit' })
    const screen = page.getByRole('status')
    await expect(screen).toBeVisible()
    await expect(screen.getByText('Загрузка…')).toBeVisible()
    await expect(screen.locator('.boot-ring')).toBeVisible()
  } finally {
    release()
  }
  await expect(page.getByRole('heading', { level: 1, name: 'Проекты' })).toBeVisible()
  await expect(page.locator('#boot-screen')).toHaveCount(0)
})
