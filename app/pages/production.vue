<template>
	<main class="factory-page">
		<section class="factory-hero">
			<div class="factory-hero__decor" aria-hidden="true">
				<div class="factory-hero__line"></div>
				<div class="factory-hero__rail" style="--x: 165px"></div>
				<div class="factory-hero__rail" style="--x: 1730px"></div>
				<div class="factory-hero__rail" style="--x: 1785px"></div>
				<div class="factory-hero__rail" style="--x: 1838px"></div>
				<i class="factory-hero__dot" style="--x: 165px; --y: 0"></i>
				<i class="factory-hero__dot" style="--x: 1730px; --y: 0"></i>
				<i class="factory-hero__dot" style="--x: 1785px; --y: 0"></i>
				<i class="factory-hero__dot" style="--x: 1838px; --y: 0"></i>
				<i class="factory-hero__dot" style="--x: 165px; --y: 100%"></i>
				<i class="factory-hero__dot" style="--x: 1730px; --y: 100%"></i>
				<i class="factory-hero__dot" style="--x: 1785px; --y: 100%"></i>
				<i class="factory-hero__dot" style="--x: 1838px; --y: 100%"></i>
			</div>
			<div class="container factory-hero__layout">
				<div class="factory-hero__copy">
					<h1>
						<span>Подробно</span>
						Про наше производство
					</h1>
					<p>
						Наши техничесские возможности позволяют реализовать полный цикл производства конвеерного оборудывания любого обьема и уровня сложности. Роликоопоры обеспечивают правильное положение конвейерной ленты, равномерное распределение нагрузки и стабильное перемещение материала.
					</p>
					<a class="product-btn" href="#contacts">
						Оставить заявку
						<UiIcon name="arrow-up" :size="24" />
					</a>
				</div>
				<div class="factory-hero__stage">
					<img :src="hero" alt="Производство ККС">
				</div>
			</div>
		</section>

		<section class="factory-trust">
			<div class="factory-trust__rail" aria-hidden="true"></div>
			<i class="factory-trust__dot factory-trust__dot--top" aria-hidden="true"></i>
			<i class="factory-trust__dot factory-trust__dot--bottom" aria-hidden="true"></i>
			<div class="container factory-trust__layout">
				<div class="factory-trust__cards">
					<article class="factory-trust__card">
						<b>11000 м²</b>
						<span>Площадь производственных мощьностей</span>
					</article>
					<article class="factory-trust__card factory-trust__card--accent">
						<b>&gt;120 человек</b>
						<span>Задействовано в отделе производства</span>
					</article>
				</div>
				<div class="factory-trust__copy">
					<h2>Надежность начинается с защиты подшипника!</h2>
					<p>
						В условиях пыли, влаги и абразивных материалов основной причиной выхода ролика из строя становится загрязнение и повреждение подшипникового узла. Лабиринтная система уплотнений ККС создаёт многоступенчатую защиту и снижает риск попадания загрязнений внутрь ролика
					</p>
				</div>
			</div>
		</section>

		<AboutStructure :data="structure" />

		<FactoryGallery :data="gallery" />

		<HomePartnersSection />

		<HomeContactsSection />
	</main>
</template>

<script setup>
import hero from '~/assets/images/factory-page/hero.jpg'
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

const structureText = 'Успешная работа с 1997 года позволила нам наработать мощный производственный потенциал и создать прочную базу для выпуска качественной продукции, востребованной рынком. Мы гордимся тем, что смогли существенно снизить себестоимость продукции за счет оптимизации технологических процессов и закупок комплектующих напрямую у производителей. С 2013 года планомерно развиваются отношения с зарубежными партнёрами. Налажено совместное производство мотор-редукторов с китайскими производителями. Наша продукция полностью соответствует международному стандарту качества ISO 9001, который в 2011 году был введён на нашем предприятии. Постоянно участвуем в отраслевых международных выставках в России и странах ЕС. Растут объемы выпуска, расширяются производственные площади, обновляется станочный парк.'

const structure = {
	logo: true,
	title: 'Структура цехов производства',
	text: structureText,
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
		{ title: 'Цех заготовок', image: x1 },
		{ title: 'Производственный цех', image: x5 },
		{ title: 'Токарный цех', image: x3 },
	],
}
</script>
