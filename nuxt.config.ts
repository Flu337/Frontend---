export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,
  typescript: { strict: true },
  css: [
    '@fontsource/roboto/400.css',
    '@fontsource/roboto/500.css',
    '@fontsource/roboto/600.css',
    '@fontsource/montserrat/400.css',
    '~/assets/styles/main.scss',
  ],
  app: {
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
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/icons/logo-mark.svg' }],
    },
  },
})
