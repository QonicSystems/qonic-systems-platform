import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('highlights, keyboards and practice links work together', async ({ page }, info) => {
  await page.goto('/')
  const hero = page.getByRole('region', { name: 'Qonic Systems highlights' })
  await expect(hero.getByRole('heading')).toContainText('architect')
  await hero.getByRole('button', { name: 'Next highlight' }).click()
  await expect(hero.getByRole('heading')).toContainText('published')
  await hero.getByRole('button', { name: 'Product ventures' }).click()
  await expect(hero.getByRole('link', { name: 'Discover ShutterPact' })).toHaveAttribute(
    'href',
    '/ventures',
  )
  await hero.getByRole('button', { name: 'Next highlight' }).click()
  await expect(hero.getByRole('heading')).toContainText('architect')
  const nav = page.getByRole('navigation', { name: 'Main' })
  const mobile = info.project.name === 'phone'
  if (mobile) {
    const menu = page.getByRole('button', { name: 'Menu' })
    await expect(nav).toBeHidden()
    await menu.click()
  }
  const trigger = nav.getByRole('button', { name: 'Practices' })
  await trigger.click()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await nav.getByRole('link', { name: 'Adobe Experience Cloud' }).click()
  await expect(page).toHaveURL(/services\/adobe-experience-cloud$/)
  await expect(page.getByRole('heading', { name: 'AEM Forms' })).toBeVisible()
  const links = page.getByRole('link', { name: 'Discuss your Adobe project' })
  await expect(links).toHaveCount(2)
  await expect(links.last()).toHaveAttribute('href', '/consultation?practice=adobe-experience-cloud')
  await links.first().click()
  await expect(page.getByLabel('Adobe Experience Cloud', { exact: true })).toBeChecked()
})

test('filter selection survives history and preselects the enquiry', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Explore practices' }).click()
  const grid = page.locator('.practice-grid a')
  await expect(grid).toHaveCount(4)
  await page.getByRole('button', { name: 'Salesforce', exact: true }).click()
  await expect(grid).toHaveCount(1)
  await expect(page).toHaveURL(/practice=salesforce/)
  await expect(page.getByLabel('Salesforce', { exact: true })).toBeChecked()
  await grid.first().click()
  await expect(page).toHaveURL(/services\/salesforce$/)
  await page.goBack()
  await expect(grid).toHaveCount(1)
  await page.getByRole('button', { name: 'All practices', exact: true }).click()
  await expect(grid).toHaveCount(4)
})
test('form handles invalid fields, retry, and preview delivery', async ({ page }) => {
  await page.goto('/consultation?model=advisory')
  const form = page.getByRole('form')
  const send = form.getByRole('button', { name: 'Request my free consultation' })
  await expect(form.locator('[name=model]')).toHaveValue('Advisory & audits')
  await send.click()
  await expect(form.getByText('Select at least one platform', { exact: false })).toBeVisible()
  await form.getByText('Not sure yet', { exact: true }).click()
  await form.getByText('ServiceNow').click()
  await expect(form.getByLabel('Not sure yet')).not.toBeChecked()
  await form.locator('[name=timeline]').selectOption('Within 30 days')
  await form.locator('[name=email]').fill('invalid')
  await send.click()
  await expect(form.locator('[name=email]')).toBeFocused()
  await form.locator('[name=email]').fill('buyer@example.org')
  await page.route(
    '**/api/consultation',
    (route) => route.fulfill({ status: 502, json: { ok: false } }),
    { times: 1 },
  )
  await send.click()
  await expect(form.getByRole('alert')).toContainText('retry')
  await expect(form.locator('[name=email]')).toHaveValue('buyer@example.org')
  await send.click()
  await expect(page.getByText('Local preview complete')).toBeVisible()
  await page.getByRole('button', { name: 'Start another request' }).click()
  await expect(form.locator('[name=email]')).toHaveValue('')
})

test('public routes reflow at narrow widths, and return unique metadata', async ({ page }, info) => {
  const titles = new Set<string>()
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const sitemap = await page.request.get('/sitemap.xml')
  const paths = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  )
  expect(paths).toHaveLength(13)
  for (const path of paths) {
    const response = await page.goto(path)
    expect(response?.status(), path).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      'https://qonicsystems.com' + (path === '/' ? '' : path),
    )
    titles.add(await page.title())
    await page.evaluate(() => document.fonts.ready)
    for (const width of info.project.name === 'phone' ? [320, 390, 768] : [820, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 })
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
        ),
        path + ' at ' + width,
      ).toBe(true)
    }
  }
  expect(titles.size).toBe(13)
  expect(errors).toEqual([])
})
test('accessibility scan of buyer paths', async ({ page }) => {
  for (const path of ['/', '/services/adobe-experience-cloud', '/consultation']) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect
      .soft(
        result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        path,
      )
      .toEqual([])
  }
})
test('invalid, cross-origin and oversized submissions are rejected', async ({ request }) => {
  const url = '/api/consultation'
  expect((await request.post(url, { data: {} })).status()).toBe(422)
  expect(
    (await request.post(url, { headers: { origin: 'https://unrelated.example' }, data: {} })).status(),
  ).toBe(403)
  expect((await request.post(url, { data: { email: 'x'.repeat(4200) } })).status()).toBe(413)
  for (const path of ['/login', '/dashboard', '/careers', '/api/contact', '/services/unknown']) {
    expect((await request.get(path)).status()).toBe(404)
  }
})

test('Inside the product returns to the studio even when the URL already has its fragment', async ({
  page,
}) => {
  await page.goto('/ventures')
  const link = page.getByRole('link', { name: 'Inside the product' })
  const studio = page.locator('#studio')

  await link.click()
  await expect(page).toHaveURL(/\/ventures#studio$/)
  await expect(studio).toBeInViewport({ ratio: 1 })

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect(studio).not.toBeInViewport({ ratio: 1 })
  await link.click()
  await expect(studio).toBeInViewport({ ratio: 1 })
  await expect(studio).toBeFocused()

  await page.goto('/ventures#studio')
  await page.reload()
  await expect(studio).toBeInViewport({ ratio: 1 })
  await link.focus()
  await link.press('Enter')
  await expect(studio).toBeFocused()
  await expect(studio).toBeInViewport({ ratio: 1 })
})

test('studio preview hostname stays isolated from parent routes', async ({ request }) => {
  const headers = { host: 'shutterpact.qonicsystems.com' }
  for (const path of ['/', '/consultation', '/services']) {
    const response = await request.get(path, { headers })
    expect(response.status()).toBe(503)
    expect(response.headers()['retry-after']).toBe('3600')
    expect(await response.text()).toContain('Back to Qonic Systems')
  }
  const icon = await request.get('/favicon.svg', { headers })
  expect(icon.status()).toBe(200)
  expect(await icon.text()).toContain('<svg')
})
test('engagement terms lead to the selected consultation model', async ({ page }) => {
  await page.goto('/engagements')
  const panel = page.locator('#fixed-price')
  await panel.locator('summary').click()
  await panel.getByRole('link', { name: 'Discuss this model' }).click()
  await expect(page.getByLabel('Engagement type')).toHaveValue('Fixed-price project')
  await expect(page.getByLabel('Work email')).toHaveValue('')
})
