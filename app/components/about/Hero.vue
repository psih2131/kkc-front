<template>
	<section class="about-hero">
		<div class="about-hero__decor" aria-hidden="true">
			<div class="about-hero__line"></div>
			<div class="about-hero__rail about-hero__rail--165"></div>
			<div class="about-hero__rail about-hero__rail--edge"></div>
			<i class="about-hero__dot about-hero__dot--165"></i>
			<i class="about-hero__dot about-hero__dot--edge"></i>
			<i class="about-hero__dot about-hero__dot--165 about-hero__dot--bottom"></i>
			<i class="about-hero__dot about-hero__dot--edge about-hero__dot--bottom"></i>
		</div>
		<div class="container about-hero__layout">
			<div class="about-hero__copy">
				<h1 v-html="titleHtml"></h1>
				<p>{{ hero.text }}</p>
				<CutBtn :text="hero.button_text" @click="modal.openModal('consultation')" />
			</div>
			<div class="about-hero__stage">
				<img :src="imageSrc" :alt="hero.image?.alternativeText || 'Производство ККС'">
				<img class="about-hero__logo" src="~/assets/images/logo-white.svg" alt="" width="141" height="55">
				<div class="about-hero__frame" aria-hidden="true">
					<div class="about-hero__frame-line about-hero__frame-line--top"></div>
					<div class="about-hero__frame-line about-hero__frame-line--bottom"></div>
					<div class="about-hero__frame-rail about-hero__frame-rail--left"></div>
					<div class="about-hero__frame-rail about-hero__frame-rail--right"></div>
					<i class="about-hero__frame-dot about-hero__frame-dot--tl"></i>
					<i class="about-hero__frame-dot about-hero__frame-dot--tr"></i>
					<i class="about-hero__frame-dot about-hero__frame-dot--bl"></i>
					<i class="about-hero__frame-dot about-hero__frame-dot--br"></i>
				</div>
			</div>
		</div>

		<nav class="about-hero__index" aria-label="Разделы страницы">
			<a class="is-specs" href="#story">
				<span>О компании</span>
				<b>01</b>
			</a>
			<a class="is-compare" href="#structure">
				<span>Структура</span>
				<b>02</b>
			</a>
			<a class="is-types" href="#certificates">
				<span>Сертификаты</span>
				<b>03</b>
			</a>
		</nav>
	</section>
</template>

<script setup>
import { newsImage } from '~/utils/news'

const props = defineProps({
	hero: {
		type: Object,
		default: () => ({}),
	},
})

const modal = useModalStore()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const hero = computed(() => props.hero || {})

const titleHtml = computed(() => String(hero.value.title || '')
	.split(/\n+/)
	.map((line) => line.trim())
	.filter(Boolean)
	.map((line) => (/<\s*span/i.test(line) ? line : `<i>${line}</i>`))
	.join(''))

const imageSrc = computed(() => newsImage(strapiUrl, hero.value.image))
</script>
