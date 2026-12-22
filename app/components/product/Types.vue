<template>
	<section class="product-types" id="types">
		<div class="product-types__line product-types__line--top" aria-hidden="true"></div>
		<div class="product-types__rail" aria-hidden="true"></div>
		<div class="product-types__rail product-types__rail--extra" aria-hidden="true"></div>
		<i class="product-types__dot product-types__dot--extra" aria-hidden="true"></i>
		<div class="product-types__rail product-types__rail--right" aria-hidden="true"></div>
		<i class="product-types__dot product-types__dot--rail" style="--y: 0" aria-hidden="true"></i>
		<i class="product-types__dot product-types__dot--rail" style="--y: 100%" aria-hidden="true"></i>
		<i class="product-types__dot product-types__dot--rail-right" style="--y: 0" aria-hidden="true"></i>
		<i class="product-types__dot product-types__dot--rail-right" style="--y: 100%" aria-hidden="true"></i>
		<i class="product-types__dot" style="--x: 1730px; --y: 100%" aria-hidden="true"></i>
		<i class="product-types__dot" style="--x: 1785px; --y: 100%" aria-hidden="true"></i>
		<i class="product-types__dot" style="--x: 1838px; --y: 100%" aria-hidden="true"></i>
		<div class="container">
			<div class="product-types__layout">
				<div class="product-types__intro">
					<div v-if="data.title || data.text" class="product-types__intro-text-wrapper">
						<h2 v-if="data.title">{{ data.title }}</h2>
						<p v-if="data.text" v-html="data.text"></p>
					</div>
					
					<div class="product-types__intro-btn-wrapper">
						<CutBtn text="Получить консультацию" @click="modal.openModal('consultation')" />
					</div>
					
				</div>
				<div v-if="data.items.length" class="product-types__slider-wrapper">
					<ClientOnly>
						<swiper-container ref="typeSwiper" class="product-types__swiper" :init="false">
							<swiper-slide v-for="(item, index) in slides" :key="`${item.num}-${index}`">
								<article class="product-type">
									<div class="product-type__card">
										<span class="product-type__num">{{ item.num }}</span>
										<h3>{{ item.title }}</h3>
										<div v-if="item.image" class="product-type__media">
											<img :src="item.image" :alt="item.alt">
										</div>
									</div>
									<p class="product-type__meta">{{ item.meta }}</p>
								</article>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>
					<div class="product-types__nav">
						<button
							type="button"
							class="product-types__nav-btn product-types__nav-btn--prev"
							aria-label="Предыдущий вид"
							@click="prev"
						>
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
								<path d="M11.7071 5.29289C11.3166 4.90237 10.6834 4.90237 10.2929 5.29289L4.29289 11.2929C4.10536 11.4804 4 11.7348 4 12C4 12.2652 4.10536 12.5196 4.29289 12.7071L10.2929 18.7071C10.6834 19.0976 11.3166 19.0976 11.7071 18.7071C12.0976 18.3166 12.0976 17.6834 11.7071 17.2929L7.41421 13L19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11L7.41421 11L11.7071 6.70711C12.0976 6.31658 12.0976 5.68342 11.7071 5.29289Z" fill="currentColor"/>
							</svg>
						</button>
						<div class="product-types__segments" aria-hidden="true">
							<i
								v-for="(item, index) in data.items"
								:key="item.num"
								:class="{ 'is-active': activeIndex === index }"
							/>
						</div>
						<button
							type="button"
							class="product-types__nav-btn product-types__nav-btn--next"
							aria-label="Следующий вид"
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
		<div class="product-types__line product-types__line--bottom" aria-hidden="true"></div>
	</section>
</template>

<script setup>
const props = defineProps({
	data: { type: Object, required: true },
})

const modal = useModalStore()

const slides = computed(() => [...props.data.items, ...props.data.items])
const typeSwiper = ref(null)
const activeIndex = ref(0)

function prev() {
	typeSwiper.value?.swiper?.slidePrev()
}

function next() {
	typeSwiper.value?.swiper?.slideNext()
}

function syncMetaHeight() {
	const root = typeSwiper.value
	if (!root) return
	const blocks = [...root.querySelectorAll('.product-type__meta')]
	if (!blocks.length) return
	blocks.forEach((block) => {
		block.style.height = 'auto'
	})
	const max = Math.max(...blocks.map((block) => block.offsetHeight))
	blocks.forEach((block) => {
		block.style.height = `${max}px`
	})
}

onMounted(async () => {
	await nextTick()
	const el = typeSwiper.value
	if (!el) return
	Object.assign(el, {
		slidesPerView: 1,
		spaceBetween: 16,
		speed: 600,
		loop: true,
		breakpoints: {
			751: {
				slidesPerView: 3,
				spaceBetween: 16,
			},
			981: {
				slidesPerView: 2,
				spaceBetween: 16,
			},
			1251: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
		},
	})
	el.initialize()
	syncMetaHeight()

	const swiper = el.swiper
	if (!swiper) return
	const count = props.data.items.length || 1
	activeIndex.value = swiper.realIndex % count
	swiper.on('slideChange', () => {
		activeIndex.value = swiper.realIndex % count
	})
})
</script>
