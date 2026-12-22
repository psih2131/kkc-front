import { NEWS_PAGE_SIZE } from '#shared/news'

export const newsCategoriesQuery = {
	'pagination[pageSize]': 100,
	'populate[Seo][populate]': '*',
}

export function newsExcerpt(text, limit = 120) {
	const value = String(text || '').replace(/\s+/g, ' ').trim()
	if (value.length <= limit) return value

	const sliced = value.slice(0, limit)
	const wordBound = sliced.replace(/\s+\S*$/, '').replace(/[.,;:!?—-]+$/u, '').trim()
	return `${wordBound || sliced.trim()}...`
}

export function newsImage(strapiUrl, media, fallback = '') {
	const url = media?.url
	if (!url) return fallback
	if (/^https?:\/\//i.test(url)) return url
	return `${String(strapiUrl || '').replace(/\/$/, '')}${url}`
}

export function newsPublishedLabel(value) {
	if (!value) return ''
	const date = new Date(value)
	if (Number.isNaN(date.getTime())) return ''
	const formatted = date.toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	})
	return `Опубликовано ${formatted}`
}

export function mapNewsCard(item, strapiUrl, fallback = '') {
	if (!item) return null
	const category = Array.isArray(item.news_categories) ? item.news_categories[0] : null

	return {
		id: item.id,
		slug: item.slug,
		title: item.title || '',
		text: newsExcerpt(item.small_descriotion),
		image: newsImage(strapiUrl, item.preview_image, fallback),
		tag: category?.title || '',
		to: item.slug ? `/news/${item.slug}` : '/news',
	}
}

export function newsListQuery(page, extra = {}) {
	return {
		sort: 'updatedAt:desc',
		'pagination[page]': page,
		'pagination[pageSize]': NEWS_PAGE_SIZE,
		'populate[preview_image]': true,
		'populate[news_categories]': true,
		...extra,
	}
}

export function newsPage(value) {
	const page = Number(value)
	return Number.isInteger(page) && page > 0 ? page : 1
}
