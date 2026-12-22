<template>
	<section class="product-hero" :class="{ 'product-hero--wide': data.wide, 'product-hero--lg': data.large }">
		<div class="product-hero__decor" aria-hidden="true">
			<div class="product-hero__line product-hero__line--top"></div>
			<div class="product-hero__line product-hero__line--mid"></div>
			<div class="product-hero__line product-hero__line--bottom"></div>
			<div class="product-hero__rail product-hero__rail--165"></div>
			<div class="product-hero__rail product-hero__rail--1180"></div>
			<div class="product-hero__rail product-hero__rail--1680"></div>
			<i class="product-hero__dot product-hero__dot--165-top"></i>
			<i class="product-hero__dot product-hero__dot--1180-top"></i>
			<i class="product-hero__dot product-hero__dot--1680-top"></i>
			<i class="product-hero__dot product-hero__dot--1180-mid"></i>
			<i class="product-hero__dot product-hero__dot--165-bottom"></i>
			<i class="product-hero__dot product-hero__dot--1180-bottom"></i>
			<i class="product-hero__dot product-hero__dot--1680-bottom"></i>
		</div>
		<div class="container product-hero__grid">
			<div class="product-hero__copy">
				<h1 v-if="data.lines">
					<span>{{ data.lines[0] }}</span>
					<span class="product-hero__accent">{{ data.lines[1] }}</span>
					<span>{{ data.lines[2] }}</span>
				</h1>
				<h1 v-else v-html="data.title"></h1>
				<p>{{ data.text }}</p>
				<div class="product-hero__actions">
					<CutBtn v-if="actions.request" :text="actions.request" @click="modal.openModal('consultation')" />
					<DownloadBtn
						v-if="actions.download && actions.href"
						:text="actions.download"
						:href="actions.href"
						:download="actions.filename || true"
					/>
				</div>
			</div>

			<div class="product-hero__stage">
				<p v-if="data.name" class="product-hero__name">{{ data.name }} <b v-if="data.mark">{{ data.mark }}</b></p>
				<p v-else class="product-hero__name" v-html="data.sliderTitle"></p>
				<ClientOnly v-if="data.slides.length">
					<swiper-container ref="heroSwiper" class="product-hero__swiper" :init="false">
						<swiper-slide v-for="(slide, index) in data.slides" :key="index">
							<div class="product-hero__media">
								<img :src="slide.src || slide" :alt="slide.alt || data.imageAlt">
							</div>
						</swiper-slide>
					</swiper-container>
				</ClientOnly>
				<div v-if="data.slides.length > 1" class="product-hero__thumbs">
					<div class="product-hero__thumbs-list">
						<button
							v-for="(slide, index) in data.slides"
							:key="index"
							type="button"
							:class="{ 'is-active': active === index }"
							:aria-label="`Слайд ${index + 1}`"
							@click="go(index)"
						>
							<span class="product-hero__thumb">
								<img :src="slide.src || slide" alt="">
							</span>
						</button>
					</div>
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
import catalogFile from '~/assets/images/products/rolik/characteristik-img.png'

const props = defineProps({
	data: { type: Object, required: true },
})

const actions = computed(() => props.data.actions ?? {
	request: 'Оставить заявку',
	download: 'Скачать каталог',
	href: catalogFile,
	filename: 'katalog-rolik.png',
})

const modal = useModalStore()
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
		loop: props.data.slides.length > 1,
	})
	el.initialize()
	el.swiper?.on('slideChange', () => {
		active.value = el.swiper.realIndex
	})
})
</script>
