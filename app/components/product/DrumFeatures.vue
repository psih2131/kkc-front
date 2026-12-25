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
					<h2>{{ data.sec_title }}</h2>
					<p>{{ data.sec_text }}</p>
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
const props = defineProps({
	data: { type: Object, required: true },
})

const positions = [
	{ x: '27.145%', y: '11.561%' },
	{ x: '80.282%', y: '0' },
	{ x: '49.449%', y: '46.994%' },
	{ x: '80.282%', y: '39.595%' },
	{ x: '33.611%', y: '86.387%' },
]

const points = computed(() => positions.map((position, index) => {
	const num = index + 1
	const item = props.data[`features_item_${num}`]
	return item && { ...position, num, title: item.title, text: item.text }
}).filter(Boolean))

const active = ref(points.value[0]?.num)
</script>
