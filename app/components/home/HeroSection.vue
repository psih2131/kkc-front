<template>
	<section class="hero">
		<div class="hero__decor" aria-hidden="true">
			<div class="hero__line hero__line--top"></div>
			<div class="hero__line hero__line--bottom"></div>
			<div class="hero__rail hero__rail--1"></div>
			<div class="hero__rail hero__rail--2"></div>
			<div class="hero__rail hero__rail--3"></div>
			<div class="hero__rail hero__rail--4"></div>
			<div class="hero__rail hero__rail--5"></div>
			<i class="hero__dot hero__dot--1-top"></i>
			<i class="hero__dot hero__dot--2-top"></i>
			<i class="hero__dot hero__dot--3-top"></i>
			<i class="hero__dot hero__dot--4-top"></i>
			<i class="hero__dot hero__dot--5-top"></i>
			<i class="hero__dot hero__dot--1-bottom"></i>
			<i class="hero__dot hero__dot--2-bottom"></i>
			<i class="hero__dot hero__dot--3-bottom"></i>
			<i class="hero__dot hero__dot--4-bottom"></i>
			<i class="hero__dot hero__dot--5-bottom"></i>
		</div>

		<div class="hero__media">
			<img :src="backgroundSrc" alt="Конвейерная линия на промышленной площадке">
			<img class="hero__media-logo" src="~/assets/images/logo-white.svg" alt="" width="141" height="55">
			<div class="hero__media-decor" aria-hidden="true">
				<div class="hero__media-line hero__media-line--top"></div>
				<div class="hero__media-line hero__media-line--bottom"></div>
				<div class="hero__media-rail hero__media-rail--left"></div>
				<div class="hero__media-rail hero__media-rail--right"></div>
				<i class="hero__media-dot hero__media-dot--tl"></i>
				<i class="hero__media-dot hero__media-dot--tr"></i>
				<i class="hero__media-dot hero__media-dot--bl"></i>
				<i class="hero__media-dot hero__media-dot--br"></i>
			</div>
		</div>

		<div class="container hero__content">
			<div class="hero__row-wrapper">
				<div class="hero__panel">
					<h1 v-html="titleHtml"></h1>
					<p class="hero__lead">{{ hero.subtitle }}</p>
					<CutBtn :text="hero.button_text || 'Получить консультацию'" @click="modal.openModal('consultation')" />
				</div>
				<div class="hero__stat-wrapper">
					<div class="hero__stat">
						<p>{{ hero.title_2 }}</p>
						<span>{{ hero.subtitle_2 }}</span>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import heroFallback from '~/assets/images/bg-image/home-hero-img.jpg'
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
	.replace(/\s*\n\s*/g, ''))

const backgroundSrc = computed(() => newsImage(strapiUrl, hero.value.background_image, heroFallback))
</script>
