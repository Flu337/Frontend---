// Для GitHub Pages baseURL задаётся на этапе сборки, например /Frontend---/.
// Локально и на корневом домене значение по умолчанию — /.
declare const process: { env: Record<string, string | undefined> }

const trimmedBase = (process.env.NUXT_APP_BASE_URL || '/').replace(/^\/+|\/+$/g, '')
const baseURL = trimmedBase ? `/${trimmedBase}/` : '/'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,
  typescript: { strict: true },
  nitro: {
    prerender: {
      // Маршруты перечислены явно: краулер не должен обходить query-ссылки
      // карточек форума (?card=…), которые ведут на один и тот же шаблон темы.
      crawlLinks: false,
      failOnError: true,
      routes: [
        '/',
        '/tasks/archive',
        '/tasks/system',
        '/tasks/task',
        '/forum',
        '/forum/topic',
        '/forum/topic-editor',
      ],
    },
  },
  css: [
    '@fontsource/roboto/400.css',
    '@fontsource/roboto/500.css',
    '@fontsource/roboto/600.css',
    '@fontsource/montserrat/400.css',
    '~/assets/styles/main.scss',
  ],
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Medical School',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Medical School — учебная платформа по спортивной медицине: архив задач, состояние системы и форум.',
        },
        { name: 'theme-color', content: '#4BA285' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}icons/logo-mark.svg` }],
    },
  },
})
