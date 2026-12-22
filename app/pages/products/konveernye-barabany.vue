<template>
	<main class="main conveyer-baraban-page">
		<ProductHero v-if="hero" :data="hero" />
		<ProductTrust v-if="trust" :data="trust" />
		<ProductSpecs v-if="specs" :data="specs" />
		<ProductDrumFeatures v-if="page?.prod_features_sec" :data="page.prod_features_sec" />
		<ProductTypes v-if="types" :data="types" />
		<PartsSection />
		<ProductPlant />
		<ContactsSection />
	</main>
</template>

<script setup>
import { mapProductHero, mapProductSpecs, mapProductTrust, mapProductTypes } from '~/utils/products'

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/konveernye-barabany', {
	baseURL: strapiUrl,
	key: 'konveernye-barabany',
	query: {
		'populate[Seo][populate]': '*',
		'populate[hero_section][populate][slider_image][populate]': '*',
		'populate[hero_section][populate][nav_tabs]': true,
		'populate[hero_section][populate][btn_2_file]': true,
		'populate[trust_sec]': true,
		'populate[prod_specs_sec_v1][populate]': '*',
		'populate[prod_features_sec][populate]': '*',
		'populate[prod_types_sec][populate][prod_types_slider][populate]': '*',
	},
})

const page = computed(() => data.value?.data)
const hero = computed(() => mapProductHero(page.value?.hero_section, strapiUrl, 'features'))
const types = computed(() => mapProductTypes(page.value?.prod_types_sec, strapiUrl))

const trust = computed(() => {
	const section = mapProductTrust(page.value?.trust_sec)
	if (!section) return null

	const experience = section.cards[1]
	experience.noteWidth = 283
	const parts = experience.value?.match(/^(\d+\+?\s+)(.+)$/)
	if (parts) {
		experience.value = parts[1]
		experience.mark = parts[2]
	}
	return section
})

const specs = computed(() => {
	const section = mapProductSpecs(page.value?.prod_specs_sec_v1, strapiUrl)
	if (!section) return null

	return {
		...section,
		cream: true,
		priceScale: 'drum',
		optionsTitle: 'Дополнительные опции',
		photo: { top: '105px', left: '23px', width: '663px', height: '452px' },
	}
})

useSeoMeta(useStrapiSeo(page, { ogType: 'product' }))
</script>
