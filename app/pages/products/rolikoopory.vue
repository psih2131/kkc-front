<template>
	<main class="main role-roller-page">
		<ProductHero :data="hero" />
		<ProductTrust :data="trust" />
		<ProductSpecs :data="specs" />
		<ProductIdlerKinds />
		<PartsSection />
		<ProductPlant />
		<ContactsSection />
	</main>
</template>

<script setup>
import slide1 from '~/assets/images/products/opory/hero-1.png'
import slide2 from '~/assets/images/products/opory/hero-2.png'
import slide3 from '~/assets/images/products/opory/hero-3.png'
import slide4 from '~/assets/images/products/opory/hero-4.png'
import cutaway from '~/assets/images/products/opory/characteristik.png'

useSeoMeta({
	title: 'Конвейерные роликоопоры различных типов — ККС',
	description: 'Производим конвейерные роликоопоры. Диаметр роликов 51–159 мм, ширина ленты 500–1400 мм.',
})

const hero = {
	wide: true,
	lines: ['Производим', 'конвейерные роликоопоры', 'различных типов и исполнений'],
	text: 'Роликоопоры обеспечивают правильное положение конвейерной ленты, равномерное распределение нагрузки и стабильное перемещение материала. Надёжная конструкция снижает провисание ленты, способствует её устойчивому движению и помогает сократить износ оборудования и затраты на обслуживание даже при интенсивной эксплуатации.',
	name: 'Роликоопора',
	imageAlt: 'Роликоопора',
	slides: [slide1, slide2, slide3, slide4],
	tabs: [
		{ href: '#specs', label: 'Основные характеристики', num: '01', tone: 'specs' },
		{ href: '#kinds', label: 'Изготавливаемые роликоопоры', num: '02', tone: 'features' },
		{ href: '#production', label: 'Наши производственные мощности', num: '03', tone: 'types' },
	],
}

const trust = {
	title: 'Подбираем решения под реальные условия эксплуатации',
	text: 'Роликоопоры подбираются с учётом нагрузки, ширины ленты, характеристик транспортируемого материала и условий эксплуатации конвейера. Наши специалисты учитывают особенности каждого проекта, чтобы предложить оптимальное решение, обеспечивающее стабильную работу оборудования и длительный срок службы.',
	cards: [
		{ value: 'Индивидуальный подбор', note: 'Под задачи вашего производства', fit: true },
		{ value: '30+ лет', note: 'опыт в производстве конвейерного оборудования', accent: true, noteWidth: 306 },
	],
}

const specs = {
	cream: true,
	wash: true,
	priceScale: 'mid',
	metrics: [
		{ value: '51-159', unit: 'мм', label: 'Диаметр роликов' },
		{ value: '500-1400', unit: 'мм', label: 'ширина ленты' },
	],
	points: [
		'Ролики с лабиринтными уплотнениями',
		'Усиленная конструкция',
		'Изготовление по чертежам заказчика',
		'Техническая консультация',
	],
	price: { from: 'от', amount: '1250', unit: 'руб', per: '/штука' },
	more: { href: '#kinds', label: 'Подробнее о конструктиве' },
	title: 'Конструкция и<br>характеристики',
	image: cutaway,
	imageAlt: 'Конструкция роликоопоры',
	photo: { top: '41px', left: '131px', width: '554px', height: '508px' },
	pill: { top: '476px', left: '55px' },
	hots: [
		{ left: '11%', top: '50%' },
		{ left: '40%', top: '52%' },
		{ left: '61%', top: '42%' },
	],
	pillLabel: 'Стальной корпус',
}
</script>
