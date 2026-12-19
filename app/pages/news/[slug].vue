<template>
	<main v-if="post" class="main">
		<article class="news-post">
			<div class="news-post__line" aria-hidden="true"></div>
			<div class="container">
				<p class="news-catalog__crumb news-post__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					<NuxtLink to="/news">Новости</NuxtLink> -
					<span class="news-post__crumb-current news-post__crumb-current--full">{{ post.title }}</span>
					<span class="news-post__crumb-current news-post__crumb-current--short">{{ shortTitle }}</span>
				</p>

				<p v-if="publishedLabel" class="news-post__date">{{ publishedLabel }}</p>
				<h1>{{ post.title }}</h1>
				<p v-if="post.small_descriotion" class="news-post__lead">{{ post.small_descriotion }}</p>

				<figure v-if="coverSrc" class="news-post__cover">
					<img :src="coverSrc" :alt="post.preview_image?.alternativeText || post.title">
				</figure>

				<MarkdownText v-if="post.text" class="news-post__content" :text="post.text" />

				<div v-if="post.news_categories?.length" class="news-post__tags">
					<NuxtLink
						v-for="tag in post.news_categories"
						:key="tag.id || tag.slug"
						class="news-post__tag"
						:to="`/news/category/${tag.slug}`"
					>
						{{ tag.title }}
					</NuxtLink>
				</div>

				<div class="news-post__back">
					<ProductBtn text="Вернуться ко всем постам" to="/news" />
				</div>
			</div>
		</article>

		<section v-if="related.length" class="news-related">
			<div class="container">
				<h2>Похожие новости</h2>
				<div class="news-related__slider">
					<ClientOnly>
						<swiper-container ref="relatedSwiper" class="news-related__swiper" :init="false">
							<swiper-slide v-for="item in related" :key="item.slug">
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
import newsFallback from '~/assets/images/news/post-1.jpg'
import { mapNewsCard, newsImage, newsPublishedLabel } from '~/utils/news'

const route = useRoute()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')
const slug = computed(() => String(route.params.slug || ''))

const { data: newsData } = await useFetch('/api/news', {
	baseURL: strapiUrl,
	key: computed(() => `news-post-${slug.value}`),
	query: computed(() => ({
		'filters[slug][$eq]': slug.value,
		'populate[preview_image]': true,
		'populate[news_categories]': true,
		'populate[news][populate][0]': 'preview_image',
		'populate[news][populate][1]': 'news_categories',
		'populate[recommended_news][populate][0]': 'preview_image',
		'populate[recommended_news][populate][1]': 'news_categories',
	})),
})

const { data: latestData } = await useFetch('/api/news', {
	baseURL: strapiUrl,
	key: 'news-related-latest',
	query: {
		sort: 'updatedAt:desc',
		'pagination[pageSize]': 4,
		'populate[preview_image]': true,
		'populate[news_categories]': true,
	},
})

const post = computed(() => newsData.value?.data?.[0] || null)

function ensurePost() {
	if (newsData.value && !post.value) {
		throw createError({ statusCode: 404, statusMessage: 'Новость не найдена', fatal: true })
	}
}

ensurePost()
watch(post, ensurePost)

const publishedLabel = computed(() => newsPublishedLabel(post.value?.publishedAt || post.value?.updatedAt))
const coverSrc = computed(() => newsImage(strapiUrl, post.value?.preview_image, ''))

const related = computed(() => {
	const current = post.value
	if (!current) return []

	const picked = current.news?.length ? current.news : current.recommended_news
	const source = Array.isArray(picked) && picked.length
		? picked
		: (latestData.value?.data || []).filter((item) => item.slug !== current.slug).slice(0, 3)

	return source
		.map((item) => mapNewsCard(item, strapiUrl, newsFallback))
		.filter(Boolean)
})

const relatedSwiper = ref(null)
const relatedIndex = ref(0)

const shortTitle = computed(() => {
	const title = post.value?.title || ''
	return title.length > 25 ? `${title.slice(0, 25)}...` : title
})

function bootSwiper(el) {
	if (!el || el.swiper) return
	Object.assign(el, {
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
	el.initialize()
	if (el.swiper) {
		relatedIndex.value = el.swiper.activeIndex
		el.swiper.on('slideChange', () => {
			relatedIndex.value = el.swiper.activeIndex
		})
	}
}

async function refreshSwiper() {
	await nextTick()
	const el = relatedSwiper.value
	if (!el) return
	if (el.swiper) {
		el.swiper.update()
		el.swiper.slideTo(0, 0)
		relatedIndex.value = 0
		return
	}
	bootSwiper(el)
}

onMounted(refreshSwiper)
watch(slug, refreshSwiper)

function relatedPrev() {
	relatedSwiper.value?.swiper?.slidePrev()
}

function relatedNext() {
	relatedSwiper.value?.swiper?.slideNext()
}

useSeoMeta({
	title: () => post.value ? `${post.value.title} — Новости ККС` : 'Новости ККС',
	description: () => post.value?.small_descriotion || post.value?.title || '',
})
</script>
