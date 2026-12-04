<template>
	<main class="factory-page main">
		<FactoryHero />

		<FactoryTrust />

		<AboutStructure :data="structure" />

		<FactoryGallery :data="gallery" />

		<PartnersSection />

		<ContactsSection />
	</main>
</template>

<script setup>
import x1 from '~/assets/images/factory-page/x1.jpg'
import x2 from '~/assets/images/factory-page/x2.jpg'
import x3 from '~/assets/images/factory-page/x3.jpg'
import x4 from '~/assets/images/factory-page/x4.jpg'
import x5 from '~/assets/images/factory-page/x5.jpg'
import x6 from '~/assets/images/factory-page/x6.jpg'

useSeoMeta({
	title: 'Производство — Калужские конвеерные системы',
	description: 'Собственное производство ККС: 11000 м² площадей, структура цехов и фотогалерея.',
})

const structure = {
	logo: true,
	title: 'Структура цехов производства',
	paragraphs: [
		'Успешная работа с 1997 года позволила нам наработать мощный производственный потенциал и создать прочную базу для выпуска качественной продукции, востребованной рынком. Мы гордимся тем, что смогли существенно снизить себестоимость продукции за счет оптимизации технологических процессов и закупок комплектующих напрямую у производителей.',
		'С 2013 года планомерно развиваются отношения с зарубежными партнёрами. Налажено совместное производство мотор-редукторов с китайскими производителями. Наша продукция полностью соответствует международному стандарту качества ISO 9001, который в 2011 году был введён на нашем предприятии. Постоянно участвуем в отраслевых международных выставках в России и странах ЕС. Растут объемы выпуска, расширяются производственные площади, обновляется станочный парк.',
	],
	button: { href: '#contacts', label: 'Экскурсия по производству' },
	items: [
		{ id: 'blank', label: 'Цех Заготовки', photos: [x1, x2] },
		{ id: 'lathe', label: 'Токарный Цех', photos: [x3, x4] },
		{ id: 'workshop', label: 'Производственный Цех', photos: [x5, x6] },
		{ id: 'paint', label: 'Цех покраски деталей', photos: [x2, x4] },
	],
}

const gallery = {
	title: 'Фотогалерея\nс наших цехов',
	text: 'Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.',
	button: { href: '/about', label: 'Подробнее о компании' },
	items: [
		{ title: 'Цех заготовок', image: x1, to: '/gallery' },
		{ title: 'Производственный цех', image: x5, to: '/gallery' },
		{ title: 'Токарный цех', image: x3, to: '/gallery' },
	],
}
</script>
