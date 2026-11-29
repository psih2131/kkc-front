<template>
	<section class="roller-compare" id="compare">
		<div class="roller-compare__rail" aria-hidden="true"></div>
		<div class="container roller-compare__grid">
			<h2>Почему наш ролик с лабиринтным уплотнителем лучше?</h2>

			<div class="roller-compare__col">
				<article class="roller-compare__card roller-compare__card--ours">
					<header>
						<h3>Ролики с лабиринтными уплотнениями</h3>
						<span>001</span>
					</header>
					<img src="~/assets/images/products/rolik/compare-1.png" alt="Ролик с лабиринтным уплотнением">
				</article>
				<ul class="roller-compare__list roller-compare__list--ours">
					<li v-for="item in ours" :key="item">
						<i><UiIcon name="check" :size="18" /></i>
						<span>{{ item }}</span>
					</li>
				</ul>
			</div>

			<div class="roller-compare__col">
				<article class="roller-compare__card">
					<header>
						<h3>Ролики с текстолитовым корпусом</h3>
						<span>002</span>
					</header>
					<img src="~/assets/images/products/rolik/compare-2.png" alt="Ролик с текстолитовым корпусом">
				</article>
				<ul class="roller-compare__list">
					<li v-for="item in theirs" :key="item">
						<i><UiIcon name="cross" :size="16" /></i>
						<span>{{ item }}</span>
					</li>
				</ul>
			</div>
		</div>
	</section>
</template>

<script setup>
const ours = [
	'Равномерное распределение по сварному корпусу ролика передаваемых нагрузок',
	'Конструкция ролика прошла длительный период эксплуатации в тяжелых условиях на высоконагруженных конвейерах ККС',
	'Комплекс лабиринтных уплотнений для минимизации риска попадания пыли в подшипник',
]

const theirs = [
	'Высокий риск разрушение корпуса при ударных нагрузках',
	'Малый срок эксплуатации',
	'Отсутствие защиты от агрессивных сред',
	'Большое биение корпуса ролика',
]
</script>
