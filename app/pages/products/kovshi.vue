<template>
	<main class="product-page">
		<ProductHero :data="hero" />
		<ProductSpecs :data="specs" />
		<ProductTypes :data="types" />
		<HomePartsSection />
		<ProductPlant />
		<HomeContactsSection />
	</main>
</template>

<script setup>
import slide1 from '~/assets/images/products/kovsh/hero-1.png'
import slide2 from '~/assets/images/products/kovsh/hero-2.png'
import cutaway from '~/assets/images/products/kovsh/charakteristik.png'

useSeoMeta({
	title: 'Ковши для элеваторов повышенной прочности — ККС',
	description: 'Производим ковши для элеваторов. Ширина ковша 100–500 мм, длина 100–2200 мм.',
})

const hero = {
	lines: ['Производим', 'Ковши для элеваторов', 'повышенной прочности'],
	text: 'Лабиринтное уплотнение надёжно защищает подшипниковый узел от пыли, влаги и абразива — даже в тяжёлых условиях карьеров, складов и производств. Срок службы ролика растёт, простои и затраты на замену снижаются.',
	name: 'Ковши',
	imageAlt: 'Ковш для элеватора',
	slides: [slide1, slide2, cutaway],
	tabs: [
		{ href: '#specs', label: 'Технические характеристики', num: '01', tone: 'specs' },
		{ href: '#types', label: 'Изготавливаемое оборудование', num: '02', tone: 'features' },
		{ href: '#production', label: 'Наши производственные мощности', num: '03', tone: 'types' },
	],
}

const specs = {
	cream: true,
	metrics: [
		{ value: '100-500', unit: 'мм', label: 'Ширина ковша' },
		{ value: '100-2200', unit: 'мм', label: 'Длина ролика' },
	],
	points: [
		'Закрытые подшипники серии 2RS',
		'Лабиринтное уплотнение',
		'Стальной штампованный корпус',
		'Окраска ролика на финальном этапе',
		'Ось из качественной стали',
	],
	price: { from: 'от', amount: '430', unit: 'руб', per: '/штука' },
	more: { href: '#types', label: 'Подробнее о конструктиве' },
	title: 'Конструкция и<br>характеристики',
	image: cutaway,
	imageAlt: 'Конструкция ковша',
	photo: { top: '142px', left: '134px', width: '552px', height: '385px' },
	hots: [
		{ left: '2%', top: '26%' },
		{ left: '53%', top: '50%' },
		{ left: '70%', top: '6%' },
	],
	pillLabel: 'Стальной корпус',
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
			image: slide1,
		},
		{
			num: '002',
			title: 'Приводные ролики со звездочкой',
			alt: 'Приводные ролики со звездочкой',
			meta: 'Диаметр: 51-159 мм.\nодно- и двухрядные звездочки',
			image: slide2,
		},
		{
			num: '003',
			title: 'Ролики очистные и встряхивающие',
			alt: 'Ролики очистные и встряхивающие',
			meta: 'Диаметр: 51-159 мм. исполнение по чертежу заказчика',
			image: cutaway,
		},
	],
}
</script>
