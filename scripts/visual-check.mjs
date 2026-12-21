import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { PNG } from 'pngjs'
import { baseUrl, findBrowser } from './browser.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const url = baseUrl()
const outputDir = path.join(root, 'test-results', 'visual')
const actualDir = path.join(outputDir, 'actual')
const diffDir = path.join(outputDir, 'diff')
const baselineDir = path.join(root, 'tests', 'visual', 'baseline')

const screens = [
  ['01-main', '/', 'О сайте Medical School'],
  ['02-archive', '/tasks/archive', 'Архив задач'],
  ['03-system', '/tasks/system', 'Состояние системы'],
  ['04-forum', '/forum', 'Форум'],
  ['05-topic-form', '/forum/topic', 'Тема, большое длинное название темы'],
  ['06-topic-answer', '/forum/topic-editor', 'Тема, большое длинное название темы'],
  ['07-topic-poll', '/tasks/task', 'Задача'],
]

// Допуски учитывают только разницу растеризации шрифтов DirectWrite и FigCraft.
// Геометрия, цвета, переносы строк и изображения сверяются попиксельно.
const thresholds = {
  maxMeanAbsoluteRgb: 5,
  maxStrongDifferenceRatio: 0.08,
}

fs.mkdirSync(actualDir, { recursive: true })
fs.mkdirSync(diffDir, { recursive: true })

const browser = await chromium.launch({
  executablePath: findBrowser(),
  headless: true,
  args: ['--force-device-scale-factor=1', '--hide-scrollbars'],
})
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
const page = await context.newPage()
const problems = []
page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`))
page.on('console', (message) => {
  if (message.type() === 'error') problems.push(`console.error: ${message.text()}`)
})
page.on('requestfailed', (request) => {
  if (request.failure()?.errorText !== 'net::ERR_ABORTED') {
    problems.push(`requestfailed: ${request.url()} ${request.failure()?.errorText}`)
  }
})

const rows = []
let failed = false

for (const [name, route, heading] of screens) {
  await page.goto(url + route, { waitUntil: 'networkidle', timeout: 60000 })
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  await page.waitForTimeout(300)

  const state = await page.evaluate(() => {
    const artboard = document.querySelector('.artboard')
    const h1 = document.querySelector('.artboard h1')
    return {
      width: artboard?.getBoundingClientRect().width,
      height: artboard?.getBoundingClientRect().height,
      heading: h1?.textContent?.trim(),
      scrollWidth: document.documentElement.scrollWidth,
    }
  })

  if (state.width !== 1920 || state.height !== 1080 || state.scrollWidth !== 1920) {
    problems.push(`${name}: холст не 1920×1080 (${state.width}×${state.height}, scrollWidth ${state.scrollWidth})`)
  }
  if (state.heading !== heading) {
    problems.push(`${name}: ожидался заголовок «${heading}», получен «${state.heading}»`)
  }

  const actualBuffer = await page.screenshot({ type: 'png' })
  fs.writeFileSync(path.join(actualDir, `${name}.png`), actualBuffer)

  const baselinePath = path.join(baselineDir, `${name}.png`)
  if (!fs.existsSync(baselinePath)) {
    problems.push(`${name}: нет эталона ${path.relative(root, baselinePath)}`)
    continue
  }

  const reference = PNG.sync.read(fs.readFileSync(baselinePath))
  const actual = PNG.sync.read(actualBuffer)
  if (reference.width !== actual.width || reference.height !== actual.height) {
    problems.push(`${name}: размер фактического снимка ${actual.width}×${actual.height} не совпадает с эталоном ${reference.width}×${reference.height}`)
    continue
  }

  const pixels = reference.width * reference.height
  const diff = new PNG({ width: actual.width, height: actual.height })
  let sum = 0
  let strong = 0
  let close = 0

  for (let index = 0; index < pixels; index += 1) {
    const offset = index * 4
    const dr = Math.abs(reference.data[offset] - actual.data[offset])
    const dg = Math.abs(reference.data[offset + 1] - actual.data[offset + 1])
    const db = Math.abs(reference.data[offset + 2] - actual.data[offset + 2])
    const max = Math.max(dr, dg, db)
    sum += dr + dg + db
    if (max > 20) strong += 1
    if (max <= 8) close += 1
    diff.data[offset] = Math.min(255, dr * 5)
    diff.data[offset + 1] = Math.min(255, dg * 5)
    diff.data[offset + 2] = Math.min(255, db * 5)
    diff.data[offset + 3] = 255
  }

  const meanAbsoluteRgb = sum / (pixels * 3)
  const closeRatio = close / pixels
  const strongRatio = strong / pixels
  fs.writeFileSync(path.join(diffDir, `${name}.png`), PNG.sync.write(diff))

  const passed = meanAbsoluteRgb <= thresholds.maxMeanAbsoluteRgb && strongRatio <= thresholds.maxStrongDifferenceRatio
  if (!passed) failed = true
  rows.push({ name, meanAbsoluteRgb, closeRatio, strongRatio, passed })
}

await browser.close()

console.log('\nСравнение с эталонами FigCraft (1920×1080)\n')
console.log('Экран              Средняя ΔRGB   Пиксели ≤8/255   Пиксели >20/255   Статус')
for (const row of rows) {
  console.log(
    `${row.name.padEnd(19)} ${row.meanAbsoluteRgb.toFixed(3).padStart(11)}   ${(row.closeRatio * 100).toFixed(2).padStart(12)}%   ${(row.strongRatio * 100).toFixed(2).padStart(13)}%   ${row.passed ? 'OK' : 'FAIL'}`,
  )
}

console.log(`\nФактические снимки: ${path.relative(root, actualDir)}`)
console.log(`Карты различий:     ${path.relative(root, diffDir)}`)

if (problems.length) {
  console.error('\nПроблемы:\n' + problems.join('\n'))
  failed = true
}
if (failed) process.exitCode = 1
