<template>
	<main class="about-page main">
		<AboutHero :hero="about?.about_hero_sec || {}" />

		<AboutStats :stats="about?.about_stats_sec?.stats || []" />

		<AboutStory :story="about?.about_story_sec || {}" />

		<AboutStructure :data="structure" />

		<PartnersSection />

		<AboutCertificates />

		<ContactsSection />
	</main>
</template>

<script setup>
import { newsImage } from '~/utils/news'

useSeoMeta({
	title: 'О компании — Калужские конвеерные системы',
	description: 'Калужские конвейерные системы: 30 лет на рынке, собственное производство, сертификаты и лицензии.',
})

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data: aboutData } = await useFetch('/api/about-page', {
	baseURL: strapiUrl,
	key: 'about-page',
	query: {
		'populate[about_hero_sec][populate]': '*',
		'populate[about_stats_sec][populate]': '*',
		'populate[about_story_sec][populate]': '*',
		'populate[structure_sec][populate][items][populate]': '*',
	},
})

const about = computed(() => aboutData.value?.data || null)

function structureId(value, index) {
	const id = String(value || '').trim().replace(/\s+/g, '-')
	return id || `structure-${index}`
}

const structure = computed(() => {
	const section = about.value?.structure_sec || {}
	return {
		logo: !!section.show_logo,
		title: section.title || '',
		items: (section.items || []).map((item, index) => ({
			id: structureId(item.anchor || item.title, index),
			label: item.title || '',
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
