<template>
	<main class="home-page main">
		<HomeHeroSection :hero="home?.home_hero_sec || {}" />

		<HomeMissionSection :mission="home?.mission_sec || {}" />

		<HomeAboutSection :about="home?.hero_about_sec || {}" />

		<HomeCycleSection :section="home?.home_cycle_sec || {}" />

		<HomeProductsSection :section="home?.products_sec || {}" />

		<PartnersSection />

		<PartsSection />

		<HomeFaqSection :section="home?.home_faq_sec || {}" />

		<section class="news" id="news">
			<div class="container news__layout">
				<h2 class="news__title">{{ newsTitle }}</h2>
				<CutLink class="news__cta" text="Смотреть все новости" to="/news" />

				<div class="news__slider">
					<ClientOnly>
						<swiper-container ref="newsSwiper" class="news__swiper" :init="false">
							<swiper-slide v-for="item in news" :key="item.slug">
								<HomeNewsCard
									:title="item.title"
									:text="item.text"
									:image="item.image"
									:tag="item.tag"
									:to="item.to"
								/>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>

					<div class="news__controls">
						<button
							type="button"
							class="news__nav news__nav--prev"
							aria-label="Предыдущая новость"
							@click="newsPrev"
						>
							<UiIcon name="arrow-left" :size="20" />
						</button>
						<div class="news__segments" aria-hidden="true">
							<i
								v-for="(item, index) in news"
								:key="item.slug"
								:class="{ 'is-active': newsIndex === index }"
							/>
						</div>
						<button
							type="button"
							class="news__nav news__nav--next"
							aria-label="Следующая новость"
							@click="newsNext"
						>
							<UiIcon name="arrow-right" :size="20" />
						</button>
					</div>
				</div>
			</div>
		</section>

		<ContactsSection />
	</main>
</template>

<script setup>
import newsFallback from '~/assets/images/news/post-1.jpg'
import { mapNewsCard } from '~/utils/news'

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data: homeData } = await useFetch('/api/home-page', {
	baseURL: strapiUrl,
	key: 'home-page',
	query: {
		'populate[Seo][populate]': '*',
		'populate[home_hero_sec][populate]': '*',
		'populate[mission_sec][populate]': '*',
		'populate[hero_about_sec][populate]': '*',
		'populate[home_cycle_sec][populate][cycle_slider][populate]': '*',
		'populate[products_sec][populate][prod_slider_items][populate]': '*',
		'populate[home_faq_sec][populate]': '*',
		'populate[home_news_sec][populate][news_slider][populate]': '*',
	},
})

const home = computed(() => homeData.value?.data || null)
const newsSection = computed(() => home.value?.home_news_sec || {})
const newsTitle = computed(() => newsSection.value.title || 'Новости нашей компании')

const news = computed(() => (newsSection.value.news_slider || [])
	.map((item) => mapNewsCard(item, strapiUrl, newsFallback))
	.filter(Boolean))

const newsSwiper = ref(null)
const newsIndex = ref(0)

function bootSwiper(el, options) {
	if (!el) return
	Object.assign(el, options)
	el.initialize()
}

onMounted(async () => {
	await nextTick()

	bootSwiper(newsSwiper.value, {
		slidesPerView: 1,
		spaceBetween: 16,
		speed: 600,
		watchOverflow: true,
		breakpoints: {
			601: {
				slidesPerView: 2,
				spaceBetween: 16,
			},
			981: {
				slidesPerView: 3,
				spaceBetween: 21,
			},
		},
	})

	const newsEl = newsSwiper.value
	if (newsEl?.swiper) {
		newsIndex.value = newsEl.swiper.activeIndex
		newsEl.swiper.on('slideChange', () => {
			newsIndex.value = newsEl.swiper.activeIndex
		})
	}
})

function newsPrev() {
	newsSwiper.value?.swiper?.slidePrev()
}
function newsNext() {
	newsSwiper.value?.swiper?.slideNext()
}

useSeoMeta(useStrapiSeo(home))
</script>
