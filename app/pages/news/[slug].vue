<template>
	<main class="main">
		<article class="news-post">
			<div class="news-post__line" aria-hidden="true"></div>
			<div class="container">
				<p class="news-catalog__crumb news-post__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					<NuxtLink to="/news">Новости</NuxtLink> -
					<span class="news-post__crumb-current news-post__crumb-current--full">{{ post.title }}</span>
					<span class="news-post__crumb-current news-post__crumb-current--short">{{ shortTitle }}</span>
				</p>

				<p class="news-post__date">{{ post.date }}</p>
				<h1>{{ post.title }}</h1>
				<p class="news-post__lead">{{ post.lead }}</p>

				<figure class="news-post__cover">
					<img :src="post.cover" :alt="post.title">
				</figure>

				<div class="news-post__content">
					<h2>Как правильно выбрать новостройку: советы для будущих владельцев</h2>
					<p>
						Самым верным решение при выборе новостройки является обращение к брокеру по недвижимости. При работе с профессионалам, Ваш выбор квартиры в новостройке окажется приятным занятием и вы сможете подобрать лучший вариант как для жизни, так и для инвестирования.
					</p>

					<h3>Преимущества работы с брокером:</h3>
					<ul>
						<li>Вам не нужно самостоятельно искать что-то подходящее среди сотен новостроек страны, брокер сам пришлет вам наилучшие варианты под ваш запрос</li>
						<li>Брокер может договориться о получении скидок от застройщика.</li>
						<li>Вы не работаете с перекупами, брокер помогает подобрать квартиру, но сделка происходит между покупателем и застройщиком.</li>
						<li>
							Самое главное.
							<b>Брокер</b> не берет с покупателя <b>НИКАКИХ</b> денег. За работу брокеру оплачивает застройщик, но никак не покупатель.
						</li>
						<li>С брокером недвижимости квартиры дешевле, тк брокерам доступны спец предложения на покупку квартир</li>
					</ul>

					<p>
						Выбор новостройки — важный и ответственный шаг. От того, насколько правильно вы сделаете свой выбор, зависит ваше будущее комфортное проживание. Чтобы не ошибиться и сделать правильный выбор, следует учесть множество важных аспектов.
					</p>

					<h2>Топ 5 Новостроек Москвы на 2023 год</h2>
					<p>
						Описание: Жилой комплекс «Бадаевский» на Кутузовском проспекте представляет собой уникальное место для жизни, которое получило широкое признание как на местном, так и на международном уровне. Этот проект, разработанный швейцарским архитектурным бюро Herzog &amp; de Meuron, стал первым московским проектом в категории «Жилищное строительство», победившим на World Architecture Festival. Ответственный за разработку проекта — девелопер Capital Group.
					</p>

					<h3>Преимущества работы с брокером:</h3>
					<ul>
						<li>Вам не нужно самостоятельно искать что-то подходящее среди сотен новостроек страны, брокер сам пришлет вам наилучшие варианты под ваш запрос</li>
						<li>Брокер может договориться о получении скидок от застройщика.</li>
						<li>Вы не работаете с перекупами, брокер помогает подобрать квартиру, но сделка происходит между покупателем и застройщиком.</li>
						<li>
							Самое главное.
							<b>Брокер</b> не берет с покупателя <b>НИКАКИХ</b> денег. За работу брокеру оплачивает застройщик, но никак не покупатель.
						</li>
						<li>С брокером недвижимости квартиры дешевле, тк брокерам доступны спец предложения на покупку квартир</li>
					</ul>

					<p>
						Выбор новостройки — важный и ответственный шаг. От того, насколько правильно вы сделаете свой выбор, зависит ваше будущее комфортное проживание. Чтобы не ошибиться и сделать правильный выбор, следует учесть множество важных аспектов.
					</p>
				</div>

				<div class="news-post__tags">
					<NuxtLink
						v-for="tag in post.tags"
						:key="tag"
						class="news-post__tag"
						:to="tagLink(tag)"
					>
						{{ tag }}
					</NuxtLink>
				</div>

				<div class="news-post__back">
					<ProductBtn text="Вернуться ко всем постам" to="/news" />
				</div>
			</div>
		</article>

		<section class="news-related">
			<div class="container">
				<h2>Похожие новости</h2>
				<div class="news-related__slider">
					<ClientOnly>
						<swiper-container ref="relatedSwiper" class="news-related__swiper" :init="false">
							<swiper-slide v-for="item in related" :key="item.slug">
								<HomeNewsCard
									:title="item.cardTitle"
									:text="item.excerpt"
									:image="item.image"
									:tag="item.tag"
									:to="`/news/${item.slug}`"
								/>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>

					<div class="news-related__controls">
						<button
							type="button"
							class="news-related__nav news-related__nav--prev"
							aria-label="Предыдущая новость"
							@click="relatedPrev"
						>
							<UiIcon name="arrow-left" :size="20" />
						</button>
						<div class="news-related__segments" aria-hidden="true">
							<i
								v-for="(item, index) in related"
								:key="item.slug"
								:class="{ 'is-active': relatedIndex === index }"
							/>
						</div>
						<button
							type="button"
							class="news-related__nav news-related__nav--next"
							aria-label="Следующая новость"
							@click="relatedNext"
						>
							<UiIcon name="arrow-right" :size="20" />
						</button>
					</div>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup>
import { getPostBySlug, getRelatedPosts, newsCategories } from '~/data/news'

const route = useRoute()
const post = getPostBySlug(String(route.params.slug))

if (!post) {
	throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

const related = getRelatedPosts(post.slug)
const relatedSwiper = ref(null)
const relatedIndex = ref(0)

const shortTitle = computed(() => {
	const title = post.title || ''
	return title.length > 25 ? `${title.slice(0, 25)}...` : title
})

function tagLink(label) {
	const found = newsCategories.find(item => item.label === label)
	return found ? `/news/category/${found.slug}` : '/news'
}

function bootSwiper(el, options) {
	if (!el) return
	Object.assign(el, options)
	el.initialize()
}

onMounted(async () => {
	await nextTick()

	bootSwiper(relatedSwiper.value, {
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

	const el = relatedSwiper.value
	if (el?.swiper) {
		relatedIndex.value = el.swiper.activeIndex
		el.swiper.on('slideChange', () => {
			relatedIndex.value = el.swiper.activeIndex
		})
	}
})

function relatedPrev() {
	relatedSwiper.value?.swiper?.slidePrev()
}

function relatedNext() {
	relatedSwiper.value?.swiper?.slideNext()
}

useSeoMeta({
	title: `${post.title} — Новости ККС`,
	description: post.lead,
})
</script>
