<template>
	<article class="faq-item" :class="{ 'is-open': open }">
		<button class="faq-item__head" type="button" :aria-expanded="open" @click="open = !open">
			<span class="faq-item__num">{{ number }}</span>
			<span class="faq-item__question">{{ question }}</span>
			<span class="faq-item__toggle" aria-hidden="true">
				<UiIcon name="arrow-up" :size="18" />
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
