<template>
	<NuxtLink class="news-card" :to="to">
		<div class="news-card__body">
			<span v-if="tag" class="news-card__tag">{{ tag }}</span>
			<p class="news-card__title">{{ title }}</p>
			<p class="news-card__text">{{ text }}</p>
			<span class="news-card__more" aria-hidden="true">
				<UiIcon name="arrow-up" :size="18" />
			</span>
		</div>
		<div class="news-card__photo">
			<img :src="image" :alt="title">
			<div class="news-card__stripes" aria-hidden="true">
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
			</div>
		</div>
	</NuxtLink>
</template>

<script setup>
defineProps({
	tag: {
		type: String,
		default: '',
	},
	title: {
		type: String,
		required: true,
	},
	text: {
		type: String,
		required: true,
	},
	image: {
		type: String,
		required: true,
	},
	to: {
		type: String,
		default: '/',
	},
})
</script>
