<template>
	<main class="main vintovye-konveery-page">
		<ProductHero :data="hero" />
		<ProductTrust :data="trust" />
		<ProductSpecs :data="specs" />
		<ProductScrewCompare />
		<ProductTypes :data="types" />
		<PartsSection />
		<ProductPlant />
		<ContactsSection />
	</main>
</template>

<script setup>
import slide1 from '~/assets/images/products/konveery/hero-1.png'
import slide2 from '~/assets/images/products/konveery/hero-2.png'
import slide3 from '~/assets/images/products/konveery/hero-3.png'
import slide4 from '~/assets/images/products/konveery/hero-4.png'
import cutaway from '~/assets/images/products/konveery/characteristik.png'

useSeoMeta({
	title: 'Винтовые конвееры с усиленным конструктивом — ККС',
	description: 'Производим винтовые конвееры. Диаметр шнека 159–530 мм, длина до 14000 мм.',
})

const hero = {
	wide: true,
	large: false,
	lines: ['Производим', 'винтовые Конвейеры', 'усиленным Конструктивом'],
	text: 'Роликоопоры обеспечивают правильное положение конвейерной ленты, равномерное распределение нагрузки и стабильное перемещение материала. Надёжная конструкция снижает провисание ленты, способствует её устойчивому движению и помогает сократить износ оборудования и затраты на обслуживание даже при интенсивной эксплуатации.',
	name: 'КОНВЕЕР',
	mark: 'ВК',
	imageAlt: 'Винтовой конвеер',
	slides: [slide1, slide2, slide3, slide4],
	tabs: [
		{ href: '#specs', label: 'Технические характеристики', num: '01', tone: 'specs' },
		{ href: '#compare', label: 'Сравнение конструктивов', num: '02', tone: 'features' },
		{ href: '#types', label: 'Виды изготавливаемых конвейеров', num: '03', tone: 'types' },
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
	cream: true,
	wash: true,
	priceScale: 'mid',
	metrics: [
		{ value: '159-530', unit: 'мм', label: 'Диаметр шнека' },
		{ value: 'До 14000', unit: 'мм', label: 'Длина шнека' },
	],
	optionsTitle: 'Дополнительные опции',
	points: [
		'Подшипниковые опоры SNL',
		'Увеличенная толщина пера',
		'Цилиндрический мотор-редуктор',
		'Концевые опоры собственного конструктива',
	],
	price: { amount: '77 440', unit: 'руб', per: '/штука' },
	more: { href: '#compare', label: 'Подробнее о конструктиве' },
	title: 'Конструкция и<br>характеристики',
	image: cutaway,
	imageAlt: 'Конструкция винтового конвеера',
	photo: { top: '199px', left: '1px', width: '683px', height: '339px' },
	pill: { top: '494px', left: '65px' },
	hots: [
		{ left: '12%', top: '44%' },
		{ left: '55%', top: '30%' },
		{ left: '80%', top: '14%' },
		{ left: '95%', top: '29%' },
	],
	pillLabel: 'Стальной корпус',
}

const types = {
	title: 'Виды изготавливаемых винтовых конвейеров',
	text: 'Конвейерный барабан является ключевым элементом ленточного конвейера, обеспечивающим передачу крутящего момента на ленту и стабильную работу конвейерной системы. Приводные, натяжные, отклоняющие и другие виды барабанов подбираются с учётом конструкции конвейера, рабочих нагрузок и условий эксплуатации',
	items: [
		{
			num: '001',
			title: 'Стационарный в трубе',
			alt: 'Стационарный винтовой конвеер в трубе',
			meta: 'Диаметр: до 1200 мм\nДлина: до 1500 мм',
			image: slide1,
		},
		{
			num: '002',
			title: 'Стационарный в желобе',
			alt: 'Стационарный винтовой конвеер в желобе',
			meta: 'Диаметр: до 1200 мм\nДлина: до 1500 мм',
			image: slide2,
		},
		{
			num: '003',
			title: 'Нестандартное исполнение',
			alt: 'Нестандартный винтовой конвеер',
			meta: 'Диаметр: до 600 мм\nИсполнение по чертежу заказчика',
			image: slide3,
		},
	],
}
</script>
