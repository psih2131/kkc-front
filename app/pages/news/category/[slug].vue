<template>
	<main v-if="category" class="main">
		<section class="news-catalog">
			<div class="news-catalog__line" aria-hidden="true"></div>
			<div class="container">
				<p class="news-catalog__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					<NuxtLink to="/news">Новости</NuxtLink> -
					{{ category.title }}
				</p>
				<h1>{{ category.title }} <span>({{ total }})</span></h1>
				<NewsFilters :active="category.slug" />
				<div class="news-catalog__grid">
					<HomeNewsCard
						v-for="item in posts"
						:key="item.slug"
						:title="item.title"
						:text="item.text"
						:image="item.image"
						:tag="item.tag"
						:to="item.to"
					/>
				</div>
				<NewsPagination :current="page" :page-count="pageCount" />
			</div>
		</section>

		<ContactsSection />
	</main>
</template>

<script setup>
import newsFallback from '~/assets/images/news/post-1.jpg'
import { mapNewsCard, newsListQuery, newsPage } from '~/utils/news'

const route = useRoute()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const slug = computed(() => String(route.params.slug || ''))
const page = computed(() => newsPage(route.query.page))

const { data: categoriesData } = await useFetch('/api/news-categories', {
	baseURL: strapiUrl,
	key: 'news-categories',
	query: {
		'pagination[pageSize]': 100,
	},
})

const category = computed(() => (categoriesData.value?.data || [])
	.find((item) => item.slug === slug.value) || null)

function ensureCategory() {
	if (categoriesData.value && !category.value) {
		throw createError({ statusCode: 404, statusMessage: 'Категория не найдена', fatal: true })
	}
}

ensureCategory()
watch(slug, ensureCategory)

const { data: newsData } = await useFetch('/api/news', {
	baseURL: strapiUrl,
	key: computed(() => `news-category-${slug.value}-${page.value}`),
	query: computed(() => newsListQuery(page.value, {
		'filters[news_categories][slug][$eq]': slug.value,
	})),
})

const posts = computed(() => (newsData.value?.data || [])
	.map((item) => mapNewsCard(item, strapiUrl, newsFallback))
	.filter(Boolean))
const total = computed(() => newsData.value?.meta?.pagination?.total || 0)
const pageCount = computed(() => newsData.value?.meta?.pagination?.pageCount || 1)

useSeoMeta({
	title: () => category.value ? `${category.value.title} — Новости ККС` : 'Новости ККС',
	description: () => category.value ? `Новости категории ${category.value.title}` : 'Новости компании',
})
</script>
