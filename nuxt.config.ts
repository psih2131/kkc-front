// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    'nuxt-swiper', 
    '@pinia/nuxt', 
    'vue-yandex-maps/nuxt',
    '@nuxtjs/seo'
  ],
  yandexMaps: {
    apikey: 'c2473aeb-08e4-4576-b19d-0224e4a9c6fc',
  },
  compatibilityDate: '2025-07-15',

  runtimeConfig: {
    public: {
      strapiUrl: '',
    },
  },
  devtools: { enabled: true },

  css: [
    '~/assets/scss/main.scss',
    'vue-yandex-maps/css',
  ],
  ssr: true,

  components: [
    { path: '~/components/ui', pathPrefix: false },
    { path: '~/components/modals', pathPrefix: false },
    { path: '~/components', ignore: ['**/ui/**', '**/modals/**'] },
  ],

  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-main.png' },
      ],
      
      script: [
        {
          key: 'kkc-intro',
          innerHTML: `(function(){try{if(!sessionStorage.getItem('kkc-intro'))document.documentElement.classList.add('is-intro')}catch(e){}})()`,
          tagPriority: 'critical',
        },
      ],
    },
  },

  sitemap: {
    sitemaps: {
      urls: { sources: ['/api/__sitemap__/urls'] },
      products: { sources: ['/api/__sitemap__/products'] },
      news: { sources: ['/api/__sitemap__/news'] },
      'cat-news': { sources: ['/api/__sitemap__/cat-news'] },
      gallery: { sources: ['/api/__sitemap__/gallery'] },
    },
  },

})
