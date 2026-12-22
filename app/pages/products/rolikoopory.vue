<template>
	<main class="main role-roller-page">
		<ProductHero v-if="hero" :data="hero" />
		<ProductTrust v-if="trust" :data="trust" />
		<ProductSpecs v-if="specs" :data="specs" />
		<ProductIdlerKinds v-if="kinds" :data="kinds" />
		<PartsSection />
		<ProductPlant />
		<ContactsSection />
	</main>
</template>

<script setup>
import { newsImage } from '~/utils/news'
import { mapProductHero, mapProductSpecs, mapProductTrust } from '~/utils/products'

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/rolikoopory', {
	baseURL: strapiUrl,
	key: 'rolikoopory',
	query: {
		'populate[Seo][populate]': '*',
		'populate[hero_section][populate][slider_image][populate]': '*',
		'populate[hero_section][populate][nav_tabs]': true,
		'populate[hero_section][populate][btn_2_file]': true,
		'populate[trust_sec]': true,
		'populate[prod_specs_sec_v1][populate]': '*',
		'populate[prod_types_sec_v2][populate][slider_types_v2][populate]': '*',
	},
})

const page = computed(() => data.value?.data)

const hero = computed(() => {
	const section = mapProductHero(page.value?.hero_section, strapiUrl, 'features')
	return section && { ...section, wide: true }
})

const trust = computed(() => {
	const section = mapProductTrust(page.value?.trust_sec)
	if (!section) return null

	section.cards[0].fit = true
	section.cards[1].noteWidth = 306
	return section
})

const specs = computed(() => {
	const section = mapProductSpecs(page.value?.prod_specs_sec_v1, strapiUrl)
	if (!section) return null

	return {
		...section,
		cream: true,
		wash: true,
		priceScale: 'mid',
		photo: { top: '41px', left: '131px', width: '554px', height: '508px' },
	}
})

const kinds = computed(() => {
	const section = page.value?.prod_types_sec_v2
	if (!section) return null

	return {
		title: section.title_sec,
		text: section.text_sec,
		items: (section.slider_types_v2 || []).map((item, index) => ({
			id: item.id,
			num: String(index + 1).padStart(3, '0'),
			title: item.title?.trim(),
			text: item.description,
			image: newsImage(strapiUrl, item.img),
			alt: item.img?.alternativeText || item.title?.trim(),
			metrics: item.slider_types_v2_value_item || [],
		})),
	}
})

useSeoMeta(useStrapiSeo(page, { ogType: 'product' }))
</script>
