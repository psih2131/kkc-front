<template>
	<main class="news-page">
		<section class="news-catalog">
			<div class="news-catalog__line" aria-hidden="true"></div>
			<div class="container">
				<p class="news-catalog__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					<NuxtLink to="/news">Новости</NuxtLink> -
					{{ category.label }}
				</p>
				<h1>{{ category.label }} <span>({{ posts.length }})</span></h1>
				<NewsFilters :active="category.slug" />
				<div class="news-catalog__grid">
					<HomeNewsCard
						v-for="item in posts"
						:key="item.slug"
						:title="item.cardTitle"
						:text="item.excerpt"
						:image="item.image"
						:tag="item.tag"
						:to="`/news/${item.slug}`"
					/>
				</div>
				<NewsPagination />
			</div>
		</section>

		<HomeContactsSection />
	</main>
</template>

<script setup>
import { getCategoryBySlug, getPostsByCategory } from '~/data/news'

const route = useRoute()
const category = getCategoryBySlug(String(route.params.slug))

if (!category) {
	throw createError({ statusCode: 404, statusMessage: 'Category not found' })
}

const posts = getPostsByCategory(category.slug)

useSeoMeta({
	title: `${category.label} — Новости ККС`,
	description: `Новости категории ${category.label}`,
})
</script>
