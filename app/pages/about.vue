<template>
	<main class="about-page main">
		<AboutHero />

		<AboutStats />

		<AboutStory />

		<AboutStructure :data="structure" />

		<PartnersSection />

		<AboutCertificates />

		<ContactsSection />
	</main>
</template>

<script setup>
import st1 from '~/assets/images/about-page/st1.jpg'
import st2 from '~/assets/images/about-page/st2.jpg'
import st3 from '~/assets/images/about-page/st3.jpg'
import st4 from '~/assets/images/about-page/st4.jpg'
import st5 from '~/assets/images/about-page/st5.jpg'
import st6 from '~/assets/images/about-page/st6.jpg'

useSeoMeta({
	title: 'О компании — Калужские конвеерные системы',
	description: 'Калужские конвейерные системы: 30 лет на рынке, собственное производство, сертификаты и лицензии.',
})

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
