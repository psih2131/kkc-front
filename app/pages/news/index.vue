<template>
	<main class="main">
		<section class="news-catalog">
			<div class="news-catalog__line" aria-hidden="true"></div>
			<div class="container">
				<p class="news-catalog__crumb">
					<NuxtLink to="/">Главная</NuxtLink> - Новости
				</p>
				<h1>Все новости <span>({{ total }})</span></h1>
				<NewsFilters />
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

const page = computed(() => newsPage(route.query.page))

const { data: newsData } = await useFetch('/api/news', {
	baseURL: strapiUrl,
	key: computed(() => `news-list-${page.value}`),
	query: computed(() => newsListQuery(page.value)),
})

const posts = computed(() => (newsData.value?.data || [])
	.map((item) => mapNewsCard(item, strapiUrl, newsFallback))
	.filter(Boolean))
const total = computed(() => newsData.value?.meta?.pagination?.total || 0)
const pageCount = computed(() => newsData.value?.meta?.pagination?.pageCount || 1)

useSeoMeta(useStrapiSeo(null, {
	title: 'Новости — Калужские конвеерные системы',
	description: 'Новости компании Калужские конвеерные системы',
}))
</script>
