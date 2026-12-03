<template>
	<main class="main">
		<ProductHero :data="hero" />
		<ProductTrust :data="trust" />
		<ProductSpecs :data="specs" />
		<ProductRollerCompare />
		<ProductTypes :data="types" />
		<PartsSection />
		<ProductPlant />
		<ContactsSection />
	</main>
</template>

<script setup>
import slide1 from '~/assets/images/products/rolik/hero-slider-1.png'
import slide2 from '~/assets/images/products/rolik/hero-slider-2.png'
import slide3 from '~/assets/images/products/rolik/hero-slider-3.png'
import slide4 from '~/assets/images/products/rolik/hero-slider-4.png'
import cutaway from '~/assets/images/products/rolik/characteristik-img.png'
import type1 from '~/assets/images/products/rolik/pr-1.png'
import type2 from '~/assets/images/products/rolik/pr-2.png'
import type3 from '~/assets/images/products/rolik/pr-3.png'

useSeoMeta({
	title: 'Конвеерные ролики с лабиринтным уплотнением — ККС',
	description: 'Производим конвеерные ролики с лабиринтным уплотнением. Диаметр 51–159 мм, длина 100–2200 мм.',
})

const hero = {
	lines: ['Производим', 'Конвеерные ролики', 'с лабиринтным уплотнением'],
	text: 'Лабиринтное уплотнение надёжно защищает подшипниковый узел от пыли, влаги и абразива — даже в тяжёлых условиях карьеров, складов и производств. Срок службы ролика растёт, простои и затраты на замену снижаются.',
	name: 'Ролик',
	mark: '2RS',
	imageAlt: 'Ролик 2RS',
	slides: [slide1, slide2, slide3, slide4],
	tabs: [
		{ href: '#specs', label: 'Технические характеристики', num: '01', tone: 'specs' },
		{ href: '#compare', label: 'Сравнение конструктивов', num: '02', tone: 'compare' },
		{ href: '#types', label: 'Виды изготавливаемых роликов', num: '03', tone: 'types' },
	],
}

const trust = {
	title: 'Надежность начинается с защиты подшипника!',
	text: 'В условиях пыли, влаги и абразивных материалов основной причиной выхода ролика из строя становится загрязнение и повреждение подшипникового узла. Лабиринтная система уплотнений ККС создаёт многоступенчатую защиту и снижает риск попадания загрязнений внутрь ролика',
	cards: [
		{ value: 'до 5 раз', note: 'лучше защита подшипника' },
		{ value: 'до 3 раз', note: 'больше срок службы', accent: true },
	],
}

const specs = {
	metrics: [
		{ value: '51-159', unit: 'мм', label: 'Диаметр роликов' },
		{ value: '100-2200', unit: 'мм', label: 'Длина ролика' },
	],
	points: [
		'Закрытые подшипники серии 2RS',
		'Лабиринтное уплотнение',
		'Стальной штампованный корпус',
		'Окраска ролика на финальном этапе',
		'Ось из качественной стали',
	],
	price: { from: 'от', amount: '630', unit: 'руб', per: '/штука' },
	more: { href: '#contacts', label: 'Подробнее о конструктиве' },
	title: 'Конструкция и<br>характеристики <b>2RS</b>',
	image: cutaway,
	imageAlt: 'Конструкция ролика 2RS',
	hots: [
		{ left: '12%', top: '58%', label: 'Ось' },
		{ left: '30%', top: '36%', label: 'Лабиринтное уплотнение' },
		{ left: '46%', top: '48%', label: 'Подшипник 2RS' },
		{ left: '62%', top: '60%', label: 'Стальной корпус' },
	],
}

const types = {
	title: 'Виды изготавливаемых роликов',
	text: '<b>Конвейерный ролик является</b> важной частью ленточного конвейера и основной опорой конвейерной ленты, служащей для её поддержки и перемещения грузов. Лотковый ролик, плоский ролик, центрирующий ролик, ударный ролик',
	items: [
		{
			num: '001',
			title: 'Ролики\nс резиновыми кольцами',
			alt: 'Ролики с резиновыми кольцами',
			meta: 'Диаметр: 51-250 мм\nТипы: от РП до РФС',
			image: type1,
		},
		{
			num: '002',
			title: 'Приводные ролики со звездочкой',
			alt: 'Приводные ролики со звездочкой',
			meta: 'Диаметр: 51-159 мм.\nодно- и двухрядные звездочки',
			image: type2,
		},
		{
			num: '003',
			title: 'Ролики очистные и встряхивающие',
			alt: 'Ролики очистные и встряхивающие',
			meta: 'Диаметр: 51-159 мм. исполнение по чертежу заказчика',
			image: type3,
		},
	],
}
</script>
