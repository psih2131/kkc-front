import { NEWS_PAGE_SIZE } from '#shared/news'

interface Entry {
  documentId: string
  slug: string | null
  updatedAt: string
  news?: { count: number }
}

interface StrapiPage {
  data: Entry[]
  meta: { pagination: { pageCount: number } }
}

export async function fetchSitemapEntries(baseURL: string, collection: 'news' | 'news-categories' | 'galleries') {
  if (!baseURL) return []

  const entries: Entry[] = []
  for (let page = 1; ; page++) {
    const result = await $fetch<StrapiPage>(`/api/${collection}`, {
      baseURL,
      query: {
        'fields[0]': 'slug',
        'fields[1]': 'updatedAt',
        'populate[news][count]': collection === 'news-categories' ? true : undefined,
        'pagination[page]': page,
        'pagination[pageSize]': 100,
        sort: 'id:asc',
      },
    })
    entries.push(...result.data)
    if (page >= result.meta.pagination.pageCount) return entries
  }
}

export function newsPaginationUrls(path: string, total: number) {
  const urls = []
  for (let page = 2; page <= Math.ceil(total / NEWS_PAGE_SIZE); page++) {
    urls.push({ loc: `${path}?page=${page}` })
  }
  return urls
}
