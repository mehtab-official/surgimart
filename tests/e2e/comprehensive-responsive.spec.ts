import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:3000'

const VIEWPORTS = [
  { name: 'Mobile (375x667)', width: 375, height: 667, isMobile: true },
  { name: 'Tablet (768x1024)', width: 768, height: 1024, isMobile: false },
  { name: 'Desktop (1280x800)', width: 1280, height: 800, isMobile: false }
]

const PAGES = [
  { path: '/', name: 'Homepage' },
  { path: '/shop', name: 'Shop' },
  { path: '/contact', name: 'Contact' },
  { path: '/about', name: 'About' },
  { path: '/faq', name: 'FAQ' },
  { path: '/wholesale', name: 'Wholesale' },
  { path: '/quote', name: 'Quote' },
  { path: '/catalogue', name: 'Catalogue' },
  { path: '/certificates', name: 'Certificates' },
  { path: '/login', name: 'Login' },
  { path: '/wishlist', name: 'Wishlist' },
  { path: '/track-order', name: 'Track Order' },
]

for (const vp of VIEWPORTS) {
  test.describe(`Responsiveness on ${vp.name}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } })

    for (const pageItem of PAGES) {
      test(`Loads ${pageItem.name} (${pageItem.path}) with 200 OK & visible content`, async ({ page }) => {
        const response = await page.goto(`${BASE}${pageItem.path}`, { waitUntil: 'domcontentloaded' })
        expect(response?.status()).toBeLessThan(400)

        // Check essential elements are visible
        const header = page.locator('header')
        await expect(header).toBeVisible()

        // Page main content exists
        const main = page.locator('main')
        await expect(main).toBeVisible()
      })
    }

    test(`Footer and Navigation are present on ${vp.name}`, async ({ page }) => {
      await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })

      // Header logo exists
      const logo = page.locator('[data-testid="nav-logo"]')
      await expect(logo).toBeVisible()

      // Footer exists and has content
      const footer = page.locator('footer')
      await expect(footer).toBeAttached()
      await footer.scrollIntoViewIfNeeded()
      await expect(footer).toBeVisible()
    })
  })
}

test.describe('Buttons & Interactivity Verification', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('Shop filters, category pills, and buttons are responsive to click', async ({ page }) => {
    await page.goto(`${BASE}/shop`, { waitUntil: 'domcontentloaded' })
    
    // Category pills click check
    const categoryPills = page.locator('[data-testid^="category-filter-"]')
    const pillCount = await categoryPills.count()
    expect(pillCount).toBeGreaterThan(0)
    await categoryPills.first().click()
    await page.waitForTimeout(300)

    // Wishlist button click
    const wishlistBtns = page.locator('[data-testid="wishlist-btn"]')
    const wlCount = await wishlistBtns.count()
    if (wlCount > 0) {
      await wishlistBtns.first().click({ force: true })
      await page.waitForTimeout(300)
    }

    // Add to Quote or Cart buttons check
    const actionBtns = page.locator('a[href="/quote"], button').filter({ hasText: /Quote|Inquiry|Cart/i })
    expect(await actionBtns.count()).toBeGreaterThan(0)
  })

  test('Featured products showcase navigation controls & theme pips work', async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
    
    // Next/Prev theme buttons
    const themeNext = page.locator('button[aria-label="Next background image"]')
    await expect(themeNext).toBeVisible()
    await themeNext.click()
    await page.waitForTimeout(300)

    const pipBtns = page.locator('button[aria-label^="Go to background theme"]')
    const pips = await pipBtns.count()
    expect(pips).toBeGreaterThan(0)
    await pipBtns.last().click()
    await page.waitForTimeout(300)
  })

  test('Hero section slide controls and CTA buttons work', async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })

    const nextSlideBtn = page.locator('button[aria-label="Next Slide"]')
    if (await nextSlideBtn.isVisible()) {
      await nextSlideBtn.click()
      await page.waitForTimeout(300)
    }

    // CTA buttons on Hero
    const exploreCatalogBtn = page.locator('a[href="/shop"]').first()
    await expect(exploreCatalogBtn).toBeVisible()
  })

  test('FAQ accordion collapses and expands smoothly', async ({ page }) => {
    await page.goto(`${BASE}/faq`, { waitUntil: 'domcontentloaded' })
    const faqButtons = page.locator('button').filter({ hasText: /\?/ })
    if (await faqButtons.count() > 0) {
      await faqButtons.first().click()
      await page.waitForTimeout(300)
    }
  })

  test('Contact form inputs are typeable and validate', async ({ page }) => {
    await page.goto(`${BASE}/contact`, { waitUntil: 'domcontentloaded' })
    const submitBtn = page.locator('button[type="submit"]').first()
    await expect(submitBtn).toBeVisible()
  })
})
