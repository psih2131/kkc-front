<template>
	<main class="about-page main">
		<section class="about-hero">
			<div class="about-hero__decor" aria-hidden="true">
				<div class="about-hero__line"></div>
				<div class="about-hero__rail about-hero__rail--165"></div>
				<div class="about-hero__rail about-hero__rail--1730"></div>
				<div class="about-hero__rail about-hero__rail--1785"></div>
				<div class="about-hero__rail about-hero__rail--1838"></div>
				<i class="about-hero__dot about-hero__dot--165"></i>
				<i class="about-hero__dot about-hero__dot--1730"></i>
				<i class="about-hero__dot about-hero__dot--1785"></i>
				<i class="about-hero__dot about-hero__dot--1838"></i>
				<i class="about-hero__dot about-hero__dot--165 about-hero__dot--bottom"></i>
				<i class="about-hero__dot about-hero__dot--1730 about-hero__dot--bottom"></i>
				<i class="about-hero__dot about-hero__dot--1785 about-hero__dot--bottom"></i>
				<i class="about-hero__dot about-hero__dot--1838 about-hero__dot--bottom"></i>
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
					<ProductBtn text="Оставить заявку" icon="arrow-up" @click="modal.openModal('consultation')" />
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

		<PartnersSection />

		<AboutCertificates />

		<ContactsSection />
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

const modal = useModalStore()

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
	paragraphs: [
		'Успешная работа с 1997 года позволила нам наработать мощный производственный потенциал и создать прочную базу для выпуска качественной продукции, востребованной рынком. Мы гордимся тем, что смогли существенно снизить себестоимость продукции за счет оптимизации технологических процессов и закупок комплектующих напрямую у производителей.',
		'С 2013 года планомерно развиваются отношения с зарубежными партнёрами. Налажено совместное производство мотор-редукторов с китайскими производителями. Наша продукция полностью соответствует международному стандарту качества ISO 9001, который в 2011 году был введён на нашем предприятии. Постоянно участвуем в отраслевых международных выставках в России и странах ЕС. Растут объемы выпуска, расширяются производственные площади, обновляется станочный парк.',
	],
	button: { href: '/production', label: 'Экскурсия по производству' },
	items: [
		{ id: 'sales', label: 'Отдел Продаж', photos: [st1, st2] },
		{ id: 'design', label: 'Конструкторский Отдел', photos: [st3, st4] },
		{ id: 'plant', label: 'Отдел Производства', photos: [st5, st6] },
	],
}

</script>
