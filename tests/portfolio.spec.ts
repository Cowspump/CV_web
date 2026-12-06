import { expect, test } from '@playwright/test'

const routes = [
  ['/', 'Alikhan', 'Әлихан'],
  ['/about', 'About', 'Мен туралы'],
  ['/projects', 'Projects', 'Жобалар'],
  ['/typing', 'Typing test', 'Теру сынағы'],
  ['/contact', 'Contact', 'Байланыс'],
  ['/privacy', 'Privacy', 'Құпиялық'],
  ['/unknown', 'Page not found', 'Бет табылмады'],
] as const

test('every route offers language switching and updates document metadata', async ({ page }) => {
  for (const [route, english, kazakh] of routes) {
    await page.goto(`${route}?lang=en&view=public#main`)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(english)
    const previousDescription = await page.locator('meta[name=description]').getAttribute('content')
    await page.getByRole('combobox').selectOption('kk')
    await expect(page).toHaveURL(url => url.pathname === route && url.searchParams.get('lang') === 'kk' &&
      url.searchParams.get('view') === 'public' && url.hash === '#main')
    await expect(page.locator('html')).toHaveAttribute('lang', 'kk')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(kazakh)
    await expect(page).toHaveTitle(/Әлихан/)
    await expect(page.locator('meta[name=description]')).not.toHaveAttribute('content', previousDescription!)
    await page.getByRole('combobox').selectOption('ru')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  }
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
})

test('navigation stays usable at the configured viewport', async ({ page }) => {
  await page.goto('/?lang=en')
  await expect(page.getByRole('heading', { name: 'LeetCode activity' })).toBeVisible()
  await page.getByRole('main').getByRole('link', { name: 'Projects' }).click()
  await expect(page.getByRole('heading', { name: 'TeleRemont' })).toBeVisible()
  await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Contact' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'moldababayevalikhan.se@gmail.com' }))
    .toHaveAttribute('href', 'mailto:moldababayevalikhan.se@gmail.com')
  await expect(page.getByRole('link', { name: 'www.linkedin.com' }))
    .toHaveAttribute('href', 'https://www.linkedin.com/in/moldabayevalikhan/')
  await page.getByRole('link', { name: 'Privacy' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Privacy' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
})

test('typing scores mistakes, shows a result, and persists the best', async ({ page }) => {
  await page.clock.install()
  await page.goto('/typing?lang=en')
  await expect(page.getByRole('img', { name: 'Keyboard' }).locator('kbd').first()).toBeVisible()
  await page.getByRole('button', { name: '15 s' }).click()
  const firstWord = (await page.locator('.typing-text .sr-only').innerText()).split(' ')[0]
  const input = page.getByRole('textbox', { name: 'Type here' })
  await input.pressSequentially(firstWord + '!')
  await expect(page.locator('.metric-row')).toContainText('Errors1')
  await page.clock.fastForward(15_100)
  await expect(page.getByRole('heading', { name: 'Result' })).toBeVisible()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('portfolio-best:en:15'))).not.toBeNull()
  await page.reload()
  await page.getByRole('button', { name: '15 s' }).click()
  await expect(page.locator('.metric-row')).not.toContainText('Personal best—')
})

test('the marquee can be paused and dragged', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Drag is verified with a desktop pointer')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  // The Sylva suite checks the 3D renderer separately from the marquee.
  await page.route('**/landing-pages/inner-green-3d.html', route => route.fulfill({
    contentType: 'text/html', body: '<p>WebGL unavailable</p>',
  }))
  await page.goto('/?lang=en')
  await page.getByRole('button', { name: 'Pause motion' }).click()
  const stream = page.locator('.svg-marquee')
  await expect(stream.locator('.tech-chip svg')).toHaveCount(14)
  await expect(stream.locator('.marquee-track path')).toHaveCount(1)
  const item = stream.locator('li').first()
  await stream.scrollIntoViewIfNeeded()
  const offset = () => item.evaluate(element => getComputedStyle(element).offsetDistance)
  const previous = await offset()
  await expect(page.getByRole('button', { name: 'Resume motion' })).toBeVisible()
  expect(await offset()).toBe(previous)
  const box = await stream.boundingBox()
  expect(box).toBeTruthy()
  const { x, y } = box!
  await page.mouse.move(x + 120, y + 55)
  await page.mouse.down()
  await page.mouse.move(x + 230, y + 55)
  await page.mouse.up()
  await expect.poll(offset).not.toBe(previous)
})

test('the 3D keyboard loads only in the desktop typing lab', async ({ browser, isMobile }) => {
  test.skip(isMobile, 'WebGL is verified on desktop')
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, reducedMotion: 'no-preference' })
  try {
    const webgl = await page.evaluate(() => Boolean(document.createElement('canvas').getContext('webgl2')))
    test.skip(!webgl, 'Browser has no WebGL2 context')
    const requested: string[] = []
    page.on('request', request => requested.push(request.url()))
    await page.goto('http://127.0.0.1:4173/about?lang=en')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('About')
    expect(requested.some(url => url.includes('/Keyboard3D-'))).toBe(false)
    await page.getByRole('navigation').getByRole('link', { name: 'Typing test' }).click()
    const canvas = page.getByRole('img', { name: 'Keyboard' }).locator('canvas')
    await expect(canvas).toBeVisible()
    expect(requested.some(url => url.includes('/Keyboard3D-'))).toBe(true)
    await page.getByRole('textbox', { name: 'Type here' }).press('c')
    await expect(page.getByRole('textbox', { name: 'Type here' })).toHaveValue('c')
  } finally {
    await page.close()
  }
})
