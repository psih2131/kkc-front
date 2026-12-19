<template>
	<nav v-if="pageCount > 1" class="news-pagination" aria-label="Страницы">
		<NuxtLink
			v-for="page in pageCount"
			:key="page"
			v-slot="{ href, navigate }"
			:to="pageLink(page)"
			custom
		>
			<a
				:href="href"
				class="news-pagination__page"
				:class="{ 'is-active': page === current }"
				:aria-current="page === current ? 'page' : undefined"
				@click="navigate"
			>
				{{ page }}
			</a>
		</NuxtLink>
		<NuxtLink
			v-if="current < pageCount"
			v-slot="{ href, navigate }"
			:to="pageLink(current + 1)"
			custom
		>
			<a
				:href="href"
				class="news-pagination__next"
				aria-label="Следующая страница"
				@click="navigate"
			>
				<UiIcon name="arrow-right" :size="16" />
			</a>
		</NuxtLink>
	</nav>
</template>

<script setup>
defineProps({
	current: {
		type: Number,
		default: 1,
	},
	pageCount: {
		type: Number,
		default: 1,
	},
})

const route = useRoute()

function pageLink(page) {
	const query = { ...route.query }
	if (page <= 1) delete query.page
	else query.page = String(page)
	return { path: route.path, query }
}
</script>
