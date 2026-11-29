<template>
	<section class="screw-compare" id="compare">
		<div class="screw-compare__line screw-compare__line--top" aria-hidden="true"></div>
		<div class="screw-compare__line screw-compare__line--bottom" aria-hidden="true"></div>
		<div class="screw-compare__rail" style="--x: 190px" aria-hidden="true"></div>
		<div class="screw-compare__rail" style="--x: 647px" aria-hidden="true"></div>
		<div class="screw-compare__rail" style="--x: 1740px" aria-hidden="true"></div>
		<div class="screw-compare__rail" style="--x: 1795px" aria-hidden="true"></div>
		<div class="screw-compare__rail" style="--x: 1848px" aria-hidden="true"></div>
		<i class="screw-compare__dot" style="--x: 190px; --y: 0" aria-hidden="true"></i>
		<i class="screw-compare__dot" style="--x: 647px; --y: 0" aria-hidden="true"></i>
		<i class="screw-compare__dot" style="--x: 1740px; --y: 0" aria-hidden="true"></i>
		<i class="screw-compare__dot" style="--x: 1795px; --y: 0" aria-hidden="true"></i>
		<i class="screw-compare__dot" style="--x: 1848px; --y: 0" aria-hidden="true"></i>
		<i class="screw-compare__dot" style="--x: 647px; --y: 100%" aria-hidden="true"></i>
		<i class="screw-compare__dot" style="--x: 1740px; --y: 100%" aria-hidden="true"></i>
		<i class="screw-compare__dot" style="--x: 1795px; --y: 100%" aria-hidden="true"></i>
		<i class="screw-compare__dot" style="--x: 1848px; --y: 100%" aria-hidden="true"></i>
		<div class="container">
			<div class="screw-compare__top">
				<h2>Сравнение нашего винтового конвеера с другими производителями</h2>
				<div class="screw-compare__shot">
					<img src="~/assets/images/products/konveery/compare.png" alt="Винтовой конвеер в разрезе">
					<span v-for="pin in pins" :key="pin.label" class="screw-compare__pin" :style="pin.style">{{ pin.label }}</span>
				</div>
			</div>
			<div class="screw-compare__table">
				<div class="screw-compare__head">
					<p>Винтовые конвееры</p>
					<p>Другие производители винтовых конвееров</p>
				</div>
				<div class="screw-compare__rows">
					<template v-for="row in rows" :key="row">
						<article class="screw-compare__row screw-compare__row--ours">
							<i>{{ row }}</i>
							<p>{{ point }}</p>
						</article>
						<article class="screw-compare__row">
							<i><UiIcon name="cross" :size="16" /></i>
							<p>{{ point }}</p>
						</article>
					</template>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
const point = 'Устанавливаем конический редуктор с высоким КПД и надежностью. Возможны разные исполнения приводов и компоновки для удобства размещения.'
const rows = [1, 2, 3, 4, 5]
const pins = [
	{ label: '1-2', style: { left: '30px', top: '40px' } },
	{ label: '3', style: { left: '333px', top: '109px' } },
	{ label: '4', style: { left: '473px', top: '14px' } },
	{ label: '5', style: { left: '622px', top: '14px' } },
	{ label: '6', style: { left: '778px', top: '104px' } },
]
</script>
