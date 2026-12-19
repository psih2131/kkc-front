<template>
	<main class="factory-page main">
		<FactoryHero :hero="page?.production_hero_sec || {}" />

		<FactoryTrust :section="page?.production_trust_sec || {}" />

		<AboutStructure :data="structure" />

		<AboutCertificates />

		<PartnersSection />

		<ContactsSection />
	</main>
</template>

<script setup>
import { newsImage } from '~/utils/news'

useSeoMeta({
	title: 'Производство — Калужские конвеерные системы',
	description: 'Собственное производство ККС: 11000 м² площадей, структура цехов и фотогалерея.',
})

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data: pageData } = await useFetch('/api/production-page', {
	baseURL: strapiUrl,
	key: 'production-page',
	query: {
		'populate[production_hero_sec][populate]': '*',
		'populate[production_trust_sec][populate]': '*',
		'populate[structure_sec][populate][items][populate]': '*',
	},
})

const page = computed(() => pageData.value?.data || null)

function structureId(value, index) {
	const id = String(value || '').trim().replace(/\s+/g, '-')
	return id || `structure-${index}`
}

const structure = computed(() => {
	const section = page.value?.structure_sec || {}
	return {
		logo: !!section.show_logo,
		title: section.title || '',
		items: (section.items || []).map((item, index) => ({
			id: structureId(item.anchor || item.title, index),
			label: item.title || item.anchor || '',
			photos: (item.photos || []).map((photo) => newsImage(strapiUrl, photo)).filter(Boolean),
			facts: (item.facts || []).map((fact) => ({
				value: fact.value_text || '',
				label: fact.description || '',
			})),
			text: item.text || '',
			button: item.button_text && item.button_link
				? { label: item.button_text, href: item.button_link }
				: null,
		})),
	}
})
</script>
