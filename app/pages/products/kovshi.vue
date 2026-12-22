<template>
	<main class="main kovsh-page">
		<ProductHero v-if="hero" :data="hero" />
		<ProductSpecs v-if="specs" :data="specs" />
		<ProductTypes v-if="types" :data="types" />
		<PartsSection />

		<ProductPlant />

		<ContactsSection />
	</main>
</template>

<script setup>
import { mapProductHero, mapProductSpecs, mapProductTypes } from '~/utils/products'

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/kovshi', {
	baseURL: strapiUrl,
	key: 'kovshi',
	query: {
		'populate[Seo][populate]': '*',
		'populate[hero_section][populate][slider_image][populate]': '*',
		'populate[hero_section][populate][nav_tabs]': true,
		'populate[hero_section][populate][btn_2_file]': true,
		'populate[prod_specs_sec_v1][populate]': '*',
		'populate[types_sec][populate][prod_types_slider][populate]': '*',
	},
})

const page = computed(() => data.value?.data)
const hero = computed(() => mapProductHero(page.value?.hero_section, strapiUrl, 'features'))
const types = computed(() => mapProductTypes(page.value?.types_sec, strapiUrl))

const specs = computed(() => {
	const section = mapProductSpecs(page.value?.prod_specs_sec_v1, strapiUrl)
	if (!section) return null

	return {
		...section,
		cream: true,
		photo: { top: '142px', left: '134px', width: '552px', height: '385px' },
	}
})

useSeoMeta(useStrapiSeo(page, { ogType: 'product' }))
</script>
