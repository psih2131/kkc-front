<template>
	<main class="about-page">
		<section class="about-hero">
			<div class="about-hero__decor" aria-hidden="true">
				<div class="about-hero__line"></div>
				<div class="about-hero__rail" style="--x: 165px"></div>
				<div class="about-hero__rail" style="--x: 1730px"></div>
				<div class="about-hero__rail" style="--x: 1785px"></div>
				<div class="about-hero__rail" style="--x: 1838px"></div>
				<i class="about-hero__dot" style="--x: 165px; --y: 0"></i>
				<i class="about-hero__dot" style="--x: 1730px; --y: 0"></i>
				<i class="about-hero__dot" style="--x: 1785px; --y: 0"></i>
				<i class="about-hero__dot" style="--x: 1838px; --y: 0"></i>
				<i class="about-hero__dot" style="--x: 165px; --y: 100%"></i>
				<i class="about-hero__dot" style="--x: 1730px; --y: 100%"></i>
				<i class="about-hero__dot" style="--x: 1785px; --y: 100%"></i>
				<i class="about-hero__dot" style="--x: 1838px; --y: 100%"></i>
			</div>
			<div class="container about-hero__layout">
				<div class="about-hero__copy">
					<h1>
						<span>О компании</span>
						Калужские конвеерные
						<i>системы</i>
					</h1>
					<p>
						Роликоопоры обеспечивают правильное положение конвейерной ленты, равномерное распределение нагрузки и стабильное перемещение материала. Надёжная конструкция снижает провисание ленты, способствует её устойчивому движению и помогает сократить износ оборудования и затраты на обслуживание даже при интенсивной эксплуатации.
					</p>
					<a class="product-btn" href="#contacts">
						Оставить заявку
						<UiIcon name="arrow-up" :size="24" />
					</a>
				</div>
				<div class="about-hero__stage">
					<img :src="hero" alt="Производство ККС">
				</div>
			</div>
		</section>

		<section class="about-stats">
			<div class="about-stats__line" aria-hidden="true"></div>
			<i class="about-stats__dot about-stats__dot--top" aria-hidden="true"></i>
			<i class="about-stats__dot about-stats__dot--bottom" aria-hidden="true"></i>
			<div class="container">
				<ul>
					<li v-for="item in stats" :key="item.label" :class="{ 'is-accent': item.accent }">
						<b>{{ item.value }}</b>
						<span>{{ item.label }}</span>
					</li>
				</ul>
			</div>
		</section>

		<section class="about-story">
			<div class="container about-story__layout">
				<img :src="team" alt="Команда ККС">
				<div>
					<h2>Мы динамично развиваемся и идем в ногу со временем</h2>
					<p>Успешная работа с 1997 года позволила нам наработать мощный производственный потенциал и создать прочную базу для выпуска качественной продукции, востребованной рынком. Мы гордимся тем, что смогли существенно снизить себестоимость продукции за счет оптимизации технологических процессов и закупок комплектующих напрямую у производителей.</p>
					<p>С 2013 года планомерно развиваются отношения с зарубежными партнёрами. Налажено совместное производство мотор-редукторов с китайскими производителями. Наша продукция полностью соответствует международному стандарту качества ISO 9001, который в 2011 году был введён на нашем предприятии. Постоянно участвуем в отраслевых международных выставках в России и странах ЕС. Растут объемы выпуска, расширяются производственные площади, обновляется станочный парк.</p>
					<p>На предприятии работают настоящие профессионалы своего дела — опытный инженерно-технический персонал и квалифицированные рабочие кадры. Специалисты регулярно стажируются у европейских коллег, перенимая новейшие достижения для внедрения в производство.</p>
				</div>
			</div>
		</section>

		<AboutStructure :data="structure" />

		<HomePartnersSection />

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
					<button type="button" aria-label="Предыдущий сертификат" @click="prevCert">
						<UiIcon name="arrow-left" :size="20" />
					</button>
					<button type="button" aria-label="Следующий сертификат" @click="nextCert">
						<UiIcon name="arrow-right" :size="20" />
					</button>
				</div>
			</div>
		</section>

		<HomeContactsSection />
	</main>
</template>

<script setup>
import hero from '~/assets/images/about-page/hero.jpg'
import team from '~/assets/images/about-page/team.jpg'
import st1 from '~/assets/images/about-page/st1.jpg'
import st2 from '~/assets/images/about-page/st2.jpg'
import st3 from '~/assets/images/about-page/st3.jpg'
import st4 from '~/assets/images/about-page/st4.jpg'
import st5 from '~/assets/images/about-page/st5.jpg'
import st6 from '~/assets/images/about-page/st6.jpg'
import sr1 from '~/assets/images/secteficats/sr1.jpg'
import sr2 from '~/assets/images/secteficats/sr2.jpg'
import sr3 from '~/assets/images/secteficats/sr3.jpg'
import sr4 from '~/assets/images/secteficats/sr4.jpg'
import sr5 from '~/assets/images/secteficats/sr5.jpg'

useSeoMeta({
	title: 'О компании — Калужские конвеерные системы',
	description: 'Калужские конвейерные системы: 30 лет на рынке, собственное производство, сертификаты и лицензии.',
})

const stats = [
	{ value: '30 лет', label: 'На рынке' },
	{ value: '7', label: 'Цехов', accent: true },
	{ value: '>150', label: 'Сотрудников' },
	{ value: '1000+', label: 'Реализованных проектов', accent: true },
	{ value: '120', label: 'Партнеров' },
]

const structure = {
	logo: true,
	title: 'Структура предприятия',
	text: 'Успешная работа с 1997 года позволила нам наработать мощный производственный потенциал и создать прочную базу для выпуска качественной продукции, востребованной рынком. Мы гордимся тем, что смогли существенно снизить себестоимость продукции за счет оптимизации технологических процессов и закупок комплектующих напрямую у производителей. С 2013 года планомерно развиваются отношения с зарубежными партнёрами. Налажено совместное производство мотор-редукторов с китайскими производителями. Наша продукция полностью соответствует международному стандарту качества ISO 9001, который в 2011 году был введён на нашем предприятии. Постоянно участвуем в отраслевых международных выставках в России и странах ЕС. Растут объемы выпуска, расширяются производственные площади, обновляется станочный парк.',
	button: { href: '/production', label: 'Экскурсия по производству' },
	items: [
		{ id: 'sales', label: 'Отдел Продаж', photos: [st1, st2] },
		{ id: 'design', label: 'Конструкторский Отдел', photos: [st3, st4] },
		{ id: 'plant', label: 'Отдел Прозводства', photos: [st5, st6] },
	],
}

const certificates = [
	{ num: '001', title: 'Сертификат соответствия', image: sr1 },
	{ num: '002', title: 'Лицензия на производство', image: sr2 },
	{ num: '003', title: 'ГОСТ 25015 ЕМ-5', image: sr3 },
	{ num: '004', title: 'Сертификат соответствия', image: sr4 },
	{ num: '005', title: 'Сертификат соответствия', image: sr5 },
]

const certSlides = computed(() => [...certificates, ...certificates])
const certSwiper = ref(null)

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
		slidesPerView: 'auto',
		spaceBetween: 10,
		speed: 600,
		loop: true,
	})
	el.initialize()
})
</script>
