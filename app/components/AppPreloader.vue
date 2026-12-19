<template>
	<div
		class="route-loader"
		:class="{ 'is-on': shown }"
		:aria-hidden="shown ? 'false' : 'true'"
	>
		<p class="sr-only" role="status">{{ shown ? 'Загрузка страницы' : '' }}</p>
		<svg class="route-loader__mark" viewBox="0 0 48 48" aria-hidden="true">
			<circle class="route-loader__track" cx="24" cy="24" r="18"></circle>
			<circle class="route-loader__arc" cx="24" cy="24" r="18"></circle>
		</svg>
	</div>
</template>

<script setup>
const router = useRouter()
const nuxtApp = useNuxtApp()
const shown = ref(false)
let pending = false
let hideTimer = 0
let watchdog = 0

function clearTimers() {
	clearTimeout(hideTimer)
	clearTimeout(watchdog)
}

function show() {
	clearTimers()
	pending = true
	shown.value = true
	watchdog = window.setTimeout(hide, 8000)
}

function finish() {
	if (!pending) return
	clearTimeout(watchdog)
	clearTimeout(hideTimer)
	hideTimer = window.setTimeout(hide, 700)
}

function hide() {
	pending = false
	shown.value = false
}

function isInternalLink(event) {
	if (event.defaultPrevented || event.button !== 0) return false
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false

	const target = event.target
	if (!(target instanceof Element)) return false

	const link = target.closest('a[href]')
	if (!link) return false
	if (link.target && link.target !== '_self') return false
	if (link.hasAttribute('download') || link.hasAttribute('data-fancybox')) return false

	const href = link.getAttribute('href') || ''
	if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return false

	let url
	try {
		url = new URL(link.href, window.location.origin)
	} catch {
		return false
	}

	if (url.origin !== window.location.origin) return false
	if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return false
	if (url.pathname === window.location.pathname && url.search === window.location.search) return false

	return true
}

function onClick(event) {
	if (isInternalLink(event)) show()
}

onMounted(() => {
	document.addEventListener('click', onClick, true)
})

onBeforeUnmount(() => {
	document.removeEventListener('click', onClick, true)
	clearTimers()
})

nuxtApp.hook('page:finish', finish)
nuxtApp.hook('page:loading:end', finish)

router.afterEach((to, from, failure) => {
	if (failure) {
		hide()
		return
	}
	if (to.path === from.path) finish()
})
</script>
