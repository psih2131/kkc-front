<template>
	<section class="about" id="about">
		<div class="about__decor" aria-hidden="true">
			<div class="about__line about__line--top"></div>
			<div class="about__line about__line--mid"></div>
			<div class="about__line about__line--bottom"></div>
			<div class="about__rail about__rail--center"></div>
			<div class="about__rail about__rail--1"></div>
			<div class="about__rail about__rail--2"></div>
			<div class="about__rail about__rail--3"></div>
			<i class="about__dot about__dot--center-top"></i>
			<i class="about__dot about__dot--center-mid"></i>
			<i class="about__dot about__dot--center-bottom"></i>
			<i class="about__dot about__dot--1-top"></i>
			<i class="about__dot about__dot--2-top"></i>
			<i class="about__dot about__dot--3-top"></i>
			<i class="about__dot about__dot--1-bottom"></i>
			<i class="about__dot about__dot--2-bottom"></i>
			<i class="about__dot about__dot--3-bottom"></i>
		</div>
		<div class="container about__grid">
			<div class="about__copy">
				<h2>Производим конвейерное оборудование для крупнейших предприятий России и СНГ</h2>
				<p>Наши производственные мощности позволяют реализовывать проекты любой сложности для предприятий горнодобывающей и перерабатывающей промышленности.</p>
				<div class="about__stats">
					<div class="about__stat about__stat--red">
						<b>11000 м²</b>
						<span>Площадь производственных мощьностей</span>
					</div>
					<div class="about__stat">
						<b>1000+</b>
						<span>Реализованных проектов</span>
					</div>
				</div>
			</div>
			<div class="about__photos">
				<img class="about__photo about__photo--main" src="~/assets/images/home-about-1.jpg" alt="Производственный цех">
				<div class="about__side">
					<ol class="about__steps">
						<li><b>01</b> Разработка тех решений</li>
						<li><b>02</b> Производство всех компонентов</li>
						<li><b>03</b> Сборка и отгрузка продукции</li>
						<li><b>04</b> Ремонт и обслуживание</li>
					</ol>
					<div class="about__shot">
						<div class="about__bridge"></div>
						<img class="about__photo about__photo--side" src="~/assets/images/home-about-2.jpg" alt="Конвейер на карьере">
						<NuxtLink class="about__next" to="/about" aria-label="О компании">
							<UiIcon name="arrow-right" :size="22" />
						</NuxtLink>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
