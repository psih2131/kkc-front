<template>
	<section class="product-types" id="types">
		<div class="product-types__line product-types__line--top" aria-hidden="true"></div>
		<div class="product-types__rail" aria-hidden="true"></div>
		<i class="product-types__dot" style="--x: 190px; --y: 0" aria-hidden="true"></i>
		<i class="product-types__dot" style="--x: 190px; --y: 100%" aria-hidden="true"></i>
		<i class="product-types__dot" style="--x: 1730px; --y: 100%" aria-hidden="true"></i>
		<i class="product-types__dot" style="--x: 1785px; --y: 100%" aria-hidden="true"></i>
		<i class="product-types__dot" style="--x: 1838px; --y: 100%" aria-hidden="true"></i>
		<div class="container">
			<div class="product-types__layout">
				<div class="product-types__intro">
					<h2>{{ data.title }}</h2>
					<p v-html="data.text"></p>
					<a class="product-btn" href="#contacts">
						Получить консультацию
						<UiIcon name="arrow-up" :size="24" />
					</a>
				</div>

				<ClientOnly>
					<swiper-container ref="typeSwiper" class="product-types__swiper" :init="false">
						<swiper-slide v-for="(item, index) in slides" :key="`${item.num}-${index}`">
							<article class="product-type">
								<div class="product-type__card">
									<span class="product-type__num">{{ item.num }}</span>
									<h3>{{ item.title }}</h3>
									<img :src="item.image" :alt="item.alt">
								</div>
								<p class="product-type__meta">{{ item.meta }}</p>
							</article>
						</swiper-slide>
					</swiper-container>
				</ClientOnly>
			</div>
		</div>
		<div class="product-types__nav">
			<button type="button" aria-label="Предыдущий вид" @click="prev">
				<UiIcon name="arrow-left" :size="20" />
			</button>
			<button type="button" aria-label="Следующий вид" @click="next">
				<UiIcon name="arrow-right" :size="20" />
			</button>
		</div>
		<div class="product-types__line product-types__line--bottom" aria-hidden="true"></div>
	</section>
</template>

<script setup>
const props = defineProps({
	data: { type: Object, required: true },
})

const slides = computed(() => [...props.data.items, ...props.data.items])
const typeSwiper = ref(null)

function prev() {
	typeSwiper.value?.swiper?.slidePrev()
}

function next() {
	typeSwiper.value?.swiper?.slideNext()
}

onMounted(async () => {
	await nextTick()
	const el = typeSwiper.value
	if (!el) return
	Object.assign(el, {
		slidesPerView: 3,
		spaceBetween: 20,
		speed: 600,
		loop: true,
	})
	el.initialize()
})
</script>
