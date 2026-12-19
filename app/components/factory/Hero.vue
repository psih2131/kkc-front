<template>
	<section class="factory-hero">
		<div class="factory-hero__decor" aria-hidden="true">
			<div class="factory-hero__line"></div>
			<div class="factory-hero__rail factory-hero__rail--165"></div>
			<div class="factory-hero__rail factory-hero__rail--1730"></div>
			<div class="factory-hero__rail factory-hero__rail--1785"></div>
			<div class="factory-hero__rail factory-hero__rail--1838"></div>
			<i class="factory-hero__dot factory-hero__dot--165"></i>
			<i class="factory-hero__dot factory-hero__dot--1730"></i>
			<i class="factory-hero__dot factory-hero__dot--1785"></i>
			<i class="factory-hero__dot factory-hero__dot--1838"></i>
			<i class="factory-hero__dot factory-hero__dot--165 factory-hero__dot--bottom"></i>
			<i class="factory-hero__dot factory-hero__dot--1730 factory-hero__dot--bottom"></i>
			<i class="factory-hero__dot factory-hero__dot--1785 factory-hero__dot--bottom"></i>
			<i class="factory-hero__dot factory-hero__dot--1838 factory-hero__dot--bottom"></i>
		</div>
		<div class="container factory-hero__layout">
			<div class="factory-hero__copy">
				<h1 v-html="titleHtml"></h1>
				<p>{{ hero.text }}</p>
				<ProductBtn
					v-if="hero.button_text"
					:text="hero.button_text"
					:to="hero.button_link || '#contacts'"
					icon="arrow-up"
				/>
			</div>
			<div class="factory-hero__stage">
				<div v-if="slides.length" class="factory-hero__media">
					<ClientOnly>
						<swiper-container ref="heroSwiper" class="factory-hero__swiper" :init="false">
							<swiper-slide v-for="(slide, index) in slides" :key="`${slide.src}-${index}`">
								<img :src="slide.src" :alt="slide.alt">
							</swiper-slide>
						</swiper-container>
					</ClientOnly>
					<div v-if="slides.length > 1" class="factory-hero__controls">
						<button type="button" aria-label="Предыдущий слайд" @click="prev">
							<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
								<path d="M11.7071 5.29289C11.3166 4.90237 10.6834 4.90237 10.2929 5.29289L4.29289 11.2929C4.10536 11.4804 4 11.7348 4 12C4 12.2652 4.10536 12.5196 4.29289 12.7071L10.2929 18.7071C10.6834 19.0976 11.3166 19.0976 11.7071 18.7071C12.0976 18.3166 12.0976 17.6834 11.7071 17.2929L7.41421 13L19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11L7.41421 11L11.7071 6.70711C12.0976 6.31658 12.0976 5.68342 11.7071 5.29289Z" fill="currentColor"/>
							</svg>
						</button>
						<svg class="factory-hero__timer" viewBox="0 0 44 44" aria-hidden="true">
							<circle cx="22" cy="22" r="22" fill="rgba(255, 255, 255, 0.92)" />
							<circle class="factory-hero__timer-track" cx="22" cy="22" r="16" pathLength="100" />
							<circle
								class="factory-hero__timer-value"
								cx="22"
								cy="22"
								r="16"
								pathLength="100"
								:style="{ strokeDashoffset: timerOffset }"
							/>
						</svg>
						<button type="button" aria-label="Следующий слайд" @click="next">
							<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
								<path d="M12.2929 5.29289C12.6834 4.90237 13.3166 4.90237 13.7071 5.29289L19.7071 11.2929C19.8946 11.4804 20 11.7348 20 12C20 12.2652 19.8946 12.5196 19.7071 12.7071L13.7071 18.7071C13.3166 19.0976 12.6834 19.0976 12.2929 18.7071C11.9024 18.3166 11.9024 17.6834 12.2929 17.2929L16.5858 13H5C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11H16.5858L12.2929 6.70711C11.9024 6.31658 11.9024 5.68342 12.2929 5.29289Z" fill="currentColor"/>
							</svg>
						</button>
					</div>
				</div>
			</div>
		</div>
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

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const hero = computed(() => props.hero || {})

const titleHtml = computed(() => String(hero.value.title || '')
	.split(/\n+/)
	.map((line) => line.trim())
	.filter(Boolean)
	.map((line) => (/<\s*span/i.test(line) ? line : `<i>${line}</i>`))
	.join(''))

const SLIDE_MS = 5000

const slides = computed(() => {
	const image = hero.value.image
	const list = Array.isArray(image) ? image : (image ? [image] : [])
	return list
		.map((item) => ({
			src: newsImage(strapiUrl, item),
			alt: item?.alternativeText || 'Производство ККС',
		}))
		.filter((item) => item.src)
})

const heroSwiper = ref(null)
const timerLeft = ref(1)
const timerOffset = computed(() => (1 - timerLeft.value) * 100)

function bootSwiper(el) {
	if (!el) return
	const loop = slides.value.length > 1
	Object.assign(el, {
		slidesPerView: 1,
		speed: 700,
		loop,
		watchOverflow: true,
		autoplay: loop
			? { delay: SLIDE_MS, disableOnInteraction: false }
			: false,
	})
	el.initialize()
	el.swiper?.on('autoplayTimeLeft', (_swiper, _time, percentage) => {
		timerLeft.value = percentage
	})
}

onMounted(async () => {
	await nextTick()
	bootSwiper(heroSwiper.value)
})

function prev() {
	heroSwiper.value?.swiper?.slidePrev()
}

function next() {
	heroSwiper.value?.swiper?.slideNext()
}
</script>
