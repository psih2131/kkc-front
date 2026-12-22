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
			:key="item.slug || item.id"
			class="news-filters__item"
			:class="{ 'is-active': active === item.slug }"
			:to="`/news/category/${item.slug}`"
		>
			{{ item.title }}
		</NuxtLink>
	</nav>
</template>

<script setup>
import { newsCategoriesQuery } from '~/utils/news'

defineProps({
	active: {
		type: String,
		default: '',
	},
})

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/news-categories', {
	baseURL: strapiUrl,
	key: 'news-categories',
	query: newsCategoriesQuery,
})

const categories = computed(() => data.value?.data || [])
</script>
