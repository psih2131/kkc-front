<template>
	<section class="product-trust">
		<div class="product-trust__line product-trust__line--top" aria-hidden="true"></div>
		<div class="product-trust__rail" aria-hidden="true"></div>
		<div class="product-trust__rail product-trust__rail--right" aria-hidden="true"></div>
		<div class="container product-trust__grid">
			<div class="product-trust__copy">
				<h2>{{ data.title }}</h2>
				<p>{{ data.text }}</p>
			</div>
			<div class="product-trust__cards">
				<article
					class="product-trust__card"
					:class="{ 'product-trust__card--fit': data.cards[0].fit }"
				>
					<p>{{ data.cards[0].value }}<b v-if="data.cards[0].mark">{{ data.cards[0].mark }}</b></p>
					<span :style="data.cards[0].noteWidth ? { maxWidth: `${data.cards[0].noteWidth}px`, lineHeight: '20px' } : null">{{ data.cards[0].note }}</span>
				</article>
				<article
					class="product-trust__card product-trust__card--accent"
					:class="{ 'product-trust__card--fit': data.cards[1].fit }"
				>
					<p>{{ data.cards[1].value }}<b v-if="data.cards[1].mark">{{ data.cards[1].mark }}</b></p>
					<span :style="data.cards[1].noteWidth ? { maxWidth: `${data.cards[1].noteWidth}px`, lineHeight: '20px' } : null">{{ data.cards[1].note }}</span>
				</article>
			</div>
		</div>
		<div class="product-trust__line product-trust__line--bottom" aria-hidden="true"></div>
	</section>
</template>

<script setup>
defineProps({
	data: { type: Object, required: true },
})
</script>
