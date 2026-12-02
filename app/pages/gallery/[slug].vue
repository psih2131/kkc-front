<template>
	<main class="gallery-page main">
		<section class="gallery-album">
			<div class="gallery-album__line" aria-hidden="true"></div>
			<div class="container">
				<p class="gallery-album__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					<NuxtLink to="/gallery">Галерея</NuxtLink> -
					{{ category.title }}
				</p>
				<div class="gallery-album__head">
					<h1>{{ category.title }} <span>({{ category.photos.length }})</span></h1>
					<ProductBtn text="Все категории" to="/gallery" />
				</div>

				<Fancybox>
					<div class="gallery-album__grid">
						<a
							v-for="(photo, index) in visiblePhotos"
							:key="`photo-${index}`"
							class="gallery-album__item"
							data-fancybox="gallery-album"
							:href="photo"
							:data-caption="`${category.title} — ${index + 1}`"
						>
							<img :src="photo" :alt="`${category.title} ${index + 1}`">
							<span class="gallery-album__shade" aria-hidden="true"></span>
							<span class="gallery-album__expand">
								<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
									<path d="M17 2C16.4477 2 16 2.44772 16 3C16 3.55228 16.4477 4 17 4L18.5858 4L14.2929 8.29289C13.9024 8.68342 13.9024 9.31658 14.2929 9.70711C14.6834 10.0976 15.3166 10.0976 15.7071 9.70711L20 5.41422L20 7.00001C20 7.55229 20.4477 8 21 8C21.5523 8 22 7.55229 22 7L22 3C22 2.44772 21.5523 2 21 2H17ZM4 18.5858L4 17C4 16.4477 3.55228 16 3 16C2.44771 16 2 16.4477 2 17L2 21C2 21.5523 2.44772 22 3 22H7C7.55228 22 8 21.5523 8 21C8 20.4477 7.55229 20 7 20H5.41421L9.70711 15.7071C10.0976 15.3166 10.0976 14.6834 9.70711 14.2929C9.31658 13.9024 8.68342 13.9024 8.29289 14.2929L4 18.5858Z" fill="white"/>
								</svg>
							</span>
							<span class="gallery-album__loupe" aria-hidden="true">
								<UiIcon name="search" :size="24" />
							</span>
						</a>
					</div>
				</Fancybox>

				<div v-if="hasMore" class="gallery-album__more">
					<CutBtn text="Загрузить ещё" @click="loadMore" />
				</div>
			</div>
		</section>

		<section class="gallery-cats gallery-cats--album">
			<div class="container">
				<div class="gallery-cats__head">
					<div class="gallery-cats__head-wrapper">
						<h2>Другие категории</h2>
						<span class="gallery-cats__split" aria-hidden="true"></span>
						<p>
							Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.
						</p>
					</div>
				</div>

				<div class="gallery-cats__slider">
					<ClientOnly>
						<swiper-container ref="catsSwiper" class="gallery-cats__swiper" :init="false">
							<swiper-slide v-for="item in otherCategories" :key="item.slug">
								<NuxtLink
									class="gallery-cats__card"
									:to="`/gallery/${item.slug}`"
								>
									<img :src="item.image" :alt="item.title">
									<span class="gallery-cats__caption">{{ item.title }}</span>
									<span class="gallery-cats__add">
										<UiIcon name="arrow-up" :size="24" />
									</span>
								</NuxtLink>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>

					<div class="gallery-cats__controls">
						<button
							type="button"
							class="gallery-cats__nav gallery-cats__nav--prev"
							aria-label="Предыдущая категория"
							@click="catsPrev"
						>
							<UiIcon name="arrow-left" :size="20" />
						</button>
						<div class="gallery-cats__segments" aria-hidden="true">
							<i
								v-for="(item, index) in otherCategories"
								:key="item.slug"
								:class="{ 'is-active': catsIndex === index }"
							/>
						</div>
						<button
							type="button"
							class="gallery-cats__nav gallery-cats__nav--next"
							aria-label="Следующая категория"
							@click="catsNext"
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
import { galleryCategories, getGalleryCategory } from '~/data/gallery'

const route = useRoute()
const category = computed(() => getGalleryCategory(String(route.params.slug)))

if (!category.value) {
	throw createError({ statusCode: 404, statusMessage: 'Category not found' })
}

const pageSize = 8
const visibleCount = ref(pageSize)
const visiblePhotos = computed(() => category.value.photos.slice(0, visibleCount.value))
const hasMore = computed(() => visibleCount.value < category.value.photos.length)

function loadMore() {
	visibleCount.value = Math.min(visibleCount.value + 4, category.value.photos.length)
}

const otherCategories = computed(() =>
	galleryCategories.filter(item => item.slug !== category.value.slug),
)

const catsSwiper = ref(null)
const catsIndex = ref(0)

function bootCatsSwiper() {
	const el = catsSwiper.value
	if (!el) return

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
				spaceBetween: 10,
			},
		},
	})
	el.initialize()

	const swiper = el.swiper
	if (!swiper) return

	catsIndex.value = swiper.activeIndex
	swiper.on('slideChange', () => {
		catsIndex.value = swiper.activeIndex
	})
}

function catsPrev() {
	catsSwiper.value?.swiper?.slidePrev()
}

function catsNext() {
	catsSwiper.value?.swiper?.slideNext()
}

watch(() => route.params.slug, () => {
	visibleCount.value = pageSize
	catsIndex.value = 0
	nextTick(() => {
		catsSwiper.value?.swiper?.slideTo(0)
		catsSwiper.value?.swiper?.update()
	})
})

onMounted(async () => {
	await nextTick()
	bootCatsSwiper()
})

useSeoMeta({
	title: () => `${category.value.title} — Галерея ККС`,
	description: () => `Фотографии категории ${category.value.title}`,
})
</script>
