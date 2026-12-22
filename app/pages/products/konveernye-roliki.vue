<template>
	<main class="main">
		<ProductHero v-if="hero" :data="hero" />
		<ProductTrust v-if="trust" :data="trust" />
		<ProductSpecs v-if="specs" :data="specs" />
		<ProductRollerCompare v-if="compare" :data="compare" />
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

const { data } = await useFetch('/api/konveernye-roliki', {
	baseURL: strapiUrl,
	key: 'konveernye-roliki',
	query: {
		'populate[Seo][populate]': '*',
		'populate[hero_sec][populate][slider_image][populate]': '*',
		'populate[hero_sec][populate][nav_tabs]': true,
		'populate[hero_sec][populate][btn_2_file]': true,
		'populate[trust_sec]': true,
		'populate[prod_specs_sec_v1][populate]': '*',
		'populate[prod_compare_sec_v1][populate][compare_item][populate]': '*',
		'populate[prod_compare_sec_v1][populate][compare_item_negative][populate]': '*',
		'populate[prod_types_sec][populate][prod_types_slider][populate]': '*',
	},
})

const page = computed(() => data.value?.data)
const hero = computed(() => mapProductHero(page.value?.hero_sec, strapiUrl, 'compare'))
const trust = computed(() => mapProductTrust(page.value?.trust_sec))
const types = computed(() => mapProductTypes(page.value?.prod_types_sec, strapiUrl))

const specs = computed(() => {
	const section = mapProductSpecs(page.value?.prod_specs_sec_v1, strapiUrl)
	if (!section) return null

	return {
		...section,
		hots: [
			{ left: '12%', top: '58%', label: 'Ось' },
			{ left: '30%', top: '36%', label: 'Лабиринтное уплотнение' },
			{ left: '46%', top: '48%', label: 'Подшипник 2RS' },
			{ left: '62%', top: '60%', label: 'Стальной корпус' },
		],
	}
})

function compareCard(item) {
	if (!item) return null
	return {
		title: item.title,
		image: newsImage(strapiUrl, item.image),
		alt: item.image?.alternativeText || item.title,
		points: item.compare_item_list || [],
	}
}

const compare = computed(() => {
	const section = page.value?.prod_compare_sec_v1
	if (!section) return null

	return {
		title: section.title_sec,
		ours: compareCard(section.compare_item),
		theirs: compareCard(section.compare_item_negative),
	}
})

useSeoMeta(useStrapiSeo(page, { ogType: 'product' }))
</script>
