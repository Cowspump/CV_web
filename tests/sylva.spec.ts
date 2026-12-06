import { expect, test } from '@playwright/test'

test.use({
  deviceScaleFactor: 1,
  launchOptions: { args: ['--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
})

test('Living Green renders locally and routes its localized native controls', async ({ page }) => {
  test.setTimeout(60_000)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const hasWebGL = await page.evaluate(() => Boolean(document.createElement('canvas').getContext('webgl2')))
  test.skip(!hasWebGL, 'Chromium needs a WebGL2 context for the original scene')

  // Exercise the original page's built-in density control on software WebGL.
  await page.route('**/landing-pages/inner-green-3d.html', route => route.fulfill({
    status: 307,
    headers: { location: '/landing-pages/inner-green-3d.html?blades=4500' },
  }))
  await page.goto('/?lang=en')
  const iframe = page.locator('.shader-frame iframe')
  await expect(iframe).toHaveAttribute('src', '/landing-pages/inner-green-3d.html')
  const scene = iframe.contentFrame()
  const bounds = await iframe.boundingBox()
  const viewport = page.viewportSize()!
  expect(bounds?.x).toBe(0)
  expect(bounds?.width).toBe(viewport.width)
  expect((bounds?.y ?? 0) + (bounds?.height ?? 0)).toBeCloseTo(viewport.height, 0)
  await expect(scene.getByRole('heading', { level: 1 })).toContainText('Moldabayev', { timeout: 20_000 })
  await expect(scene.locator('canvas#scene')).toBeVisible()
  await expect(scene.locator('.card--about img')).toHaveAttribute('src', '/illustrations/studyhub.svg')
  await expect(scene.locator('.card--stove img')).toHaveAttribute('src', '/illustrations/teleremont.svg')
  const image = await page.request.get('/landing-pages/inner-green-assets/card-ethos.jpg')
  expect(image.headers()['content-type']).toContain('image/jpeg')
  expect((await image.body()).byteLength).toBe(316720)
  await expect.poll(() => scene.locator('body').evaluate(body =>
    Reflect.get(body.ownerDocument.defaultView!, '__ready') === true,
  ), { timeout: 20_000 }).toBe(true)

  await page.getByRole('combobox').selectOption('kk')
  await expect(scene.locator('html')).toHaveAttribute('lang', 'kk')
  await expect(scene.getByRole('heading', { level: 1 })).toContainText('Молдабаев')

  const dockLink = scene.getByRole('link', { name: 'Жобалар' })
  await expect(dockLink).toBeVisible()
  await expect(dockLink).toHaveCSS('clip-path', 'none')

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  const stickyHeader = page.getByRole('banner')
  await expect(stickyHeader.getByRole('link', { name: 'Жобалар' })).toBeInViewport()
  await page.evaluate(() => window.scrollTo(0, 0))
  await dockLink.focus()
  await expect(dockLink).toBeFocused()
  await dockLink.click({ timeout: 15_000 })
  await expect(page).toHaveURL(/\/projects$/)
  await expect(page.getByRole('heading', { name: 'StudyHub AI' })).toBeVisible({ timeout: 20_000 })
})
