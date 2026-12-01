<template>
	<main class="home-page main">
		<HomeHeroSection />

		<HomeMissionSection />

		<section class="about" id="about">
			<div class="about__decor" aria-hidden="true">
				<div class="about__line about__line--top"></div>
				<div class="about__line about__line--bottom"></div>
				<div class="about__rail" style="--x: 1052px; --h: 123px; --top: 0"></div>
				<div class="about__rail" style="--x: 1058px; --h: 120px; --top: auto"></div>
				<div class="about__rail" style="--x: 1735px"></div>
				<div class="about__rail" style="--x: 1790px"></div>
				<div class="about__rail" style="--x: 1843px"></div>
				<i class="about__dot" style="--x: 1052px; --y: 0"></i>
				<i class="about__dot" style="--x: 1058px; --y: 100%"></i>
				<i class="about__dot" style="--x: 1735px; --y: 0"></i>
				<i class="about__dot" style="--x: 1790px; --y: 0"></i>
				<i class="about__dot" style="--x: 1843px; --y: 0"></i>
				<i class="about__dot" style="--x: 1735px; --y: 100%"></i>
				<i class="about__dot" style="--x: 1790px; --y: 100%"></i>
				<i class="about__dot" style="--x: 1843px; --y: 100%"></i>
			</div>
			<div class="container about__grid">
				<div class="about__copy">
					<h2>Производим конвейерное оборудование для крупнейших предприятий России и СНГ</h2>
					<div class="about__rule"></div>
					<p>Наши производственные мощности позволяют реализовывать проекты любой сложности для предприятий горнодобывающей и перерабатывающей промышленности.</p>
					<div class="about__stats">
						<div class="about__stat about__stat--red">
							<b>11000 м²</b>
							<span>Площадь производственных мощьностей</span>
						</div>
						<div class="about__stat">
							<b>1000+</b>
							<span>Реализованных проектов</span>
						</div>
					</div>
				</div>
				<div class="about__photos">
					<img class="about__photo about__photo--main" src="~/assets/images/home-about-1.jpg" alt="Производственный цех">
					<div class="about__side">
						<ol class="about__steps">
							<li><b>01</b> Разработка тех решений</li>
							<li><b>02</b> Производство всех компонентов</li>
							<li><b>03</b> Сборка и отгрузка продукции</li>
							<li><b>04</b> Ремонт и обслуживание</li>
						</ol>
						<div class="about__shot">
							<div class="about__bridge"></div>
							<img class="about__photo about__photo--side" src="~/assets/images/home-about-2.jpg" alt="Конвейер на карьере">
							<span class="about__next" aria-hidden="true"><UiIcon name="arrow-right" :size="22" /></span>
						</div>
					</div>
				</div>
			</div>
		</section>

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
