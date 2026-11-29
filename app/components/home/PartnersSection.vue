<template>
	<section class="partners" id="gallery">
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

<style lang="scss" scoped>
@import '~/assets/scss/vars';
@import '~/assets/scss/mixins';

.partners {
	padding: 70px 0 48px;

	&__head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 40px;
		margin-bottom: 48px;

		h2 {
			max-width: 420px;
			font-family: $textFont;
			font-weight: 500;
			font-size: 45px;
			line-height: 50px;
			text-transform: uppercase;
			color: $dark1;
		}

		p {
			max-width: 454px;
			font-family: $textFont;
			font-size: 18px;
			line-height: 1.3;
			color: $dark2;
		}
	}

	&__viewport {
		overflow: hidden;
	}

	&__track {
		display: flex;
		width: max-content;
		animation: partners-move 32s linear infinite;
	}

	&__set {
		display: flex;
	}

	&__card {
		display: grid;
		place-items: center;
		width: 240px;
		height: 130px;
		border: 1px solid #C1D0D6;
		background: transparent;

		img {
			max-width: 165px;
			max-height: 67px;
			width: auto;
			height: auto;
			object-fit: contain;
		}
	}
}

@keyframes partners-move {
	from { transform: translateX(0); }
	to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
	.partners__track {
		animation: none;
	}
}

@media only screen and (max-width: 940px) {
	.partners__head {
		flex-direction: column;

		h2 {
			font-size: 32px;
			line-height: 1.1;
		}
	}
}
</style>
