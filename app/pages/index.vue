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

		<section class="cycle" id="production">
			<div class="cycle__rail" aria-hidden="true"></div>
			<div class="container">
				<div class="cycle__head">
					<p class="cycle__index">01</p>
					<h2><img class="cycle__mark" src="~/assets/images/text-logo.svg" alt="" width="87" height="34">Полный цикл<br>производства продукции</h2>
					<div class="cycle__aside">
						<p>Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.</p>
						<CutLink text="Подробнее о производстве" to="#production" />
					</div>
				</div>

				<ClientOnly>
					<swiper-container ref="cycleSwiper" class="cycle__swiper" :init="false">
						<swiper-slide
							v-for="(item, index) in cycle"
							:key="item.title"
							:style="{ width: index === cycleIndex ? '525px' : '289px' }"
						>
							<article class="cycle-card" :class="{ 'is-active': index === cycleIndex }">
								<img v-if="index === cycleIndex" :src="workshop" :alt="item.title">
								<p class="cycle-card__num">{{ item.num }}</p>
								<span class="cycle-card__mark" aria-hidden="true">
									<UiIcon name="develop" :size="23" />
								</span>
								<h3>{{ item.title }}</h3>
								<p v-if="index === cycleIndex" class="cycle-card__text">{{ cycleText }}</p>
								<svg v-if="index === cycleIndex" class="cycle-card__stroke" viewBox="0 0 525 615" preserveAspectRatio="none" aria-hidden="true">
									<path d="M20 0H505L525 20V595L505 615H20L0 595V20L20 0Z" />
								</svg>
							</article>
						</swiper-slide>
					</swiper-container>
				</ClientOnly>

				<div class="cycle__progress">
					<span>{{ cycleIndex + 1 }}/{{ cycle.length }}</span>
					<div class="cycle__track">
						<i :style="{ width: `${100 / cycle.length}%`, transform: `translateX(${cycleIndex * 100}%)` }"></i>
					</div>
				</div>
				<div class="cycle__nav">
					<button type="button" aria-label="Предыдущий цех" @click="cyclePrev"><UiIcon name="arrow-left" :size="20" /></button>
					<button type="button" aria-label="Следующий цех" @click="cycleNext"><UiIcon name="arrow-right" :size="20" /></button>
				</div>
			</div>
		</section>

		<section class="products" id="products">
			<div class="container">
				<div class="products__head">
					<h2>Виды изготавливаемых продукции</h2>
					<div class="products__split"></div>
					<p>Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.</p>
					<a class="cut-btn" href="#contacts">
						Получить консультацию
						<UiIcon name="arrow-up" :size="24" />
					</a>
				</div>
				<div class="products__row">
					<ClientOnly>
						<swiper-container ref="productSwiper" class="products__swiper" :init="false">
							<swiper-slide v-for="(item, index) in productSlides" :key="`${item.title}-${index}`">
								<NuxtLink class="product-card" :to="item.to">
									<div class="product-card__grid" aria-hidden="true"></div>
									<span class="product-card__line product-card__line--top"></span>
									<span class="product-card__line product-card__line--bottom"></span>
									<span class="product-card__line product-card__line--left"></span>
									<span class="product-card__line product-card__line--right"></span>
									<img :src="item.image" :alt="item.title">
									<div class="product-card__foot">
										<h3>{{ item.title }}</h3>
										<span class="product-card__go"><UiIcon name="arrow-up" :size="18" /></span>
									</div>
								</NuxtLink>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>
					<div class="products__nav">
						<button type="button" aria-label="Предыдущий товар" @click="productPrev"><UiIcon name="arrow-left" :size="20" /></button>
						<button type="button" aria-label="Следующий товар" @click="productNext"><UiIcon name="arrow-right" :size="20" /></button>
					</div>
				</div>
			</div>
		</section>

		<HomePartnersSection />
		
		<HomePartsSection />

		<section class="faq">
			<div class="container faq__grid">
				<div class="faq__intro">
					<h2>Частые вопросы</h2>
					<p>Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.</p>
					<a class="cut-btn" href="#contacts">
						Задать вопрос
						<UiIcon name="arrow-up" :size="24" />
					</a>
				</div>
				<div class="faq__list">
					<div class="faq__line"></div>
					<HomeFaqItem
						v-for="item in faq"
						:key="item.number"
						:number="item.number"
						:question="item.question"
						:answer="item.answer"
						:default-open="item.open"
					/>
				</div>
			</div>
		</section>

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
import roller from '~/assets/images/products/pr-cart-1.png'
import drum from '~/assets/images/products/pr-cart-2.png'
import idler from '~/assets/images/products/pr-cart-3.png'
import screw from '~/assets/images/products/pr-cart-4.png'
import workshop from '~/assets/images/depart-img-1.jpg'
import news1 from '~/assets/images/news/post-1.jpg'
import news2 from '~/assets/images/news/post-2.jpg'
import news3 from '~/assets/images/news/post-3.jpg'

const products = [
	{ title: 'Конвеерные ролики', image: roller, to: '/products/konveernye-roliki' },
	{ title: 'Конвеерные барабаны', image: drum, to: '/products/konveernye-barabany' },
	{ title: 'Роликоопоры', image: idler, to: '/products/rolikoopory' },
	{ title: 'Винтовые конвееры', image: screw, to: '/products/vintovye-konveery' },
]

const cycleText = 'Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.'

const cycle = [
	{ num: '01.', title: 'Конструкторский отдел' },
	{ num: '02.', title: 'Цех заготовки материалов' },
	{ num: '03.', title: 'Производственный цех' },
	{ num: '04.', title: 'Цех проверки качества' },
	{ num: '05.', title: 'Сборка и отгрузка' },
	{ num: '06.', title: 'Ремонт и обслуживание' },
]

const faq = [
	{
		number: '01',
		question: 'Как производится расчет стоимости заказа?',
		answer: 'ООО «Калужские конвейерные системы» — современное машиностроительное предприятие с более чем 30-летним опытом работы. Наши производственные мощности позволяют реализовывать проекты любой сложности для предприятий горнодобывающей и перерабатывающей промышленности.',
		open: true,
	},
	{
		number: '02',
		question: 'Работаете ли вы с НДС?',
		answer: 'Да, ООО «Калужские конвейерные системы» работает с НДС. Итоговая сумма фиксируется в коммерческом предложении до запуска заказа.',
		open: false,
	},
	{
		number: '03',
		question: 'Сколько занимает производство?',
		answer: 'Срок зависит от состава заказа и загрузки цехов. Типовые комплектующие отгружаем со склада, нестандартные позиции изготавливаем под площадку заказчика.',
		open: false,
	},
	{
		number: '04',
		question: 'Что входит в поставку?',
		answer: 'В поставку входят изготовленные узлы, комплект документации и, при необходимости, шефмонтаж и запуск на площадке.',
		open: false,
	},
	{
		number: '05',
		question: 'Можно ли заказать конвейер под свою площадку, а не типовой?',
		answer: 'Да. Конструкторский отдел разрабатывает решение под размеры, нагрузку и условия конкретной площадки.',
		open: false,
	},
	{
		number: '06',
		question: 'Можно ли заказать конвейер под свою площадку, а не типовой?',
		answer: 'Да. Собираем спецификацию под вашу трассу, а не только из типового каталога.',
		open: false,
	},
	{
		number: '07',
		question: 'Для каких производств делаете оборудование?',
		answer: 'Продукция KKC используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.',
		open: false,
	},
]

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

const productSlides = [...products, ...products]

const productSwiper = ref(null)
const cycleSwiper = ref(null)
const newsSwiper = ref(null)
const cycleIndex = ref(1)
const newsIndex = ref(0)

function bootSwiper(el, options) {
	if (!el) return
	Object.assign(el, options)
	el.initialize()
}

onMounted(async () => {
	await nextTick()
	bootSwiper(productSwiper.value, {
		slidesPerView: 1.15,
		spaceBetween: 12,
		speed: 600,
		loop: true,
		breakpoints: {
			760: { slidesPerView: 2, spaceBetween: 12 },
			1200: { slidesPerView: 3, spaceBetween: 8 },
			1460: { slidesPerView: 4, spaceBetween: 8 },
		},
	})

	bootSwiper(cycleSwiper.value, {
		slidesPerView: 'auto',
		spaceBetween: 16,
		speed: 650,
		watchOverflow: true,
	})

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

	await nextTick()
	cycleSwiper.value?.swiper?.update()
})

function productPrev() {
	productSwiper.value?.swiper?.slidePrev()
}
function productNext() {
	productSwiper.value?.swiper?.slideNext()
}
function newsPrev() {
	newsSwiper.value?.swiper?.slidePrev()
}
function newsNext() {
	newsSwiper.value?.swiper?.slideNext()
}
async function moveCycle(step) {
	const next = cycleIndex.value + step
	if (next < 0 || next >= cycle.length) return
	cycleIndex.value = next
	await nextTick()
	const swiper = cycleSwiper.value?.swiper
	if (!swiper) return
	swiper.update()
	swiper.slideTo(Math.max(0, next - 1), 650)
}
function cyclePrev() {
	moveCycle(-1)
}
function cycleNext() {
	moveCycle(1)
}
</script>
