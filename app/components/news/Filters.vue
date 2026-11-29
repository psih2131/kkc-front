<template>
	<nav class="news-filters" aria-label="Категории новостей">
		<NuxtLink
			class="news-filters__item"
			:class="{ 'is-active': !active }"
			to="/news"
		>
			Все
		</NuxtLink>
		<NuxtLink
			v-for="item in categories"
			:key="item.slug"
			class="news-filters__item"
			:class="{ 'is-active': active === item.slug }"
			:to="`/news/category/${item.slug}`"
		>
			{{ item.label }}
		</NuxtLink>
	</nav>
</template>

<script setup>
import { newsCategories } from '~/data/news'

defineProps({
	active: {
		type: String,
		default: '',
	},
})

const categories = newsCategories
</script>
