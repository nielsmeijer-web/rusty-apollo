export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  telemetry: false,

  // Rendered once at build time; the server only hands out the finished page
  routeRules: { '/': { prerender: true } },

  content: {
    // Uses the SQLite built into Node, so there is no native package to compile
    experimental: { sqliteConnector: 'native' },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'nl' },
      meta: [{ name: 'theme-color', content: '#f4561e' }],
      link: [
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'preload', href: '/fonts/jost.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
    },
  },
})
