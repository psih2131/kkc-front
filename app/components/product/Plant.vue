<template>
	<section v-if="section" class="product-plant" id="production">
		<div class="product-plant__line" aria-hidden="true"></div>
		<div class="product-plant__line product-plant__line--bottom" aria-hidden="true"></div>
		<div class="product-plant__rail" aria-hidden="true"></div>
		<i class="product-plant__dot product-plant__dot--rail" style="--y: 0" aria-hidden="true"></i>
		<i class="product-plant__dot product-plant__dot--rail product-plant__dot--bottom" style="--y: 100%" aria-hidden="true"></i>
		<i class="product-plant__dot" style="--x: 1730px" aria-hidden="true"></i>
		<i class="product-plant__dot" style="--x: 1785px" aria-hidden="true"></i>
		<i class="product-plant__dot" style="--x: 1838px" aria-hidden="true"></i>
		<div class="container">
			<div class="product-plant__layout">
				<div class="product-plant__head">
					<h2>{{ section.title_sec }}</h2>
					<div class="product-plant__split" aria-hidden="true"></div>
					<p>{{ section.text }}</p>
					<div class="product-plant__action">
						<CutBtn text="Получить консультацию" @click="modal.openModal('consultation')" />
					</div>
				</div>

				<div v-if="shots.length" class="product-plant__slider">
					<ClientOnly>
						<swiper-container ref="plantSwiper" class="product-plant__swiper" :init="false">
							<swiper-slide v-for="item in shots" :key="item.id">
								<NuxtLink class="product-plant__card" :to="item.to">
									<img v-if="item.image" :src="item.image" :alt="item.alt">
									<span class="product-plant__caption">{{ item.title }}</span>
									<span v-if="item.to" class="product-plant__plus" aria-hidden="true">
										<UiIcon name="plus" :size="24" />
									</span>
								</NuxtLink>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>
					<div v-if="shots.length > 1" class="product-plant__controls">
						<button
							type="button"
							class="product-plant__nav product-plant__nav--prev"
							aria-label="Предыдущее фото"
							@click="prev"
						>
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
								<path d="M11.7071 5.29289C11.3166 4.90237 10.6834 4.90237 10.2929 5.29289L4.29289 11.2929C4.10536 11.4804 4 11.7348 4 12C4 12.2652 4.10536 12.5196 4.29289 12.7071L10.2929 18.7071C10.6834 19.0976 11.3166 19.0976 11.7071 18.7071C12.0976 18.3166 12.0976 17.6834 11.7071 17.2929L7.41421 13L19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11L7.41421 11L11.7071 6.70711C12.0976 6.31658 12.0976 5.68342 11.7071 5.29289Z" fill="currentColor"/>
							</svg>
						</button>
						<div class="product-plant__segments" aria-hidden="true">
							<i
								v-for="(item, index) in shots"
								:key="item.id"
								:class="{ 'is-active': activeIndex === index }"
							/>
						</div>
						<button
							type="button"
							class="product-plant__nav product-plant__nav--next"
							aria-label="Следующее фото"
							@click="next"
						>
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
								<path d="M12.2929 5.29289C12.6834 4.90237 13.3166 4.90237 13.7071 5.29289L19.7071 11.2929C19.8946 11.4804 20 11.7348 20 12C20 12.2652 19.8946 12.5196 19.7071 12.7071L13.7071 18.7071C13.3166 19.0976 12.6834 19.0976 12.2929 18.7071C11.9024 18.3166 11.9024 17.6834 12.2929 17.2929L16.5858 13L5 13C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11L16.5858 11L12.2929 6.70711C11.9024 6.31658 11.9024 5.68342 12.2929 5.29289Z" fill="currentColor"/>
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

const modal = useModalStore()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/product-plant-sec-component', {
	baseURL: strapiUrl,
	key: 'product-plant-sec-component',
	query: {
		'populate[product_plant_item][populate]': '*',
	},
})

const section = computed(() => data.value?.data)
const shots = computed(() => (section.value?.product_plant_item || []).map(item => ({
	id: item.id,
	title: item.title,
	to: item.link,
	image: newsImage(strapiUrl, item.img),
	alt: item.img?.alternativeText || item.title,
})))

const plantSwiper = ref(null)
const activeIndex = ref(0)

function prev() {
	plantSwiper.value?.swiper?.slidePrev()
}

function next() {
	plantSwiper.value?.swiper?.slideNext()
}

onMounted(async () => {
	await nextTick()
	const el = plantSwiper.value
	if (!el) return
	Object.assign(el, {
		slidesPerView: 1,
		spaceBetween: 16,
		speed: 600,
		breakpoints: {
			751: { slidesPerView: 2, spaceBetween: 16 },
			981: { slidesPerView: 3, spaceBetween: 16 },
		},
	})
	el.initialize()

	const swiper = el.swiper
	if (!swiper) return
	activeIndex.value = swiper.activeIndex
	swiper.on('slideChange', () => {
		activeIndex.value = swiper.activeIndex
	})
})
</script>
