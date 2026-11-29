<template>
	<article class="news-card">
		<div class="news-card__body">
			<span class="news-card__tag">{{ tag }}</span>
			<h3>{{ title }}</h3>
			<p>{{ text }}</p>
			<NuxtLink class="news-card__more" :to="to" aria-label="Открыть новость">
				<UiIcon name="arrow-up" :size="18" />
			</NuxtLink>
		</div>
		<div class="news-card__photo">
			<img :src="image" :alt="title">
			<div class="news-card__stripes" aria-hidden="true">
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
			</div>
		</div>
	</article>
</template>

<script setup>
defineProps({
	tag: {
		type: String,
		default: 'СРО',
	},
	title: {
		type: String,
		required: true,
	},
	text: {
		type: String,
		required: true,
	},
	image: {
		type: String,
		required: true,
	},
	to: {
		type: String,
		default: '/',
	},
})
</script>

<style lang="scss" scoped>
@import '~/assets/scss/vars';
@import '~/assets/scss/mixins';

.news-card {
	display: flex;
	flex-direction: column;
	min-height: 458px;
	background: transparent;

	&__body {
		position: relative;
		height: 295px;
		padding: 35px 35px 24px;
		background: $grey1;
		clip-path: polygon(25px 0, 100% 0, 100% 100%, 0 100%, 0 25px);
	}

	&__tag {
		display: inline-grid;
		place-items: center;
		min-width: 68px;
		height: 30px;
		padding: 0 10px;
		background: $red1;
		color: $white1;
		font-family: $textFont;
		font-size: 18px;
		letter-spacing: 0.02em;
	}

	h3 {
		margin-top: 18px;
		max-width: 385px;
		font-family: $textFont;
		font-weight: 400;
		font-size: 26px;
		line-height: 1.16;
		text-transform: uppercase;
		color: $dark1;
	}

	p {
		margin-top: 18px;
		max-width: 304px;
		font-family: $textFont;
		font-size: 16px;
		line-height: 1.2;
		color: $textMuted;
	}

	&__more {
		position: absolute;
		right: 24px;
		bottom: 24px;
		display: grid;
		place-items: center;
		width: 46px;
		height: 46px;
		color: $dark1;
		background: $pageBg;
		@include chamfer-tl-br(5px, 10px);
	}

	&__photo {
		position: relative;
		height: 163px;
		margin-top: 0;
		overflow: hidden;

		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	&__stripes {
		position: absolute;
		inset: 0;
		pointer-events: none;

		span {
			position: absolute;
			top: 0;
			bottom: 0;
			background: $pageBg;

			&:nth-child(1) { right: 17px; width: 4px; }
			&:nth-child(2) { right: 35px; width: 4px; }
			&:nth-child(3) { right: 53px; width: 4px; }
			&:nth-child(4) { right: 67px; width: 2px; }
			&:nth-child(5) { right: 79px; width: 2px; }
			&:nth-child(6) { right: 91px; width: 1px; }
			&:nth-child(7) { right: 98px; width: 1px; }
			&:nth-child(8) { right: 104px; width: 1px; }
		}
	}
}
</style>
