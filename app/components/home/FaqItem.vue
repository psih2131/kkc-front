<template>
	<article class="faq-item" :class="{ 'is-open': open }">
		<button class="faq-item__head" type="button" :aria-expanded="open" @click="open = !open">
			<span class="faq-item__num">{{ number }}</span>
			<span class="faq-item__question">{{ question }}</span>
			<span class="faq-item__toggle" aria-hidden="true">
				<UiIcon name="plus" :size="22" />
			</span>
		</button>
		<Vue3SlideUpDown v-model="open" :duration="280">
			<div class="faq-item__answer">
				<p>{{ answer }}</p>
			</div>
		</Vue3SlideUpDown>
	</article>
</template>

<script setup>
import { Vue3SlideUpDown } from 'vue3-slide-up-down'

const props = defineProps({
	number: {
		type: String,
		required: true,
	},
	question: {
		type: String,
		required: true,
	},
	answer: {
		type: String,
		required: true,
	},
	defaultOpen: {
		type: Boolean,
		default: false,
	},
})

const open = ref(props.defaultOpen)
</script>

<style lang="scss" scoped>
@import '~/assets/scss/vars';
@import '~/assets/scss/mixins';

.faq-item {
	border-bottom: 1px solid $grey2;

	&__head {
		display: grid;
		grid-template-columns: 48px 1fr 46px;
		align-items: center;
		gap: 16px;
		width: 100%;
		min-height: 58px;
		padding: 12px 0;
		background: transparent;
		text-align: left;
		font: inherit;
		color: inherit;
	}

	&__num {
		font-family: $mainFont;
		font-size: 18px;
		line-height: 1;
		color: $textMuted;
	}

	&__question {
		font-family: $textFont;
		font-weight: 500;
		font-size: 20px;
		line-height: 1.15;
		color: $dark1;
	}

	&__toggle {
		display: grid;
		place-items: center;
		width: 46px;
		height: 46px;
		color: $dark1;
		transition: transform 0.28s ease;
	}

	&__answer {
		max-width: 626px;
		padding: 0 62px 22px 64px;
		font-family: $textFont;
		font-size: 16px;
		line-height: 1.2;
		color: $dark2;
	}

	&.is-open {
		.faq-item__num {
			color: $red1;
		}

		.faq-item__toggle {
			transform: rotate(45deg);
		}
	}
}
</style>
