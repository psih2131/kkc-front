<template>
	<main class="gallery-page">
		<section class="gallery-hero">
			<div class="gallery-hero__line" aria-hidden="true"></div>
			<div class="container gallery-hero__head">
				<h1>Наше производство</h1>
				<div class="gallery-hero__tools">
					<p class="gallery-hero__count">
						<b>{{ slideIndex }}/{{ slides.length }}</b> фотографий
					</p>
					<button type="button" class="gallery-hero__nav gallery-hero__nav--prev" aria-label="Назад" @click="prev">
						<UiIcon name="arrow-left" :size="24" />
					</button>
					<button type="button" class="gallery-hero__nav gallery-hero__nav--next" aria-label="Вперёд" @click="next">
						<UiIcon name="arrow-right" :size="24" />
					</button>
				</div>
			</div>

			<Fancybox>
				<div class="gallery-hero__slider">
					<ClientOnly>
						<swiper-container ref="heroSwiper" class="gallery-hero__swiper" :init="false">
							<swiper-slide
								v-for="(item, index) in slides"
								:key="`${item.title}-${index}`"
								class="gallery-hero__slide"
							>
								<a
									class="gallery-hero__card"
									data-fancybox="gallery-hero"
									:href="item.image"
									:data-caption="item.title"
								>
									<img :src="item.image" :alt="item.title">
									<span class="gallery-hero__shade" aria-hidden="true"></span>
									<span class="gallery-hero__caption">{{ item.title }}</span>
									<span class="gallery-hero__expand">
										<UiIcon name="expand" :size="24" />
									</span>
									<span class="gallery-hero__loupe" aria-hidden="true">
										<UiIcon name="search" :size="24" />
									</span>
								</a>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>
				</div>
			</Fancybox>
		</section>

		<section class="gallery-cats">
			<div class="container">
				<div class="gallery-cats__head">
					<h2>Наша продукция</h2>
					<span class="gallery-cats__split" aria-hidden="true"></span>
					<p>
						Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.
					</p>
					<NuxtLink class="product-btn" to="/about">
						Подробнее о компании
						<UiIcon name="arrow-up" :size="24" />
					</NuxtLink>
				</div>

				<div class="gallery-cats__grid">
					<NuxtLink
						v-for="item in categories"
						:key="item.slug"
						class="gallery-cats__card"
						:to="`/gallery/${item.slug}`"
					>
						<img :src="item.image" :alt="item.title">
						<span class="gallery-cats__caption">{{ item.title }}</span>
						<span class="gallery-cats__add">
							<UiIcon name="plus" :size="24" />
						</span>
					</NuxtLink>
				</div>
			</div>
		</section>

		<HomeContactsSection />
	</main>
</template>

<script setup>
import { galleryCategories, gallerySlides } from '~/data/gallery'

const slides = gallerySlides
const categories = galleryCategories

const heroSwiper = ref(null)
const activeIndex = ref(0)
const slideIndex = computed(() => activeIndex.value + 1)

function bootSwiper() {
	const el = heroSwiper.value
	if (!el) return

	Object.assign(el, {
		slidesPerView: 'auto',
		spaceBetween: 10,
		speed: 650,
		rewind: true,
	})
	el.initialize()

	const swiper = el.swiper
	if (!swiper) return

	activeIndex.value = swiper.activeIndex
	swiper.on('slideChange', () => {
		activeIndex.value = swiper.activeIndex
	})
	requestAnimationFrame(() => swiper.update())
}

function prev() {
	heroSwiper.value?.swiper?.slidePrev()
}

function next() {
	heroSwiper.value?.swiper?.slideNext()
}

onMounted(async () => {
	await nextTick()
	bootSwiper()
})

useSeoMeta({
	title: 'Галерея — Калужские конвеерные системы',
	description: 'Фотогалерея производства и продукции ККС',
})
</script>
