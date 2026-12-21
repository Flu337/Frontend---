import { existsSync } from 'node:fs'

/**
 * playwright-core не скачивает браузер. Для проверок используем уже
 * установленный Chrome/Chromium/Edge; путь можно переопределить CHROME_PATH.
 */
export function findBrowser() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH
  }

  const candidates =
    process.platform === 'win32'
      ? [
          'C:/Program Files/Google/Chrome/Application/chrome.exe',
          'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
          'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
          'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
        ]
      : process.platform === 'darwin'
        ? [
            '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
            '/Applications/Chromium.app/Contents/MacOS/Chromium',
            '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
          ]
        : [
            '/usr/bin/google-chrome',
            '/usr/bin/google-chrome-stable',
            '/usr/bin/chromium',
            '/usr/bin/chromium-browser',
            '/usr/bin/microsoft-edge',
          ]

  const executable = candidates.find((candidate) => existsSync(candidate))
  if (!executable) {
    throw new Error('Не найден Chrome/Chromium/Edge. Укажите путь к браузеру в переменной CHROME_PATH.')
  }
  return executable
}

export function baseUrl() {
  return (process.env.BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '')
}
