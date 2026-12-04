<template>
	<Teleport to="body">
		<div v-if="alive" class="intro" :class="{ 'is-fly': flying, 'is-reveal': revealing }">
			<div class="intro__sheet"></div>
			<div class="intro__frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
			<svg ref="logoEl" class="intro__logo" viewBox="0 0 141 55" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ККС">
			<g class="intro__glyph">
				<path d="M14 0.899807L0.5 1V25.3998H5L14 17.3998V0.899807Z" fill="#E73D3D"/>
				<path d="M10 25.3998L33 0.899807H50L27 25.3998H10Z" fill="#E73D3D"/>
				<path d="M5 27.8998H0.5V52.8998H14V37.3998L5 27.8998Z" fill="#E73D3D"/>
				<path d="M28 27.8998H9.5L31 52.8998H50L28 27.8998Z" fill="#E73D3D"/>
				<path d="M63 0.899807H54L48.5 6.89981V25.3998H54L63 17.3998V0.899807Z" fill="#E73D3D"/>
				<path d="M81 0.899807L58 25.3998H74.5L97.5 0.899807H81Z" fill="#E73D3D"/>
				<path d="M53.5 27.8998H48.5V46.8998L54 52.8998H62.5V36.8998L53.5 27.8998Z" fill="#E73D3D"/>
				<path d="M76.5 27.8998H58H57L79.5 52.8998H98.5L76.5 27.8998Z" fill="#E73D3D"/>
				<path d="M93.5 25.3998C96.8774 5.00867 109.246 -1.24581 140 0.899807V14.3998C120.706 13.2365 111 13.3574 107.5 25.3998H93.5Z" fill="#E73D3D"/>
				<path d="M5.21484 27.3994L5.36328 27.5557L14.5 37.2002V53.3994H0V27.3994H5.21484ZM28.2256 27.3994L51.1064 53.3994H30.7705L8.41016 27.3994H28.2256ZM53.707 27.3994L63 36.6924V53.3994H53.7803L48.1318 47.2373L48 47.0947V27.3994H53.707ZM76.7256 27.3994L99.6064 53.3994H79.2773L79.1279 53.2344L55.877 27.3994H76.7256ZM79.7227 52.3994H97.3936L76.2734 28.3994H58.123L79.7227 52.3994ZM49 46.7051L54.2197 52.3994H62V37.1064L53.293 28.3994H49V46.7051ZM31.2285 52.3994H48.8936L27.7734 28.3994H10.5889L31.2285 52.3994ZM1 52.3994H13.5V37.5996L4.78418 28.3994H1V52.3994ZM14.5 17.624L5.19043 25.8994H0V0.503912L13.9961 0.39942L14.5 0.39649V17.624ZM51.1553 0.39942L27.2168 25.8994H8.84473L32.6357 0.557623L32.7832 0.39942H51.1553ZM63.5 0.39942V17.624L54.1904 25.8994H48V6.70508L53.7803 0.39942H63.5ZM98.6553 0.39942L74.7168 25.8994H56.8447L80.6357 0.557623L80.7832 0.39942H98.6553ZM106.252 4.25489C113.742 0.342006 124.645 -0.672369 140.035 0.401373L140.5 0.433599V14.9307L139.97 14.8984C130.3 14.3154 123.138 14.0662 117.955 15.4316C115.381 16.1098 113.321 17.1807 111.693 18.792C110.065 20.4044 108.838 22.5883 107.98 25.5391L107.875 25.8994H92.9102L93.0068 25.3184C94.7117 15.0254 98.7097 8.1952 106.252 4.25489ZM139.5 1.36719C124.386 0.348549 113.869 1.40413 106.715 5.14161C99.6791 8.81736 95.8189 15.1334 94.0947 24.8994H107.13C108.018 22.0058 109.281 19.773 110.989 18.082C112.769 16.3202 114.998 15.1758 117.7 14.4639C122.97 13.0754 130.137 13.3113 139.5 13.8691V1.36719ZM59.1553 24.8994H74.2842L96.3457 1.39942H81.2168L59.1553 24.8994ZM49 7.09278V24.8994H53.8105L62.5 17.1748V1.39942H54.2197L49 7.09278ZM11.1553 24.8994H26.7842L48.8457 1.39942H33.2168L11.1553 24.8994ZM1 1.4961V24.8994H4.81055L13.5 17.1748V1.40235L1 1.4961Z" fill="#E73D3D"/>
				<path d="M93.5 29H107.5C108.38 40.9832 119.267 40.9924 140 41V53.5C108.765 55.0174 95.8284 51.1256 93.5 29Z" fill="#E73D3D"/>
				<path d="M107.966 28.5L108 28.9629C108.214 31.8821 109.033 34.0169 110.412 35.6006C111.795 37.1881 113.785 38.274 116.439 39.0088C121.781 40.4873 129.602 40.4962 140.001 40.5H140.501V53.9766L140.025 53.999C124.418 54.7573 113.253 54.1776 105.695 50.5674C101.896 48.7526 99.0076 46.1725 96.9258 42.6289C94.8493 39.0943 93.5905 34.6265 93.0039 29.0527L92.9453 28.5H107.966ZM94.0615 29.5C94.6624 34.7269 95.875 38.8656 97.7881 42.1221C99.7629 45.4835 102.497 47.9309 106.127 49.665C113.354 53.1172 124.128 53.7452 139.501 53.0215V41.499C129.409 41.4951 121.589 41.4717 116.173 39.9727C113.404 39.2063 111.212 38.0424 109.658 36.2578C108.18 34.5603 107.32 32.3475 107.043 29.5H94.0615Z" fill="#E73D3D"/>
			</g>
			</svg>
			<span class="intro__rule" aria-hidden="true"></span>
			<p class="intro__caption">
				<span v-for="(word, wordIndex) in words" :key="wordIndex" class="intro__word">
					<span
						v-for="(char, charIndex) in word"
						:key="charIndex"
						class="intro__char"
						:class="{
							'is-set': starts[wordIndex] + charIndex < typed,
							'is-fresh': starts[wordIndex] + charIndex === freshIndex,
						}"
					>
						<span class="intro__char-ghost">{{ char }}</span>
						<span class="intro__char-live">{{ display[wordIndex][charIndex] }}</span>
					</span>
				</span>
			</p>
		</div>
	</Teleport>
</template>

<script setup>
const storageKey = 'kkc-intro'
const readPause = 1200
const caption = 'Калужские конвейерные системы'
const chars = 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'
const words = caption.split(' ')
const starts = []
let letterAt = 0
for (const word of words) {
	starts.push(letterAt)
	letterAt += word.length
}
const totalLetters = letterAt
const markWidth = 141
const headerWidth = 284

const alive = ref(true)
const flying = ref(false)
const revealing = ref(false)
const display = ref(words.map(word => word.split('').map(() => '')))
const typed = ref(0)
const freshIndex = computed(() => {
	if (typed.value <= 0 || typed.value >= totalLetters) return -1
	return Math.floor(typed.value) - 1
})
const logoEl = ref(null)

let timer = null
let releaseTimer = null
let watchdog = null
let closed = false
let placedAt = 0

function measureTarget() {
	const img = document.querySelector('.app-header__logo img')
	if (!img) return null

	const rect = img.getBoundingClientRect()
	if (rect.width < 8) return null

	const width = rect.width * (markWidth / headerWidth)
	const height = width * (55 / markWidth)

	return {
		left: rect.left,
		top: rect.top + (rect.height - height) / 2,
		width,
		height,
	}
}

function placeCentered() {
	const logo = logoEl.value
	const target = measureTarget()
	if (!logo || !target) return false

	const startWidth = Math.min(target.width * 1.15, window.innerWidth - 80)
	const scale = startWidth / target.width
	const dx = window.innerWidth / 2 - (target.left + target.width / 2)
	const dy = window.innerHeight / 2 - 36 - (target.top + target.height / 2)

	logo.style.transition = 'none'
	logo.style.left = `${target.left}px`
	logo.style.top = `${target.top}px`
	logo.style.width = `${target.width}px`
	logo.style.height = `${target.height}px`
	logo.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
	if (!placedAt) placedAt = performance.now()
	logo.classList.add('is-placed')
	return true
}

function finish() {
	if (closed) return
	closed = true
	clearInterval(timer)
	clearTimeout(releaseTimer)
	clearTimeout(watchdog)
	sessionStorage.setItem(storageKey, '1')
	document.documentElement.classList.remove('is-intro', 'is-reveal')
	alive.value = false
}

function reveal() {
	if (revealing.value || closed) return
	revealing.value = true
	clearTimeout(releaseTimer)
	document.documentElement.classList.add('is-reveal')
	releaseTimer = window.setTimeout(finish, 700)
}

function fly() {
	const logo = logoEl.value
	if (!logo) {
		reveal()
		return
	}

	const done = () => {
		logo.removeEventListener('transitionend', onEnd)
		reveal()
	}
	const onEnd = (event) => {
		if (event.propertyName !== 'transform') return
		done()
	}

	logo.addEventListener('transitionend', onEnd)
	releaseTimer = window.setTimeout(done, 1100)
	logo.style.transition = 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)'
	logo.style.transform = 'translate(0px, 0px) scale(1)'
}

function beginFlight() {
	if (flying.value || closed) return
	if (!placeCentered()) {
		window.setTimeout(beginFlight, 50)
		return
	}
	flying.value = true
	requestAnimationFrame(() => {
		requestAnimationFrame(fly)
	})
}

function onCaptionDone() {
	releaseTimer = window.setTimeout(() => {
		if (document.readyState === 'complete') beginFlight()
		else window.addEventListener('load', beginFlight, { once: true })
	}, readPause)
}

function writeCaption() {
	const finalWords = words.map(word => [...word])

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		display.value = finalWords
		typed.value = totalLetters
		onCaptionDone()
		return
	}

	const total = caption.replaceAll(' ', '').length
	let step = 0

	clearInterval(timer)
	timer = setInterval(() => {
		let index = 0

		display.value = finalWords.map(word => word.map((char) => {
			const current = index
			index += 1
			if (current < step) return char
			return chars[Math.floor(Math.random() * chars.length)]
		}))

		typed.value = step

		if (step >= total) {
			clearInterval(timer)
			timer = null
			display.value = finalWords
			typed.value = totalLetters
			onCaptionDone()
		}

		step += 1.4
	}, 16)
}

function onResize() {
	if (flying.value) return
	if (placedAt && performance.now() - placedAt < 1000) return
	placeCentered()
}

onMounted(() => {
	if (!document.documentElement.classList.contains('is-intro')) {
		alive.value = false
		return
	}

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		finish()
		return
	}

	watchdog = window.setTimeout(finish, 8000)
	window.addEventListener('resize', onResize)

	nextTick(() => {
		placeCentered()
		window.setTimeout(writeCaption, 700)
	})
})

onBeforeUnmount(() => {
	clearInterval(timer)
	clearTimeout(releaseTimer)
	clearTimeout(watchdog)
	window.removeEventListener('resize', onResize)
	window.removeEventListener('load', beginFlight)
})
</script>
