<template>
	<section class="drum-features" id="features">
		<div class="drum-features__line" aria-hidden="true"></div>
		<div class="drum-features__rail drum-features__rail--189" aria-hidden="true"></div>
		<div class="drum-features__rail drum-features__rail--short drum-features__rail--812" aria-hidden="true"></div>
		<div class="drum-features__rail drum-features__rail--short drum-features__rail--1730" aria-hidden="true"></div>
		<div class="drum-features__rail drum-features__rail--short drum-features__rail--1785" aria-hidden="true"></div>
		<i class="drum-features__dot drum-features__dot--189" aria-hidden="true"></i>
		<i class="drum-features__dot drum-features__dot--812" aria-hidden="true"></i>
		<i class="drum-features__dot drum-features__dot--1730" aria-hidden="true"></i>
		<i class="drum-features__dot drum-features__dot--1785" aria-hidden="true"></i>
		<i class="drum-features__dot drum-features__dot--189 drum-features__dot--bottom" aria-hidden="true"></i>
		<i class="drum-features__dot drum-features__dot--812 drum-features__dot--bottom" aria-hidden="true"></i>
		<i class="drum-features__dot drum-features__dot--1730 drum-features__dot--bottom" aria-hidden="true"></i>
		<i class="drum-features__dot drum-features__dot--1785 drum-features__dot--bottom" aria-hidden="true"></i>
		<div class="container">
			<div class="drum-features__top">
				<div class="drum-features__copy">
					<h2>Особенности нашего конструктива</h2>
					<p>Конвейерный барабан работает под постоянной нагрузкой, и от его надёжности зависит работа всей линии. Поэтому мы усилили каждый узел: обечайку, вал, втулки и внутренние ребра жесткости. Футеровка резиной или резинокерамикой улучшает сцепление с лентой и уменьшает её проскальзывание.</p>
				</div>
				<div class="drum-features__view">
					<img src="~/assets/images/products/baraban/features.png" alt="Разрез конвейерного барабана">
					<button
						v-for="item in points"
						:key="item.num"
						type="button"
						class="drum-features__pin"
						:class="{ 'is-open': active === item.num }"
						:style="{ left: item.x, top: item.y }"
						:aria-label="item.title"
						@mouseenter="active = item.num"
						@focus="active = item.num"
						@click="active = item.num"
					>
						<span class="drum-features__pin-label">{{ item.title }}</span>
						<i>{{ item.num }}</i>
					</button>
				</div>
			</div>
			<div class="drum-features__cards">
				<article
					v-for="item in points"
					:key="item.num"
					class="drum-features__card"
					:class="{ 'drum-features__card--accent': active === item.num }"
					@mouseenter="active = item.num"
				>
					<b>{{ item.num }}</b>
					<h3>{{ item.title }}</h3>
					<p>{{ item.text }}</p>
				</article>
			</div>
		</div>
	</section>
</template>

<script setup>
const active = ref('1')

const points = [
	{
		num: '1',
		title: 'Увеличенная толщина обечайки',
		text: 'повышенный ресурс и большие нагрузки.',
		x: '27.145%',
		y: '11.561%',
	},
	{
		num: '2',
		title: 'Футеровка резиной или резинокерамикой',
		text: 'для увеличения сцепления ленты с барабаном.',
		x: '80.282%',
		y: '0',
	},
	{
		num: '3',
		title: 'Увеличенный диаметр вала',
		text: 'передача большего крутящего момента.',
		x: '29.449%',
		y: '86.994%',
	},
	{
		num: '4',
		title: 'Усиленная конструкция втулки',
		text: 'для передачи большего момента.',
		x: '80.282%',
		y: '39.595%',
	},
	{
		num: '5',
		title: 'Несколько ребер жесткости',
		text: 'для увеличения жесткости конструкции.',
		x: '83.611%',
		y: '71.387%',
	},
]
</script>
