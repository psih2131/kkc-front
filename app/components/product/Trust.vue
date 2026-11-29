<template>
	<section class="product-trust">
		<div class="product-trust__line product-trust__line--top" aria-hidden="true"></div>
		<div class="product-trust__rail" aria-hidden="true"></div>
		<div class="container product-trust__grid">
			<div class="product-trust__copy">
				<h2>{{ data.title }}</h2>
				<p>{{ data.text }}</p>
			</div>
			<div class="product-trust__cards">
				<article
					v-for="(card, index) in data.cards"
					:key="index"
					class="product-trust__card"
					:class="{ 'product-trust__card--accent': card.accent, 'product-trust__card--fit': card.fit }"
				>
					<p>{{ card.value }}<b v-if="card.mark">{{ card.mark }}</b></p>
					<span :style="card.noteWidth ? { maxWidth: `${card.noteWidth}px`, lineHeight: '20px' } : null">{{ card.note }}</span>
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
