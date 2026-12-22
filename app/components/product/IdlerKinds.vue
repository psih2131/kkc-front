<template>
	<section class="idler-kinds" id="kinds">
		<div class="idler-kinds__line idler-kinds__line--top" aria-hidden="true"></div>
		<div class="idler-kinds__rail" aria-hidden="true"></div>
		<i class="idler-kinds__dot" aria-hidden="true"></i>
		<i class="idler-kinds__dot idler-kinds__dot--bottom" aria-hidden="true"></i>
		<div class="container">
			<div class="idler-kinds__layout">
				<div class="idler-kinds__intro">
					<div class="idler-kinds__wrapper">
						<h2>{{ data.title }}</h2>
						<p>{{ data.text }}</p>
					</div>
					
					<div class="idler-kinds__intro-btn-wrapper">
						<ProductBtn text="Получить консультацию" icon="arrow-up" @click="modal.openModal('consultation')" />
					</div>
					
				</div>
				<div v-if="data.items.length" class="idler-kinds__slider">
					<ClientOnly>
						<swiper-container ref="kindSwiper" class="idler-kinds__swiper" :init="false">
							<swiper-slide v-for="item in data.items" :key="item.id">
								<div class="idler-kinds__board">
									<article class="idler-kinds__shot">
										<h3>{{ item.title }}</h3>
										<span>{{ item.num }}</span>
										<img v-if="item.image" :src="item.image" :alt="item.alt">
									</article>
									<article class="idler-kinds__about">
										<h3>Про роликоопору</h3>
										<UiIcon name="plus" :size="24" />
										<p>{{ item.text }}</p>
										<div v-if="item.metrics.length" class="idler-kinds__meta">
											<p v-for="metric in item.metrics" :key="metric.id">
												<span>{{ metric.title }}</span> <b>{{ metric.value }}</b>
											</p>
										</div>
									</article>
								</div>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>
					<div v-if="data.items.length > 1" class="idler-kinds__nav">
						<button type="button" class="idler-kinds__nav-btn idler-kinds__nav-btn--prev" aria-label="Предыдущий вид" @click="prev">
							<UiIcon name="arrow-left" :size="20" />
						</button>
						<div class="idler-kinds__segments" aria-hidden="true">
							<i
								v-for="(item, index) in data.items"
								:key="item.id"
								:class="{ 'is-active': activeIndex === index }"
							/>
						</div>
						<button type="button" class="idler-kinds__nav-btn idler-kinds__nav-btn--next" aria-label="Следующий вид" @click="next">
							<UiIcon name="arrow-right" :size="20" />
						</button>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
const props = defineProps({
	data: { type: Object, required: true },
})

const modal = useModalStore()
const kindSwiper = ref(null)
const activeIndex = ref(0)

function prev() {
	kindSwiper.value?.swiper?.slidePrev()
}

function next() {
	kindSwiper.value?.swiper?.slideNext()
}

onMounted(async () => {
	await nextTick()
	const el = kindSwiper.value
	if (!el) return
	Object.assign(el, {
		slidesPerView: 1,
		speed: 600,
		loop: props.data.items.length > 1,
	})
	el.initialize()

	const swiper = el.swiper
	if (!swiper) return
	activeIndex.value = swiper.realIndex
	swiper.on('slideChange', () => {
		activeIndex.value = swiper.realIndex
	})
})
</script>
