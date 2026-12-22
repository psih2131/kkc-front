import { newsImage } from '~/utils/news'

export function useStrapiSeo(record, defaults = {}) {
	const route = useRoute()
	const { origin } = useRequestURL()
	const { strapiUrl } = useRuntimeConfig().public
	const seo = computed(() => record?.value?.Seo || {})
	const canonical = computed(() => seo.value.canonical_url?.trim() || origin + route.fullPath.split('#')[0])
	const title = computed(() => seo.value.seo_title?.trim() || toValue(defaults.title))
	const description = computed(() => seo.value.seo_description?.trim() || toValue(defaults.description))
	const ogTitle = computed(() => seo.value.og_title || title.value)
	const ogDescription = computed(() => seo.value.og_description || description.value)
	const ogImageAlt = computed(() => seo.value.og_image_alt || seo.value.og_image?.alternativeText)

	function imageUrl(media) {
		const url = newsImage(strapiUrl, media)
		return url ? new URL(url, origin).href : undefined
	}

	useHead(() => {
		const jsonLd = seo.value.structured_data
		return {
			link: [{ rel: 'canonical', href: canonical.value }],
			script: jsonLd && typeof jsonLd === 'object'
				? [{ key: 'page-jsonld', type: 'application/ld+json', textContent: JSON.stringify(jsonLd) }]
				: [],
		}
	})

	return {
		title,
		description,
		keywords: () => seo.value.seo_keywords,
		author: () => seo.value.author,
		ogTitle,
		ogDescription,
		ogType: () => seo.value.og_type || defaults.ogType || 'website',
		ogUrl: () => seo.value.og_url || canonical.value,
		ogSiteName: () => seo.value.og_site_name,
		ogLocale: () => seo.value.og_locale,
		ogImage: () => imageUrl(seo.value.og_image),
		ogImageAlt,
		twitterCard: () => seo.value.twitter_card,
		twitterTitle: () => seo.value.twitter_title || ogTitle.value,
		twitterDescription: () => seo.value.twitter_description || ogDescription.value,
		twitterImage: () => imageUrl(seo.value.twitter_image || seo.value.og_image),
		twitterImageAlt: () => seo.value.twitter_image_alt
			|| (seo.value.twitter_image ? seo.value.twitter_image.alternativeText : ogImageAlt.value),
		twitterSite: () => seo.value.twitter_site,
		twitterCreator: () => seo.value.twitter_creator,
		articleAuthor: () => seo.value.author ? [seo.value.author] : undefined,
		articleSection: () => seo.value.article_section,
		articleTag: () => seo.value.article_tags?.split(',').map(tag => tag.trim()).filter(Boolean),
		articlePublishedTime: () => seo.value.article_published_time,
		articleModifiedTime: () => seo.value.article_modified_time,
		articleExpirationTime: () => seo.value.article_expiration_time,
	}
}
