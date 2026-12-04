<template>
	<main class="main conveyer-baraban-page">
		<ProductHero :data="hero" />
		<ProductTrust :data="trust" />
		<ProductSpecs :data="specs" />
		<ProductDrumFeatures />
		<ProductTypes :data="types" />
		<PartsSection />
		<ProductPlant />
		<ContactsSection />
	</main>
</template>

<script setup>
import slide1 from '~/assets/images/products/baraban/hero-slider-img.png'
import slide2 from '~/assets/images/products/baraban/characteristik-img.png'
import slide3 from '~/assets/images/products/baraban/features.png'
import slide4 from '~/assets/images/products/pr-cart-2.png'
import type1 from '~/assets/images/products/baraban/features.png'
import type2 from '~/assets/images/products/baraban/characteristik-img.png'
import type3 from '~/assets/images/products/baraban/hero-slider-img.png'

useSeoMeta({
	title: 'Конвейерные барабаны с усиленным конструктивом — ККС',
	description: 'Производим конвейерные барабаны с усиленным конструктивом. Диаметр 194–1200 мм, ширина ленты 500–1400 мм.',
})

const hero = {
	lines: ['Производим', 'Конвейерные барабаны', 'с усиленным конструктивом'],
	text: 'Усиленная конструкция конвейерных барабанов обеспечивает надёжную работу под высокими нагрузками и в тяжёлых условиях эксплуатации. Прочная обечайка, усиленные элементы и надёжные узлы крепления повышают устойчивость к деформациям, продлевают срок службы оборудования и снижают затраты на обслуживание',
	name: 'Барабан',
	imageAlt: 'Конвеерный барабан',
	slides: [slide1, slide2, slide3, slide4],
	tabs: [
		{ href: '#specs', label: 'Технические характеристики', num: '01', tone: 'specs' },
		{ href: '#features', label: 'Особенности конструктива', num: '02', tone: 'features' },
		{ href: '#types', label: 'Виды изготавливаемых барабанов', num: '03', tone: 'types' },
	],
}

const trust = {
	title: 'Усиленный конструктив — залог долгой работы',
	text: 'Долговечность конвейерного барабана напрямую влияет на бесперебойность производственного процесса и общую стоимость эксплуатации оборудования. Надёжный барабан снижает риск внеплановых простоев, сокращает расходы на ремонт и замену комплектующих и помогает поддерживать стабильную работу конвейера даже при интенсивной эксплуатации.',
	cards: [
		{ value: 'на 40%', note: 'больше запас прочности' },
		{ value: '30+ ', mark: 'лет опыта', note: 'В производстве конвейерного оборудования', accent: true, noteWidth: 283 },
	],
}

const specs = {
	cream: true,
	priceScale: 'drum',
	metrics: [
		{ value: '194-1200', unit: 'мм', label: 'диаметр барабана' },
		{ value: '500-1400', unit: 'мм', label: 'ширина ленты' },
	],
	optionsTitle: 'Дополнительные опции',
	points: [
		'Подшипниковые опоры SNL',
		'Соединение ступицы и вала с помощью зажимной втулки',
		'Футеровка обечайки резинокерамикой',
	],
	price: { from: 'от', amount: '43 000', unit: 'руб', per: '/штука' },
	more: { href: '#features', label: 'Подробнее о конструктиве' },
	title: 'Конструкция и<br>характеристики',
	image: slide2,
	imageAlt: 'Конструкция конвейерного барабана',
	photo: { top: '105px', left: '23px', width: '663px', height: '452px' },
	hots: [
		{ left: '3%', top: '67%' },
		{ left: '36%', top: '57%' },
		{ left: '39%', top: '31%' },
	],
	pillLabel: 'Стальная обечайка',
}

const types = {
	title: 'Виды изготавливаемых барабанов',
	text: 'Конвейерный барабан является ключевым элементом ленточного конвейера, обеспечивающим передачу крутящего момента на ленту и стабильную работу конвейерной системы. Приводные, натяжные, отклоняющие и другие виды барабанов подбираются с учётом конструкции конвейера, рабочих нагрузок и условий эксплуатации',
	items: [
		{
			num: '001',
			title: 'Приводной барабан',
			alt: 'Приводной барабан',
			meta: 'Диаметр: до 1200 мм\nДлина: до 1500 мм',
			image: type1,
		},
		{
			num: '002',
			title: 'Натяжной барабан',
			alt: 'Натяжной барабан',
			meta: 'Диаметр: до 1200 мм\nДлина: до 1500 мм',
			image: type2,
		},
		{
			num: '003',
			title: 'Планчатый барабан',
			alt: 'Планчатый барабан',
			meta: 'Диаметр: до 600 мм\nИсполнение по чертежу заказчика',
			image: type3,
		},
	],
}
</script>
