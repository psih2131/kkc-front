<template>
	<section class="products" id="products">
		<div class="container">
			<div class="products__head">
				<div class="products__head-info">
					<h2>{{ section.title_section }}</h2>
					<div class="products__split"></div>
					<p>Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.</p>
				</div>

				<CutBtn text="Получить консультацию" @click="modal.openModal('consultation')" />
			</div>
			<div class="products__row">
				<ClientOnly>
					<swiper-container ref="productSwiper" class="products__swiper" :init="false">
						<swiper-slide v-for="(item, index) in productSlides" :key="`${item.id}-${index}`">
							<NuxtLink class="product-card" :to="item.to">
								<div class="product-card__grid" aria-hidden="true"></div>
								<span class="product-card__line product-card__line--top"></span>
								<span class="product-card__line product-card__line--bottom"></span>
								<span class="product-card__line product-card__line--left"></span>
								<span class="product-card__line product-card__line--right"></span>
								<img v-if="item.image" :src="item.image" :alt="item.title">
								<div class="product-card__foot">
									<h3>{{ item.title }}</h3>
									<span class="product-card__go"><UiIcon name="arrow-up" :size="18" /></span>
								</div>
							</NuxtLink>
						</swiper-slide>
					</swiper-container>
				</ClientOnly>

				<div class="products__nav">
					<button
						type="button"
						class="products__nav-btn products__nav-btn--prev"
						aria-label="Предыдущий товар"
						@click="productPrev"
					>
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M11.7071 5.29289C11.3166 4.90237 10.6834 4.90237 10.2929 5.29289L4.29289 11.2929C4.10536 11.4804 4 11.7348 4 12C4 12.2652 4.10536 12.5196 4.29289 12.7071L10.2929 18.7071C10.6834 19.0976 11.3166 19.0976 11.7071 18.7071C12.0976 18.3166 12.0976 17.6834 11.7071 17.2929L7.41421 13L19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11L7.41421 11L11.7071 6.70711C12.0976 6.31658 12.0976 5.68342 11.7071 5.29289Z" fill="currentColor"/>
						</svg>
					</button>

					<div class="products__segments" aria-hidden="true">
						<i
							v-for="(item, index) in products"
							:key="item.id"
							:class="{ 'is-active': productIndex === index }"
						/>
					</div>

					<button
						type="button"
						class="products__nav-btn products__nav-btn--next"
						aria-label="Следующий товар"
						@click="productNext"
					>
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M12.2929 5.29289C12.6834 4.90237 13.3166 4.90237 13.7071 5.29289L19.7071 11.2929C19.8946 11.4804 20 11.7348 20 12C20 12.2652 19.8946 12.5196 19.7071 12.7071L13.7071 18.7071C13.3166 19.0976 12.6834 19.0976 12.2929 18.7071C11.9024 18.3166 11.9024 17.6834 12.2929 17.2929L16.5858 13L5 13C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11L16.5858 11L12.2929 6.70711C11.9024 6.31658 11.9024 5.68342 12.2929 5.29289Z" fill="currentColor"/>
						</svg>
					</button>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import { newsImage } from '~/utils/news'

const props = defineProps({
	section: {
		type: Object,
		default: () => ({}),
	},
})

const modal = useModalStore()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const products = computed(() => (props.section.prod_slider_items || []).map((item, index) => ({
	id: item.id || index,
	title: item.title || '',
	image: newsImage(strapiUrl, item.image),
	to: item.link || '',
})))

const productSlides = computed(() => (products.value.length ? [...products.value, ...products.value] : []))
const productSwiper = ref(null)
const productIndex = ref(0)

onMounted(async () => {
	await nextTick()
	const el = productSwiper.value
	if (!el || !products.value.length) return
	Object.assign(el, {
		slidesPerView: 1,
		spaceBetween: 12,
		speed: 600,
		loop: products.value.length > 1,
		breakpoints: {
			601: { slidesPerView: 2, spaceBetween: 12 },
			981: { slidesPerView: 3, spaceBetween: 10 },
			1481: { slidesPerView: 4, spaceBetween: 8 },
		},
	})
	el.initialize()

	const swiper = el.swiper
	if (!swiper) return

	productIndex.value = swiper.realIndex % products.value.length
	swiper.on('slideChange', () => {
		productIndex.value = swiper.realIndex % products.value.length
	})
})

function productPrev() {
	productSwiper.value?.swiper?.slidePrev()
}

function productNext() {
	productSwiper.value?.swiper?.slideNext()
}
</script>
