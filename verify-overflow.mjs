import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)

await page.mouse.wheel(500, 0)
await page.waitForTimeout(300)
const scrollX = await page.evaluate(() => window.scrollX)
console.log('scrollX after horizontal wheel attempt:', scrollX)

const htmlOverflowX = await page.evaluate(
  () => getComputedStyle(document.documentElement).overflowX,
)
const bodyOverflowX = await page.evaluate(
  () => getComputedStyle(document.body).overflowX,
)
console.log('html overflow-x:', htmlOverflowX, '| body overflow-x:', bodyOverflowX)

// find widest offending element
const widest = await page.evaluate(() => {
  const vw = window.innerWidth
  let worst = null
  document.querySelectorAll('*').forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.right > vw + 2 || rect.left < -2) {
      if (!worst || rect.right - rect.left > worst.width) {
        worst = {
          tag: el.tagName,
          cls: el.className?.toString().slice(0, 80),
          left: rect.left,
          right: rect.right,
          width: rect.right - rect.left,
        }
      }
    }
  })
  return worst
})
console.log('Widest overflowing element:', widest)

await browser.close()
