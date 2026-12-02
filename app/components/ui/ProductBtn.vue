<template>
	<NuxtLink
		v-if="to"
		class="product-btn"
		:class="dark && 'product-btn--dark'"
		:to="to"
		:aria-label="text"
		@mouseenter="scramble"
		@mouseleave="scramble"
		@focus="scramble"
		@blur="scramble"
	>
		<span class="product-btn__label">
			<span class="product-btn__ghost">{{ text }}</span>
			<span class="product-btn__live">{{ display }}</span>
		</span>
		<UiIcon :name="icon" :size="24" />
	</NuxtLink>
	<button
		v-else
		type="button"
		class="product-btn"
		:class="dark && 'product-btn--dark'"
		:aria-label="text"
		@mouseenter="scramble"
		@mouseleave="scramble"
		@focus="scramble"
		@blur="scramble"
	>
		<span class="product-btn__label">
			<span class="product-btn__ghost">{{ text }}</span>
			<span class="product-btn__live">{{ display }}</span>
		</span>
		<UiIcon :name="icon" :size="24" />
	</button>
</template>

<script setup>
const props = defineProps({
	text: {
		type: String,
		required: true,
	},
	to: {
		type: [String, Object],
		default: null,
	},
	icon: {
		type: String,
		default: 'enter',
	},
	dark: {
		type: Boolean,
		default: false,
	},
})

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%@*'

const display = ref(props.text)
let timer = null

function scramble() {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

	const target = props.text
	let step = 0

	clearInterval(timer)
	timer = setInterval(() => {
		display.value = target
			.split('')
			.map((char, index) => {
				if (char === ' ') return ' '
				if (index < step) return target[index]
				return CHARS[Math.floor(Math.random() * CHARS.length)]
			})
			.join('')

		if (step >= target.length) {
			clearInterval(timer)
			timer = null
			display.value = target
		}

		step += 0.55
	}, 21)
}

function reset() {
	clearInterval(timer)
	timer = null
	display.value = props.text
}

watch(() => props.text, (value) => {
	reset()
	display.value = value
})

onBeforeUnmount(() => {
	clearInterval(timer)
})
</script>
