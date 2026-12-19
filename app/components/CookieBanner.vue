<template>
	<Transition name="cookie-banner">
		<div
			v-if="bannerOpen && cookie"
			class="cookie-banner"
			role="dialog"
			aria-live="polite"
			:aria-label="cookie.title"
		>
			<div class="cookie-banner__frame">
				<div class="cookie-banner__inner">
					<div class="cookie-banner__copy">
						<p class="cookie-banner__eyebrow">{{ cookie.title }}</p>
						<MarkdownText class="cookie-banner__text" :text="cookie.text" />
					</div>

					<div class="cookie-banner__actions">
						<button type="button" class="cookie-banner__settings" @click="openSettings">
							Настроить
						</button>
						<button type="button" class="cookie-banner__accept" @click="close">
							Принять
						</button>
					</div>
				</div>
			</div>
		</div>
	</Transition>
</template>

<script setup>
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/cookie-component', {
	baseURL: strapiUrl,
	key: 'cookie-component',
})

const cookie = computed(() => data.value?.data || null)
const { bannerOpen, openSettings, closeBanner } = useCookieSettings()

function close() {
	closeBanner()
}
</script>
