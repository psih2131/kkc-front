// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['nuxt-swiper', '@pinia/nuxt', '@nuxtjs/sitemap'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/scss/main.scss'],
  ssr: true,

  components: [
    { path: '~/components/ui', pathPrefix: false },
    { path: '~/components/modals', pathPrefix: false },
    { path: '~/components', ignore: ['**/ui/**', '**/modals/**'] },
  ],

  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
    },
  },

  sitemap: {
    sitemaps: {
      pages: {
        includeAppSources: true,
        sources: ['/api/__sitemap__/urls'],
      },
      directions: {
        sources: ['/api/__sitemap__/directions'],
      },
      'blog-cat': {
        sources: ['/api/__sitemap__/blog-cat'],
      },
      'blog-post': {
        sources: ['/api/__sitemap__/blog-post'],
      },
    },
  },

})
