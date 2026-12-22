<template>
	<main class="main vintovye-konveery-page">
		<ProductHero v-if="hero" :data="hero" />
		<ProductTrust v-if="trust" :data="trust" />
		<ProductSpecs v-if="specs" :data="specs" />
		<ProductScrewCompare v-if="compare" :data="compare" />
		<ProductTypes v-if="types" :data="types" />
		<PartsSection />
		<ProductPlant />
		<ContactsSection />
	</main>
</template>

<script setup>
import { newsImage } from '~/utils/news'
import { mapProductHero, mapProductSpecs, mapProductTrust, mapProductTypes } from '~/utils/products'

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/vintovye-konveery', {
	baseURL: strapiUrl,
	key: 'vintovye-konveery',
	query: {
		'populate[Seo][populate]': '*',
		'populate[hero_section][populate][slider_image][populate]': '*',
		'populate[hero_section][populate][nav_tabs]': true,
		'populate[hero_section][populate][btn_2_file]': true,
		'populate[trust_sec]': true,
		'populate[prod_specs_sec_v1][populate]': '*',
		'populate[prod_compare_v2][populate][image]': true,
		'populate[prod_compare_v2][populate][prod_compare_item_1][populate]': '*',
		'populate[prod_compare_v2][populate][prod_compare_item_2][populate]': '*',
		'populate[types_sec][populate][prod_types_slider][populate]': '*',
	},
})

const page = computed(() => data.value?.data)
const trust = computed(() => mapProductTrust(page.value?.trust_sec))
const types = computed(() => mapProductTypes(page.value?.types_sec, strapiUrl))

const hero = computed(() => {
	const section = mapProductHero(page.value?.hero_section, strapiUrl, 'features')
	return section && { ...section, wide: true }
})

const specs = computed(() => {
	const section = mapProductSpecs(page.value?.prod_specs_sec_v1, strapiUrl)
	if (!section) return null

	return {
		...section,
		cream: true,
		wash: true,
		priceScale: 'mid',
		optionsTitle: 'Дополнительные опции',
		photo: { top: '199px', left: '1px', width: '683px', height: '339px' },
	}
})

const compare = computed(() => {
	const section = page.value?.prod_compare_v2
	if (!section) return null

	return {
		title: section.title_section,
		image: newsImage(strapiUrl, section.image),
		alt: section.image?.alternativeText || section.title_section,
		ours: section.prod_compare_item_1,
		theirs: section.prod_compare_item_2,
	}
})

useSeoMeta(useStrapiSeo(page, { ogType: 'product' }))
</script>
