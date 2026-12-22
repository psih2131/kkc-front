<template>
	<a
		class="product-btn product-btn--dark download-btn"
		:href="href"
		:download="download === true ? '' : download || undefined"
		:aria-label="text"
		@click="downloadFile"
		@mouseenter="scramble"
		@mouseleave="scramble"
		@focus="scramble"
		@blur="scramble"
	>
		<span class="product-btn__label">
			<span class="product-btn__ghost">{{ text }}</span>
			<span class="product-btn__live">{{ display }}</span>
		</span>
		<svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
			<path d="M12 2C12.5523 2 13 2.44772 13 3V13.5858L15.2929 11.2929C15.6834 10.9024 16.3166 10.9024 16.7071 11.2929C17.0976 11.6834 17.0976 12.3166 16.7071 12.7071L12.7071 16.7071C12.3166 17.0976 11.6834 17.0976 11.2929 16.7071L7.29289 12.7071C6.90237 12.3166 6.90237 11.6834 7.29289 11.2929C7.68342 10.9024 8.31658 10.9024 8.70711 11.2929L11 13.5858V3C11 2.44772 11.4477 2 12 2ZM5 17C5.55228 17 6 17.4477 6 18V20H18V18C18 17.4477 18.4477 17 19 17C19.5523 17 20 17.4477 20 18V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V18C4 17.4477 4.44772 17 5 17Z" fill="currentColor"/>
		</svg>
	</a>
</template>

<script setup>
const props = defineProps({
	text: {
		type: String,
		required: true,
	},
	href: {
		type: String,
		required: true,
	},
	download: {
		type: [Boolean, String],
		default: false,
	},
})

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%@*'

const display = ref(props.text)
let timer = null

async function downloadFile(event) {
	const link = event.currentTarget
	if (!props.download || link.origin === window.location.origin) return
	if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return

	// Браузер игнорирует download для прямой ссылки на другой домен или порт Strapi.
	event.preventDefault()
	try {
		const response = await fetch(link.href)
		if (!response.ok) throw new Error(`HTTP ${response.status}`)
		const file = document.createElement('a')
		file.href = URL.createObjectURL(await response.blob())
		file.download = link.download || link.pathname.split('/').pop()
		file.click()
		setTimeout(() => URL.revokeObjectURL(file.href), 60000)
	} catch {
		window.location.assign(link.href)
	}
}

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
