import { defineSitemapEventHandler } from '#sitemap/server'
import { fetchSitemapEntries, newsPaginationUrls } from '../../utils/sitemap'

export default defineSitemapEventHandler(async (event) => {
  const posts = await fetchSitemapEntries(useRuntimeConfig(event).public.strapiUrl, 'news')
  const urls = posts
    .filter(post => post.slug)
    .map(post => ({ loc: `/news/${post.slug}`, lastmod: post.updatedAt }))

  return [...urls, ...newsPaginationUrls('/news', posts.length)]
})
