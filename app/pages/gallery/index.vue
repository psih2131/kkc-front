<template>
	<main class="gallery-page main">
		<section class="gallery-hero">
			<div class="gallery-hero__line" aria-hidden="true"></div>
			<div class="container gallery-hero__head">
				<h1>{{ heroTitle }}</h1>
				<div class="gallery-hero__tools">
					<button type="button" class="gallery-hero__nav gallery-hero__nav--prev" aria-label="Назад" @click="prev">
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M11.7071 5.29289C11.3166 4.90237 10.6834 4.90237 10.2929 5.29289L4.29289 11.2929C4.10536 11.4804 4 11.7348 4 12C4 12.2652 4.10536 12.5196 4.29289 12.7071L10.2929 18.7071C10.6834 19.0976 11.3166 19.0976 11.7071 18.7071C12.0976 18.3166 12.0976 17.6834 11.7071 17.2929L7.41421 13L19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11L7.41421 11L11.7071 6.70711C12.0976 6.31658 12.0976 5.68342 11.7071 5.29289Z" fill="currentColor"/>
						</svg>
					</button>
					<p class="gallery-hero__count">
						<b>{{ slideIndex }}</b>/{{ slides.length }} фотографий
					</p>
					<button type="button" class="gallery-hero__nav gallery-hero__nav--next" aria-label="Вперёд" @click="next">
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M12.2929 5.29289C12.6834 4.90237 13.3166 4.90237 13.7071 5.29289L19.7071 11.2929C19.8946 11.4804 20 11.7348 20 12C20 12.2652 19.8946 12.5196 19.7071 12.7071L13.7071 18.7071C13.3166 19.0976 12.6834 19.0976 12.2929 18.7071C11.9024 18.3166 11.9024 17.6834 12.2929 17.2929L16.5858 13L5 13C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11L16.5858 11L12.2929 6.70711C11.9024 6.31658 11.9024 5.68342 12.2929 5.29289Z" fill="currentColor"/>
						</svg>
					</button>
				</div>
			</div>

			<div class="container">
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
											<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
											<path d="M17 2C16.4477 2 16 2.44772 16 3C16 3.55228 16.4477 4 17 4L18.5858 4L14.2929 8.29289C13.9024 8.68342 13.9024 9.31658 14.2929 9.70711C14.6834 10.0976 15.3166 10.0976 15.7071 9.70711L20 5.41422L20 7.00001C20 7.55229 20.4477 8 21 8C21.5523 8 22 7.55229 22 7L22 3C22 2.44772 21.5523 2 21 2H17ZM4 18.5858L4 17C4 16.4477 3.55228 16 3 16C2.44771 16 2 16.4477 2 17L2 21C2 21.5523 2.44772 22 3 22H7C7.55228 22 8 21.5523 8 21C8 20.4477 7.55229 20 7 20H5.41421L9.70711 15.7071C10.0976 15.3166 10.0976 14.6834 9.70711 14.2929C9.31658 13.9024 8.68342 13.9024 8.29289 14.2929L4 18.5858Z" fill="white"/>
											</svg>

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
			</div>
		</section>

		<section class="gallery-cats">
			<div class="container">
				<div class="gallery-cats__head">

					<div class="gallery-cats__head-wrapper">
						<h2>Наша продукция</h2>
						<!-- <span class="gallery-cats__split" aria-hidden="true"></span>
						<p>
							Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.
						</p> -->
					</div>
					
					<ProductBtn text="Подробнее о компании" to="/about" icon="arrow-up" />
				</div>

				<div class="gallery-cats__grid">
					<NuxtLink
						v-for="item in categories"
						:key="item.slug"
						class="gallery-cats__card"
						:to="`/gallery/${item.slug}`"
					>
						<img v-if="item.image" :src="item.image" :alt="item.title">
						<span class="gallery-cats__caption">{{ item.title }}</span>
						<span class="gallery-cats__add">
							<UiIcon name="arrow-up" :size="24" />
						</span>
					</NuxtLink>
				</div>
			</div>
		</section>

		<ContactsSection />
	</main>
</template>

<script setup>
import { newsImage } from '~/utils/news'

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const galleryQuery = {
	populate: '*',
	'pagination[pageSize]': 100,
}

const { data: pageData } = await useFetch('/api/gallery-page', {
	baseURL: strapiUrl,
	key: 'gallery-page',
	query: {
		'populate[slider_photo][populate]': '*',
	},
})

const { data: galleriesData } = await useFetch('/api/galleries', {
	baseURL: strapiUrl,
	key: 'galleries',
	query: galleryQuery,
})

const page = computed(() => pageData.value?.data || null)
const heroTitle = computed(() => page.value?.top_slider_title || '')

const slides = computed(() => (page.value?.slider_photo || [])
	.map((item) => ({
		title: String(item.title || '').trim(),
		image: newsImage(strapiUrl, item.img),
	}))
	.filter((item) => item.image))

const categories = computed(() => (galleriesData.value?.data || [])
	.map((item) => ({
		slug: item.slug || item.documentId,
		title: item.title || '',
		image: newsImage(strapiUrl, item.images?.[0]),
	}))
	.filter((item) => item.slug && item.title))

const heroSwiper = ref(null)
const activeIndex = ref(0)
const slideIndex = computed(() => (slides.value.length ? activeIndex.value + 1 : 0))

function bootSwiper() {
	const el = heroSwiper.value
	if (!el) return

	Object.assign(el, {
		slidesPerView: 'auto',
		spaceBetween: 10,
		speed: 650,
		loop: slides.value.length > 1,
		breakpoints: {
			0: {
				slidesPerView: 1,
				spaceBetween: 8,
			},
			501: {
				slidesPerView: 2,
				spaceBetween: 8,
			},
			751: {
				slidesPerView: 'auto',
				spaceBetween: 10,
			},
		},
	})
	el.initialize()

	const swiper = el.swiper
	if (!swiper) return

	activeIndex.value = swiper.realIndex
	swiper.on('slideChange', () => {
		activeIndex.value = swiper.realIndex
	})
	requestAnimationFrame(() => swiper.update())
}

function prev() {
	heroSwiper.value?.swiper?.slidePrev()
}

function next() {
	heroSwiper.value?.swiper?.slideNext()
}

function onResize() {
	heroSwiper.value?.swiper?.update()
}

onMounted(async () => {
	await nextTick()
	bootSwiper()
	window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
	window.removeEventListener('resize', onResize)
})

useSeoMeta({
	title: 'Галерея — Калужские конвеерные системы',
	description: 'Фотогалерея производства и продукции ККС',
})
</script>
