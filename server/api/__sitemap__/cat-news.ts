import { defineSitemapEventHandler } from '#sitemap/server'
import { fetchSitemapEntries, newsPaginationUrls } from '../../utils/sitemap'

export default defineSitemapEventHandler(async (event) => {
  const categories = await fetchSitemapEntries(useRuntimeConfig(event).public.strapiUrl, 'news-categories')
  return categories.flatMap(({ slug, updatedAt, news }) => {
    if (!slug) return []
    const loc = `/news/category/${slug}`
    return [
      { loc, lastmod: updatedAt },
      ...newsPaginationUrls(loc, news?.count ?? 0),
    ]
  })
})
