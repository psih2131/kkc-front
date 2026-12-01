<template>
	<NuxtLink
		class="cut-link"
		:to="to"
		:aria-label="text"
		@mouseenter="scramble"
		@mouseleave="scramble"
		@focus="scramble"
		@blur="scramble"
	>
		<span class="cut-link__label">
			<span class="cut-link__ghost">{{ text }}</span>
			<span class="cut-link__live">{{ display }}</span>
		</span>
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
			<path d="M8 7C8 6.44772 8.44772 6 9 6L17 6C17.5523 6 18 6.44772 18 7V15C18 15.5523 17.5523 16 17 16C16.4477 16 16 15.5523 16 15V9.41421L7.70711 17.7071C7.31658 18.0976 6.68342 18.0976 6.29289 17.7071C5.90237 17.3166 5.90237 16.6834 6.29289 16.2929L14.5858 8L9 8C8.44772 8 8 7.55228 8 7Z" fill="currentColor"/>
		</svg>
	</NuxtLink>
</template>

<script setup>
const props = defineProps({
	text: {
		type: String,
		required: true,
	},
	to: {
		type: [String, Object],
		required: true,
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
