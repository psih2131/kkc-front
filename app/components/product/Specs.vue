<template>
	<section
		class="product-specs"
		:class="{
			'product-specs--cream': data.cream,
			'product-specs--wash': data.wash,
			'product-specs--price-mid': data.priceScale === 'mid',
			'product-specs--price-drum': data.priceScale === 'drum',
		}"
		id="specs"
	>
		<div class="product-specs__bar" aria-hidden="true"></div>
		<div class="container product-specs__grid">
			<div class="product-specs__board">
				<article v-for="metric in data.metrics" :key="metric.label" class="product-specs__cell">
					<p class="product-specs__value">{{ metric.value }} <small v-if="metric.unit">{{ metric.unit }}</small></p>
					<p class="product-specs__label">{{ metric.label }}</p>
				</article>
				<article class="product-specs__cell product-specs__cell--list" :class="{ 'product-specs__cell--options': data.optionsTitle }">
					<p v-if="data.optionsTitle" class="product-specs__options">{{ data.optionsTitle }}</p>
					<ul>
						<li v-for="item in data.points" :key="item">
							<UiIcon name="plus" :size="24" />
							<span>{{ item }}</span>
						</li>
					</ul>
				</article>
				<article class="product-specs__cell product-specs__cell--price">
					<p class="product-specs__price">
						<small v-if="data.price.from">{{ data.price.from }}</small>
						{{ data.price.amount }}
						<span>{{ data.price.unit }}</span>
						<small>{{ data.price.per }}</small>
					</p>
					<a class="product-btn product-btn--dark" :href="data.more.href">
						{{ data.more.label }}
						<UiIcon name="arrow-up" :size="24" />
					</a>
				</article>
			</div>

			<div class="product-specs__view">
				<h2 v-html="data.title"></h2>
				<div class="product-specs__photo" :style="data.photo">
					<img :src="data.image" :alt="data.imageAlt">
					<span
						v-for="(hot, index) in data.hots"
						:key="index"
						class="product-specs__hot"
						:style="{ left: hot.left, top: hot.top }"
						aria-hidden="true"
					>
						<UiIcon name="plus" :size="12" />
					</span>
				</div>
				<span class="product-specs__pill" :style="data.pill">
					{{ data.pillLabel }}
					<i><UiIcon name="plus" :size="12" /></i>
				</span>
			</div>
		</div>
	</section>
</template>

<script setup>
defineProps({
	data: { type: Object, required: true },
})
</script>
