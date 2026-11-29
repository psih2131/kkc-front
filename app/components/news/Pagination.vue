<template>
	<nav class="news-pagination" aria-label="Страницы">
		<button
			v-for="page in pages"
			:key="page"
			type="button"
			class="news-pagination__page"
			:class="{ 'is-active': page === current }"
		>
			{{ page }}
		</button>
		<button type="button" class="news-pagination__next" aria-label="Следующая страница">
			<UiIcon name="arrow-right" :size="16" />
		</button>
	</nav>
</template>

<script setup>
defineProps({
	current: {
		type: Number,
		default: 1,
	},
	pages: {
		type: Number,
		default: 5,
	},
})
</script>
