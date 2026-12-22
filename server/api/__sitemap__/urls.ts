import { defineSitemapEventHandler } from '#sitemap/server'

export default defineSitemapEventHandler(() => [
  { loc: '/' },
  { loc: '/about' },
  { loc: '/production' },
  { loc: '/gallery' },
  { loc: '/news' },
  { loc: '/contacts' },
])
