<template>
	<main v-if="doc" class="docs-page main">
		<section class="docs">
			<div class="docs__line" aria-hidden="true"></div>
			<div class="container">
				<p class="docs__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					Документы -
					<span class="docs__crumb-current docs__crumb-current--full">{{ doc.title }}</span>
					<span class="docs__crumb-current docs__crumb-current--short">{{ shortTitle }}</span>
				</p>

				<div class="docs__layout">
					<nav class="docs__nav" aria-label="Документы">
						<NuxtLink
							v-for="item in docs"
							:key="item.slug"
							:to="`/docs/${item.slug}`"
						>
							{{ item.title }}
						</NuxtLink>
					</nav>

					<article class="docs__article">
						<h1>{{ doc.title }}</h1>
						<p class="docs__updated">Редакция от {{ doc.updated }}</p>
						<section v-for="block in doc.blocks" :key="block.title" class="docs__block">
							<h2>{{ block.title }}</h2>
							<p v-for="(paragraph, index) in block.paragraphs" :key="index">{{ paragraph }}</p>
						</section>
					</article>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup>
import { docs, getDoc } from '~/data/docs'

const route = useRoute()
const doc = computed(() => getDoc(String(route.params.slug)))

if (!doc.value) {
	throw createError({ statusCode: 404, statusMessage: 'Документ не найден' })
}

watch(doc, (value) => {
	if (!value) showError(createError({ statusCode: 404, statusMessage: 'Документ не найден' }))
})

const shortTitle = computed(() => {
	const title = doc.value?.title || ''
	return title.length > 25 ? `${title.slice(0, 25)}...` : title
})

useSeoMeta({
	title: () => doc.value ? `${doc.value.title} — Калужские конвеерные системы` : 'Документ — ККС',
	description: () => doc.value?.description || '',
})
</script>
