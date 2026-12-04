<template>
	<section class="factory-hero">
		<div class="factory-hero__decor" aria-hidden="true">
			<div class="factory-hero__line"></div>
			<div class="factory-hero__rail factory-hero__rail--165"></div>
			<div class="factory-hero__rail factory-hero__rail--1730"></div>
			<div class="factory-hero__rail factory-hero__rail--1785"></div>
			<div class="factory-hero__rail factory-hero__rail--1838"></div>
			<i class="factory-hero__dot factory-hero__dot--165"></i>
			<i class="factory-hero__dot factory-hero__dot--1730"></i>
			<i class="factory-hero__dot factory-hero__dot--1785"></i>
			<i class="factory-hero__dot factory-hero__dot--1838"></i>
			<i class="factory-hero__dot factory-hero__dot--165 factory-hero__dot--bottom"></i>
			<i class="factory-hero__dot factory-hero__dot--1730 factory-hero__dot--bottom"></i>
			<i class="factory-hero__dot factory-hero__dot--1785 factory-hero__dot--bottom"></i>
			<i class="factory-hero__dot factory-hero__dot--1838 factory-hero__dot--bottom"></i>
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
				<img class="factory-hero__logo" src="~/assets/images/logo-white.svg" alt="" width="141" height="55">
				<div class="factory-hero__frame" aria-hidden="true">
					<div class="factory-hero__frame-line factory-hero__frame-line--top"></div>
					<div class="factory-hero__frame-line factory-hero__frame-line--bottom"></div>
					<div class="factory-hero__frame-rail factory-hero__frame-rail--left"></div>
					<div class="factory-hero__frame-rail factory-hero__frame-rail--right"></div>
					<i class="factory-hero__frame-dot factory-hero__frame-dot--tl"></i>
					<i class="factory-hero__frame-dot factory-hero__frame-dot--tr"></i>
					<i class="factory-hero__frame-dot factory-hero__frame-dot--bl"></i>
					<i class="factory-hero__frame-dot factory-hero__frame-dot--br"></i>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import hero from '~/assets/images/factory-page/hero.jpg'
</script>
