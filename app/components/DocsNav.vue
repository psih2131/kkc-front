<template>
	<nav class="docs__nav" aria-label="Документы">
		<NuxtLink
			v-for="item in data?.data || []"
			:key="item.id"
			:to="`/docs/${item.slug}`"
		>
			{{ item.page_title_for_nav_meny || item.page_title }}
		</NuxtLink>
	</nav>
</template>

<script setup>
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/docs-pages', {
	baseURL: strapiUrl,
	key: 'docs-pages-nav',
})
</script>
