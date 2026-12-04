<template>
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
				<CutBtn text="Оставить заявку" @click="modal.openModal('consultation')" />
			</div>
			<div class="about-hero__stage">
				<img :src="hero" alt="Производство ККС">
			</div>
		</div>
	</section>
</template>

<script setup>
import hero from '~/assets/images/about-page/hero.jpg'

const modal = useModalStore()
</script>
