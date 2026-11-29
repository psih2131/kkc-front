<template>
	<section class="product-hero" :class="{ 'product-hero--wide': data.wide, 'product-hero--lg': data.large }">
		<div class="product-hero__decor" aria-hidden="true">
			<div class="product-hero__line product-hero__line--top"></div>
			<div class="product-hero__line product-hero__line--mid"></div>
			<div class="product-hero__rail" style="--x: 165px"></div>
			<div class="product-hero__rail" style="--x: 1180px"></div>
			<div class="product-hero__rail" style="--x: 1680px"></div>
			<i class="product-hero__dot" style="--x: 165px; --y: 0"></i>
			<i class="product-hero__dot" style="--x: 1180px; --y: 0"></i>
			<i class="product-hero__dot" style="--x: 1680px; --y: 0"></i>
			<i class="product-hero__dot" style="--x: 1180px; --y: 81px"></i>
			<i class="product-hero__dot" style="--x: 165px; --y: 100%"></i>
			<i class="product-hero__dot" style="--x: 1180px; --y: 100%"></i>
			<i class="product-hero__dot" style="--x: 1680px; --y: 100%"></i>
		</div>
		<div class="container product-hero__grid">
			<div class="product-hero__copy">
				<h1>
					<span>{{ data.lines[0] }}</span>
					<span class="product-hero__accent">{{ data.lines[1] }}</span>
					<span>{{ data.lines[2] }}</span>
				</h1>
				<p>{{ data.text }}</p>
				<div class="product-hero__actions">
					<a class="product-btn" href="#contacts">
						Оставить заявку
						<UiIcon name="arrow-up" :size="24" />
					</a>
					<a class="product-btn product-btn--dark" href="#contacts">
						Скачать каталог
						<UiIcon name="download" :size="23" />
					</a>
				</div>
			</div>

			<div class="product-hero__stage">
				<p class="product-hero__name">{{ data.name }} <b v-if="data.mark">{{ data.mark }}</b></p>
				<ClientOnly>
					<swiper-container ref="heroSwiper" class="product-hero__swiper" :init="false">
						<swiper-slide v-for="(slide, index) in data.slides" :key="index">
							<img :src="slide" :alt="data.imageAlt">
						</swiper-slide>
					</swiper-container>
				</ClientOnly>
				<div class="product-hero__thumbs">
					<button
						v-for="(slide, index) in data.slides"
						:key="index"
						type="button"
						:class="{ 'is-active': active === index }"
						:aria-label="`Слайд ${index + 1}`"
						@click="go(index)"
					>
						<img :src="slide" alt="">
					</button>
					<button class="product-hero__next" type="button" aria-label="Следующий слайд" @click="next">
						<UiIcon name="arrow-right" :size="24" />
					</button>
				</div>
			</div>
		</div>

		<nav class="product-hero__index" aria-label="Разделы страницы">
			<a v-for="tab in data.tabs" :key="tab.num" :class="`is-${tab.tone}`" :href="tab.href">
				<span>{{ tab.label }}</span>
				<b>{{ tab.num }}</b>
			</a>
		</nav>
	</section>
</template>

<script setup>
defineProps({
	data: { type: Object, required: true },
})

const heroSwiper = ref(null)
const active = ref(0)

function go(index) {
	heroSwiper.value?.swiper?.slideToLoop(index)
}

function next() {
	heroSwiper.value?.swiper?.slideNext()
}

onMounted(async () => {
	await nextTick()
	const el = heroSwiper.value
	if (!el) return
	Object.assign(el, {
		slidesPerView: 1,
		speed: 500,
		loop: true,
	})
	el.initialize()
	el.swiper?.on('slideChange', () => {
		active.value = el.swiper.realIndex
	})
})
</script>
