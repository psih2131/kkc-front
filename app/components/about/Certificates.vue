<template>
	<section class="about-certs" id="certificates">
		<div class="container">
			<div class="about-certs__head">
				<h2>Сертификаты и лицензии</h2>
				<div class="about-certs__count">
					<p><b>12</b> сертификатов соотвествия</p>
					<p><b>22</b> лицензии на производство</p>
				</div>
			</div>
		</div>

		<div class="container about-certs__row">
			<ClientOnly>
				<swiper-container ref="certSwiper" class="about-certs__swiper" :init="false">
					<swiper-slide v-for="(item, index) in certSlides" :key="`${item.num}-${index}`">
						<a
							class="about-cert"
							:href="item.image"
							@click.prevent="openCertificate(index % certificates.length)"
						>
							<span class="about-cert__num">{{ item.num }}</span>
							<span class="about-cert__title">{{ item.title }}</span>
							<img :src="item.image" :alt="item.title">
							<span class="about-cert__zoom">
								<span>
									<UiIcon name="search" :size="24" />
								</span>
							</span>
						</a>
					</swiper-slide>
				</swiper-container>
			</ClientOnly>

			<div class="about-certs__nav">
				<button
					type="button"
					class="about-certs__nav-btn about-certs__nav-btn--prev"
					aria-label="Предыдущий сертификат"
					@click="prevCert"
				>
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
						<path d="M11.7071 5.29289C11.3166 4.90237 10.6834 4.90237 10.2929 5.29289L4.29289 11.2929C4.10536 11.4804 4 11.7348 4 12C4 12.2652 4.10536 12.5196 4.29289 12.7071L10.2929 18.7071C10.6834 19.0976 11.3166 19.0976 11.7071 18.7071C12.0976 18.3166 12.0976 17.6834 11.7071 17.2929L7.41421 13L19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11L7.41421 11L11.7071 6.70711C12.0976 6.31658 12.0976 5.68342 11.7071 5.29289Z" fill="currentColor"/>
					</svg>
				</button>
				<div class="about-certs__segments" aria-hidden="true">
					<i
						v-for="(item, index) in certificates"
						:key="item.num"
						:class="{ 'is-active': activeIndex === index }"
					/>
				</div>
				<button
					type="button"
					class="about-certs__nav-btn about-certs__nav-btn--next"
					aria-label="Следующий сертификат"
					@click="nextCert"
				>
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
						<path d="M12.2929 5.29289C12.6834 4.90237 13.3166 4.90237 13.7071 5.29289L19.7071 11.2929C19.8946 11.4804 20 11.7348 20 12C20 12.2652 19.8946 12.5196 19.7071 12.7071L13.7071 18.7071C13.3166 19.0976 12.6834 19.0976 12.2929 18.7071C11.9024 18.3166 11.9024 17.6834 12.2929 17.2929L16.5858 13L5 13C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11L16.5858 11L12.2929 6.70711C11.9024 6.31658 11.9024 5.68342 12.2929 5.29289Z" fill="currentColor"/>
					</svg>
				</button>
			</div>
		</div>
	</section>
</template>

<script setup>
import sr1 from '~/assets/images/secteficats/sr1.jpg'
import sr2 from '~/assets/images/secteficats/sr2.jpg'
import sr3 from '~/assets/images/secteficats/sr3.jpg'
import sr4 from '~/assets/images/secteficats/sr4.jpg'
import sr5 from '~/assets/images/secteficats/sr5.jpg'

const certificates = [
	{ num: '001', title: 'Сертификат соответствия', image: sr1 },
	{ num: '002', title: 'Лицензия на производство', image: sr2 },
	{ num: '003', title: 'ГОСТ 25015 ЕМ-5', image: sr3 },
	{ num: '004', title: 'Сертификат соответствия', image: sr4 },
	{ num: '005', title: 'Сертификат соответствия', image: sr5 },
]

const certSlides = computed(() => [...certificates, ...certificates])
const certSwiper = ref(null)
const activeIndex = ref(0)

function prevCert() {
	certSwiper.value?.swiper?.slidePrev()
}

function nextCert() {
	certSwiper.value?.swiper?.slideNext()
}

async function openCertificate(index) {
	const { Fancybox } = await import('@fancyapps/ui/dist/fancybox/')
	await import('@fancyapps/ui/dist/fancybox/fancybox.css')
	Fancybox.show(
		certificates.map(item => ({ src: item.image, caption: item.title })),
		{ startIndex: index },
	)
}

onMounted(async () => {
	await nextTick()
	const el = certSwiper.value
	if (!el) return
	Object.assign(el, {
		slidesPerView: 2,
		spaceBetween: 8,
		speed: 600,
		loop: true,
		breakpoints: {
			751: { slidesPerView: 2, spaceBetween: 10 },
			981: { slidesPerView: 3, spaceBetween: 12 },
			1251: { slidesPerView: 4, spaceBetween: 12 },
			1481: { slidesPerView: 5, spaceBetween: 10 },
		},
	})
	el.initialize()

	const swiper = el.swiper
	if (!swiper) return
	const count = certificates.length || 1
	activeIndex.value = swiper.realIndex % count
	swiper.on('slideChange', () => {
		activeIndex.value = swiper.realIndex % count
	})
})
</script>
