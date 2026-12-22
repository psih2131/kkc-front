import { defineSitemapEventHandler } from '#sitemap/server'
import { fetchSitemapEntries } from '../../utils/sitemap'

export default defineSitemapEventHandler(async (event) => {
  const galleries = await fetchSitemapEntries(useRuntimeConfig(event).public.strapiUrl, 'galleries')
  return galleries.map(({ slug, documentId, updatedAt }) => ({
    loc: `/gallery/${slug || documentId}`,
    lastmod: updatedAt,
  }))
})
