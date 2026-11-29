<template>
	<main class="news-page">
		<section class="news-catalog">
			<div class="news-catalog__line" aria-hidden="true"></div>
			<div class="container">
				<p class="news-catalog__crumb">
					<NuxtLink to="/">Главная</NuxtLink> - Новости
				</p>
				<h1>Все новости <span>({{ posts.length }})</span></h1>
				<NewsFilters />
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
import { getPostsByCategory } from '~/data/news'

const posts = getPostsByCategory()

useSeoMeta({
	title: 'Новости — Калужские конвеерные системы',
	description: 'Новости компании Калужские конвеерные системы',
})
</script>
