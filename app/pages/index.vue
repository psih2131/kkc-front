<template>
	<main class="home-page main">
		<HomeHeroSection />

		<HomeMissionSection />

		<HomeAboutSection />

		<HomeCycleSection />

		<HomeProductsSection />

		<PartnersSection />

		<PartsSection />

		<HomeFaqSection />

		<section class="news" id="news">
			<div class="container news__layout">
				<h2 class="news__title">Новости нашей компании</h2>
				<CutLink class="news__cta" text="Смотреть все новости" to="/news" />

				<div class="news__slider">
					<ClientOnly>
						<swiper-container ref="newsSwiper" class="news__swiper" :init="false">
							<swiper-slide v-for="item in news" :key="item.slug">
								<HomeNewsCard
									:title="item.title"
									:text="item.text"
									:image="item.image"
									:to="item.to"
									tag="СРО"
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
import news1 from '~/assets/images/news/post-1.jpg'
import news2 from '~/assets/images/news/post-2.jpg'
import news3 from '~/assets/images/news/post-3.jpg'

const news = [
	{
		slug: 'novostrojki-moskvy',
		title: 'Когда требуется обучение по международным перевозкам и СПК',
		text: 'Размышляя над проблемой, автор приводит слова старого мастера о том, что истинное ремесло требует терпения.',
		image: news1,
		to: '/news/novostrojki-moskvy',
	},
	{
		slug: 'obuchenie-spk-2',
		title: 'Когда требуется обучение по международным перевозкам и СПК',
		text: 'Размышляя над проблемой, автор приводит слова старого мастера о том, что истинное ремесло требует терпения.',
		image: news2,
		to: '/news/obuchenie-spk-2',
	},
	{
		slug: 'obuchenie-spk-3',
		title: 'Когда требуется обучение по международным перевозкам и СПК',
		text: 'Размышляя над проблемой, автор приводит слова старого мастера о том, что истинное ремесло требует терпения.',
		image: news3,
		to: '/news/obuchenie-spk-3',
	},
]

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
</script>
