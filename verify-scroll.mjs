import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })

const errors = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('pageerror', (err) => errors.push(String(err)))

await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)

const navLinks = ['About', 'Stack', 'Systems', 'Certifications', 'Ask AI', 'Contact']
for (const label of navLinks) {
  const link = page.locator('header nav a, header a').filter({ hasText: label }).first()
  await link.click()
  await page.waitForTimeout(900)
  const activeHref = await page
    .locator('header a[aria-current="true"]')
    .getAttribute('href')
  console.log(`Clicked "${label}" -> active section: ${activeHref}`)
}

await page.waitForTimeout(500)
console.log('Console/page errors:', errors.length ? errors : 'none')

await browser.close()
