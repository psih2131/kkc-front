<template>
	<main v-if="doc" class="docs-page main">
		<section class="docs">
			<div class="docs__line" aria-hidden="true"></div>
			<div class="container">
				<p class="docs__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					Документы -
					<span class="docs__crumb-current docs__crumb-current--full">{{ doc.page_title }}</span>
					<span class="docs__crumb-current docs__crumb-current--short">{{ shortTitle }}</span>
				</p>

				<div class="docs__layout">
					<DocsNav />

					<article class="docs__article">
						<h1>{{ doc.page_title }}</h1>
						<p v-if="doc.updatedAt" class="docs__updated">Редакция от {{ formatDate(doc.updatedAt) }}</p>
						<MarkdownText class="docs__text" :text="doc.text_page" />
					</article>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup>
const route = useRoute()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/docs-pages', {
	baseURL: strapiUrl,
	query: computed(() => ({
		'filters[slug][$eq]': route.params.slug,
	})),
})

const doc = computed(() => data.value?.data?.[0] || null)

if (!doc.value) {
	throw createError({ statusCode: 404, statusMessage: 'Документ не найден' })
}

watch(doc, (value) => {
	if (!value) showError(createError({ statusCode: 404, statusMessage: 'Документ не найден' }))
})

const shortTitle = computed(() => {
	const title = doc.value?.page_title || ''
	return title.length > 25 ? `${title.slice(0, 25)}...` : title
})

function formatDate(value) {
	return new Date(value).toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	})
}

useSeoMeta({
	title: () => doc.value ? `${doc.value.page_title} — Калужские конвеерные системы` : 'Документ — ККС',
	description: () => doc.value?.page_title || '',
})
</script>
