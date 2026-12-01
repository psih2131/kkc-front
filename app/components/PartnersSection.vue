<template>
	<section class="partners" id="partners">
		<div class="container">
			<div class="partners__head">
				<h2>Наши партнеры</h2>
				<p>Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.</p>
			</div>
		</div>
		<div class="partners__viewport">
			<div class="partners__track">
				<div v-for="copy in 2" :key="copy" class="partners__set">
					<div v-for="(logo, index) in logos" :key="`${copy}-${index}`" class="partners__card">
						<img :src="logo" alt="">
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
const logos = Object.entries(
	import.meta.glob('~/assets/images/partners/pr-*.png', { eager: true, import: 'default' }),
)
	.sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
	.map(([, src]) => src)
</script>
