<template>
	<section class="about-story" id="story">
		<div class="container about-story__layout">
			<img class="about-story__media" :src="imageSrc" :alt="story.image?.alternativeText || story.title || 'Команда ККС'">
			<div class="about-story__copy" :class="{ 'is-open': open }">
				<h2>{{ story.title }}</h2>
				<div class="about-story__text">
					<p>{{ lead }}</p>
					<Vue3SlideUpDown v-if="rest.length" v-model="open" :duration="280" eager class="about-story__rest">
						<p v-for="(paragraph, index) in rest" :key="index">{{ paragraph }}</p>
					</Vue3SlideUpDown>
				</div>
				<button
					v-if="rest.length"
					type="button"
					class="about-story__more"
					:aria-expanded="open"
					@click="open = !open"
				>
					<span>
						{{ open ? 'Скрыть' : 'Показать всё' }}
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
							<path d="M5.29289 9.29289C5.68342 8.90237 6.31658 8.90237 6.70711 9.29289L12 14.5858L17.2929 9.29289C17.6834 8.90237 18.3166 8.90237 18.7071 9.29289C19.0976 9.68342 19.0976 10.3166 18.7071 10.7071L12.7071 16.7071C12.3166 17.0976 11.6834 17.0976 11.2929 16.7071L5.29289 10.7071C4.90237 10.3166 4.90237 9.68342 5.29289 9.29289Z" fill="currentColor"/>
						</svg>
					</span>
				</button>
			</div>
		</div>
	</section>
</template>

<script setup>
import { Vue3SlideUpDown } from 'vue3-slide-up-down'
import { newsImage } from '~/utils/news'

const props = defineProps({
	story: {
		type: Object,
		default: () => ({}),
	},
})

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')
const story = computed(() => props.story || {})
const imageSrc = computed(() => newsImage(strapiUrl, story.value.image))

const paragraphs = computed(() => String(story.value.text || '')
	.split(/\n\s*\n/)
	.map((paragraph) => paragraph.trim())
	.filter(Boolean))

const lead = computed(() => paragraphs.value[0] || '')
const rest = computed(() => paragraphs.value.slice(1))

const open = ref(false)
</script>
