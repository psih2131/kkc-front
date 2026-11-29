<template>
	<section class="product-plant" id="production">
		<div class="product-plant__line" aria-hidden="true"></div>
		<div class="product-plant__rail" aria-hidden="true"></div>
		<i class="product-plant__dot" style="--x: 190px" aria-hidden="true"></i>
		<i class="product-plant__dot" style="--x: 1730px" aria-hidden="true"></i>
		<i class="product-plant__dot" style="--x: 1785px" aria-hidden="true"></i>
		<i class="product-plant__dot" style="--x: 1838px" aria-hidden="true"></i>
		<div class="container">
			<div class="product-plant__head">
				<h2>Собственное производство</h2>
				<div class="product-plant__split"></div>
				<p>Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.</p>
				<a class="product-btn" href="/#about">
					Подробнее о компании
					<UiIcon name="arrow-up" :size="24" />
				</a>
			</div>

			<div class="product-plant__grid">
				<figure v-for="item in shots" :key="item.title">
					<img :src="item.image" :alt="item.title">
					<figcaption>{{ item.title }}</figcaption>
					<span aria-hidden="true"><UiIcon name="plus" :size="24" /></span>
				</figure>
			</div>
		</div>
	</section>
</template>

<script setup>
import ceh1 from '~/assets/images/gallery/ceh-1.jpg'
import ceh2 from '~/assets/images/gallery/ceh-2.jpg'
import ceh3 from '~/assets/images/gallery/ceh-3.jpg'

const shots = [
	{ title: 'Цех заготовок', image: ceh1 },
	{ title: 'Производственный цех', image: ceh2 },
	{ title: 'Реализованные проекты', image: ceh3 },
]
</script>
