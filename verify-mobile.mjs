import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })

const errors = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('pageerror', (err) => errors.push(String(err)))

await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)

const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
const viewportWidth = await page.evaluate(() => window.innerWidth)
console.log(`body scrollWidth=${bodyWidth} viewportWidth=${viewportWidth} horizontalOverflow=${bodyWidth > viewportWidth}`)

const menuButton = page.getByRole('button', { name: 'Toggle menu' })
await menuButton.click()
await page.waitForTimeout(500)
const mobileLink = page.locator('a').filter({ hasText: 'Contact' }).last()
await mobileLink.click()
await page.waitForTimeout(900)
console.log('Mobile menu nav click landed on hash:', await page.evaluate(() => window.location.hash))

await page.waitForTimeout(300)
console.log('Console/page errors (mobile):', errors.length ? errors : 'none')

await browser.close()
