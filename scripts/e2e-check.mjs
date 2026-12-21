import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { baseUrl, findBrowser } from './browser.mjs'

const url = baseUrl()
const browser = await chromium.launch({
  executablePath: findBrowser(),
  headless: true,
  args: ['--force-device-scale-factor=1', '--hide-scrollbars'],
})
const problems = []

function watch(page, label) {
  page.on('pageerror', (error) => problems.push(`${label}: pageerror ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`${label}: console.error ${message.text()}`)
  })
  page.on('requestfailed', (request) => {
    // Переход по ссылке может отменить предзагрузку соседнего chunk — это не ошибка.
    if (request.failure()?.errorText === 'net::ERR_ABORTED') return
    problems.push(`${label}: requestfailed ${request.url()} ${request.failure()?.errorText}`)
  })
}

async function open(page, path) {
  await page.goto(url + path, { waitUntil: 'networkidle', timeout: 60000 })
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  await page.waitForTimeout(120)
}

const passed = []
function ok(name) {
  passed.push(name)
  console.log(`  ✓ ${name}`)
}

// ───────────────────────────── Desktop 1920×1080 ─────────────────────────────
console.log('Desktop 1920×1080')
const desktopContext = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
const page = await desktopContext.newPage()
watch(page, 'desktop')

await open(page, '/')
assert.equal(await page.locator('.artboard h1').textContent(), 'О сайте Medical School')
assert.equal(await page.locator('.about__illustration').evaluate((element) => element.complete && element.naturalWidth > 0), true)
assert.equal(await page.locator('.nav-placeholder').count(), 0)
await page.locator('.profile__edit').click()
assert.equal(await page.locator('.profile__name-input').inputValue(), 'Фамилия Имя Отчество')
await page.locator('.profile__name-input').fill('Иванов Иван Иванович')
await page.locator('.profile__name-input').press('Enter')
const savedProfileName = (await page.locator('.profile__name').innerText()).replace(/\s+/g, ' ').trim()
assert.equal(savedProfileName, 'Иванов Иван Иванович')
assert.equal(await page.locator('.profile__name-input').count(), 0)
await page.locator('.sidebar a.card-link', { hasText: 'Архив задач' }).click()
await page.waitForURL('**/tasks/archive')
await page.waitForLoadState('networkidle')
assert.equal((await page.locator('.profile__name').innerText()).replace(/\s+/g, ' ').trim(), 'Иванов Иван Иванович')
ok('Главная: заголовок, иллюстрация и редактирование профиля; имя сохраняется при переходах')

assert.equal(await page.locator('.archive__row').count(), 21)
const archiveSearch = page.locator('.archive .table-search__input')
await archiveSearch.fill('1476')
assert.equal(await page.locator('.archive__row').count(), 1)
assert.match(await page.locator('.archive__row').innerText(), /1476/)
await archiveSearch.fill('')
await page.locator('.archive .table-sort__filter').click()
assert.equal(await page.locator('.archive__row').count(), 9)
await page.locator('.archive .table-sort__filter').click()
assert.equal(await page.locator('.archive__row').count(), 21)
await page.locator('.archive .table-sort__label').click()
assert.equal((await page.locator('.archive__row').first().locator('.archive__cell').nth(1).innerText()).trim(), '39')
await page.locator('.archive .table-sort__label').click()
assert.equal((await page.locator('.archive__row').first().locator('.archive__cell').nth(1).innerText()).trim(), '1')
await page.locator('.archive__task-link').first().click()
await page.waitForURL('**/tasks/task')
ok('Архив задач: 21 строка, поиск, фильтр, сортировка и переход к задаче')

await open(page, '/tasks/system')
assert.equal(await page.locator('.system__row').count(), 20)
await page.locator('.system .table-sort__filter').click()
assert.equal(await page.locator('.system__row').count(), 13)
await page.locator('.system .table-sort__filter').click()
await page.locator('.system .table-search__input').fill('1213')
assert.equal(await page.locator('.system__row').count(), 7)
await page.locator('.system .table-search__input').fill('')
assert.equal(await page.locator('.system__row').count(), 20)
ok('Состояние системы: 20 строк, фильтр ошибок и поиск')

await open(page, '/forum')
assert.equal(await page.locator('.forum-card').count(), 16)
assert.equal(await page.locator('.forum-card__more').first().innerText(), 'Подробнее')
await page.locator('.forum-card').first().click()
await page.waitForURL('**/forum/topic?card=0')
await page.waitForLoadState('networkidle')
assert.equal(await page.locator('.thread-feed .thread-post--root').count(), 1)
assert.equal(await page.locator('.thread-feed .thread-reply').count(), 3)
await page.locator('.quick-reply__input').click()
await page.waitForURL('**/forum/topic-editor')
await page.waitForLoadState('networkidle')
assert.equal(await page.locator('.thread-feed .thread-reply').count(), 2)
const editor = page.locator('.editor-panel__input')
await editor.click()
await editor.fill('Новый ответ из автотеста')
await page.locator('.editor-panel__submit').click()
await page.waitForTimeout(100)
assert.equal(await page.locator('.thread-feed .thread-reply').count(), 3)
assert.match(await page.locator('.thread-feed .thread-reply').last().innerText(), /Новый ответ из автотеста/)
assert.equal((await editor.innerText()).trim(), '')
ok('Форум: карточка → тема → развёрнутый редактор → публикация ответа')

await open(page, '/tasks/task')
const options = page.locator('.task-option__native')
assert.equal(await options.count(), 4)
for (let index = 0; index < 4; index += 1) assert.equal(await options.nth(index).isChecked(), false)
await page.locator('.task-option').first().click()
assert.equal(await options.nth(0).isChecked(), true)
assert.equal(await options.nth(1).isChecked(), false)
assert.match(await page.locator('.task-option__box').first().evaluate((element) => getComputedStyle(element).backgroundImage), /check\.svg/)
await page.locator('.task-option').nth(3).click()
assert.equal(await options.nth(3).isChecked(), true)
await page.locator('.task-option').first().click()
assert.equal(await options.nth(0).isChecked(), false)
assert.equal(await options.nth(3).isChecked(), true)
ok('Задача: четыре варианта, независимое переключение и отмеченный стиль')

// Промежуточная ширина: холст масштабируется целиком.
await page.setViewportSize({ width: 1440, height: 900 })
await open(page, '/tasks/archive')
const scaled = await page.evaluate(() => {
  const stage = document.querySelector('.design-stage')?.getBoundingClientRect()
  const artboard = document.querySelector('.artboard')
  return {
    stageWidth: stage?.width,
    stageHeight: stage?.height,
    transform: artboard ? getComputedStyle(artboard).transform : '',
    bodyWidth: document.documentElement.scrollWidth,
  }
})
assert.ok(Math.abs(scaled.stageWidth - 1440) < 0.1)
assert.ok(Math.abs(scaled.stageHeight - 810) < 0.1)
assert.equal(scaled.bodyWidth, 1440)
assert.match(scaled.transform, /matrix\(0\.75,/)
ok('Ширина 1440 px: исходный холст масштабируется до 1440×810 без обрезки')
await desktopContext.close()

// ───────────────────────────── Mobile 360×800 ─────────────────────────────
console.log('Mobile 360×800')
const mobileContext = await browser.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 1 })
const mobile = await mobileContext.newPage()
watch(mobile, 'mobile')

await open(mobile, '/')
assert.equal(await mobile.locator('.design-shell').evaluate((element) => getComputedStyle(element).display), 'none')
assert.equal(await mobile.locator('.mobile-shell').evaluate((element) => getComputedStyle(element).display), 'block')
assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 360)
await mobile.locator('.mobile-header__toggle').click()
assert.equal(await mobile.locator('#mobile-navigation').isVisible(), true)
await mobile.locator('#mobile-navigation .mobile-nav__edit').click()
assert.equal(await mobile.locator('.mobile-nav__name-input').inputValue(), 'Фамилия Имя Отчество')
await mobile.locator('.mobile-nav__name-input').fill('Петров Пётр Петрович')
await mobile.locator('.mobile-nav__edit').click()
assert.equal(await mobile.locator('.mobile-nav__name').innerText(), 'Петров Пётр Петрович')
await mobile.locator('#mobile-navigation a', { hasText: 'Форум' }).click()
await mobile.waitForURL('**/forum')
await mobile.waitForLoadState('networkidle')
assert.equal(await mobile.locator('#mobile-navigation').count(), 0)
assert.equal(await mobile.locator('.m-forum-card').count(), 16)
assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 360)
ok('Мобильное меню, редактирование профиля, переход на форум без горизонтального скролла')

await open(mobile, '/tasks/archive')
assert.equal(await mobile.locator('.m-data-card').count(), 21)
await mobile.locator('.m-search input').fill('1476')
assert.equal(await mobile.locator('.m-data-card').count(), 1)
await mobile.locator('.m-search input').fill('')
await mobile.locator('.m-toolbar__button').click()
assert.equal(await mobile.locator('.m-data-card').count(), 9)
ok('Мобильный архив: карточки, поиск и фильтр')

await open(mobile, '/forum/topic')
assert.equal(await mobile.locator('.m-thread__reply').count(), 3)
const quick = mobile.locator('.m-quick-reply__input')
await quick.scrollIntoViewIfNeeded()
await quick.click()
await mobile.waitForURL('**/forum/topic-editor')
await mobile.waitForLoadState('networkidle')
assert.equal(await mobile.locator('.m-thread__reply').count(), 2)
const mobileEditor = mobile.locator('.m-editor__input')
await mobileEditor.scrollIntoViewIfNeeded()
await mobileEditor.fill('Ответ с мобильного экрана')
await mobile.locator('.m-editor__submit').click()
assert.equal(await mobile.locator('.m-thread__reply').count(), 3)
assert.match(await mobile.locator('.m-thread__reply').last().innerText(), /Ответ с мобильного экрана/)
assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 360)
ok('Мобильная тема: быстрый ответ раскрывает редактор, отправка добавляет ответ')

await open(mobile, '/tasks/task')
const mobileOptions = mobile.locator('.m-poll__native')
assert.equal(await mobileOptions.count(), 4)
await mobile.locator('.m-poll__option').nth(1).click()
assert.equal(await mobileOptions.nth(1).isChecked(), true)
await mobile.locator('.m-editor__input').fill('Комментарий к задаче')
await mobile.locator('.m-editor__submit').click()
assert.equal((await mobile.locator('.m-editor__input').innerText()).trim(), '')
assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 360)
ok('Мобильная задача: чекбоксы и поле ответа работают')

await mobileContext.close()
await browser.close()

assert.deepEqual(problems, [], `Ошибки браузера:\n${problems.join('\n')}`)
console.log(`\nГотово: ${passed.length} проверок, ошибок консоли и сетевых запросов нет.`)
