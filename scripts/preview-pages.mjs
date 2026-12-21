import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Локальная проверка именно статической сборки для GitHub Pages:
 * npm run generate (с NUXT_APP_BASE_URL=/Frontend---/) → npm run preview:pages.
 */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '.output', 'public')
const basePath = `/${(process.env.NUXT_APP_BASE_URL || '/Frontend---/').replace(/^\/+|\/+$/g, '')}`
const port = Number(process.env.PORT || 4173)
const host = process.env.HOST || '127.0.0.1'

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

function sendFile(response, file, status = 200) {
  const extension = path.extname(file).toLowerCase()
  response.writeHead(status, {
    'Content-Type': mimeTypes[extension] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  })
  fs.createReadStream(file).pipe(response)
}

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname)

  if (pathname === basePath) {
    response.writeHead(301, { Location: `${basePath}/` })
    response.end()
    return
  }

  if (!pathname.startsWith(`${basePath}/`)) {
    sendFile(response, path.join(root, '404.html'), 404)
    return
  }

  let file = path.resolve(root, `.${pathname.slice(basePath.length)}`)
  if (file !== root && !file.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403)
    response.end('Forbidden')
    return
  }

  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    file = path.join(file, 'index.html')
  }

  if (!fs.existsSync(file)) {
    sendFile(response, path.join(root, '404.html'), 404)
    return
  }

  sendFile(response, file)
})

server.listen(port, host, () => {
  console.log(`Static GitHub Pages build: http://${host}:${port}${basePath}/`)
})
