<template>
	<div class="not-found">
		<AppHeader />
		<main class="not-found__main main">
			<section class="not-found__section">
				<span class="not-found__line not-found__line--top" aria-hidden="true"></span>
				<span class="not-found__line not-found__line--bottom" aria-hidden="true"></span>
				<span class="not-found__rail not-found__rail--left" aria-hidden="true"><i></i><i></i></span>
				<span class="not-found__rail not-found__rail--right" aria-hidden="true"><i></i><i></i></span>

				<div class="container">
					<p class="not-found__code" aria-hidden="true">{{ code }}</p>
					<h1>{{ title }}</h1>
					<p class="not-found__text">{{ text }}</p>
					<ProductBtn text="На главную" @click="goHome" />
				</div>
			</section>
		</main>
		<AppFooter />
		<ContactDock />
	</div>
</template>

<script setup>
const props = defineProps({
	error: {
		type: Object,
		default: () => ({ statusCode: 404 }),
	},
})

const code = computed(() => props.error?.statusCode || 404)
const title = computed(() => code.value === 404 ? 'Страница не найдена' : 'Что-то пошло не так')
const text = computed(() => code.value === 404
	? 'Такой страницы нет или ссылка устарела. Вернитесь на главную и продолжите оттуда.'
	: 'Не получилось открыть страницу. Попробуйте ещё раз или вернитесь на главную.')

useSeoMeta({
	title: () => `${code.value} — ${title.value}`,
	robots: 'noindex, nofollow',
})

function goHome() {
	clearError({ redirect: '/' })
}

onMounted(() => {
	document.documentElement.classList.remove('is-intro')
})
</script>
