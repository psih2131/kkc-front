<template>
	<section class="drum-features" id="features">
		<div class="drum-features__line" aria-hidden="true"></div>
		<div class="drum-features__rail" style="--x: 189px" aria-hidden="true"></div>
		<div class="drum-features__rail drum-features__rail--short" style="--x: 812px" aria-hidden="true"></div>
		<div class="drum-features__rail drum-features__rail--short" style="--x: 1730px" aria-hidden="true"></div>
		<div class="drum-features__rail drum-features__rail--short" style="--x: 1785px" aria-hidden="true"></div>
		<i class="drum-features__dot" style="--x: 189px" aria-hidden="true"></i>
		<div class="container">
			<div class="drum-features__top">
				<div class="drum-features__copy">
					<h2>Особенности нашего конструктива</h2>
					<p>Конвейерный барабан работает под постоянной нагрузкой, и от его надёжности зависит работа всей линии. Поэтому мы усилили каждый узел: обечайку, вал, втулки и внутренние ребра жесткости. Футеровка резиной или резинокерамикой улучшает сцепление с лентой и уменьшает её проскальзывание.</p>
				</div>
				<div class="drum-features__view">
					<img src="~/assets/images/products/baraban/features.png" alt="Разрез конвейерного барабана">
					<span class="drum-features__pin" style="left: 212px; top: 40px">1</span>
					<span class="drum-features__pin" style="left: 627px; top: 0">2</span>
					<span class="drum-features__pin" style="left: 627px; top: 137px">4</span>
					<span class="drum-features__pin" style="left: 653px; top: 247px">5</span>
					<span class="drum-features__pill">
						Увеличенный диаметр вала
						<i>3</i>
					</span>
				</div>
			</div>
			<div class="drum-features__cards">
				<article
					v-for="item in points"
					:key="item.num"
					class="drum-features__card"
					:class="{ 'drum-features__card--accent': item.accent }"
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
const points = [
	{
		num: '1',
		title: 'Увеличенная толщина обечайки',
		text: 'повышенный ресурс и большие нагрузки.',
		accent: true,
	},
	{
		num: '2',
		title: 'Футеровка резиной или резинокерамикой',
		text: 'для увеличения сцепления ленты с барабаном.',
	},
	{
		num: '3',
		title: 'Увеличенный диаметр вала',
		text: 'передача большего крутящего момента.',
	},
	{
		num: '4',
		title: 'Усиленная конструкция втулки',
		text: 'для передачи большего момента.',
	},
	{
		num: '5',
		title: 'Несколько ребер жесткости',
		text: 'для увеличения жесткости конструкции.',
	},
]
</script>
