const STORAGE_KEY = 'kkc-cookie-analytics'

export function useCookieSettings() {
	const bannerOpen = useState('cookie-banner-open', () => true)
	const settingsOpen = useState('cookie-settings-open', () => false)
	const openedFromBanner = useState('cookie-settings-from-banner', () => false)
	const analyticsAllowed = useState('cookie-analytics-allowed', () => false)

	onMounted(() => {
		analyticsAllowed.value = localStorage.getItem(STORAGE_KEY) === '1'
	})

	function openSettings() {
		openedFromBanner.value = bannerOpen.value
		bannerOpen.value = false
		settingsOpen.value = true
	}

	function closeSettings() {
		settingsOpen.value = false
		if (openedFromBanner.value) bannerOpen.value = true
	}

	function closeBanner() {
		bannerOpen.value = false
	}

	function saveSettings() {
		settingsOpen.value = false
		bannerOpen.value = false
		openedFromBanner.value = false
	}

	function setAnalytics(value) {
		analyticsAllowed.value = value
		localStorage.setItem(STORAGE_KEY, value ? '1' : '0')
	}

	return {
		bannerOpen,
		settingsOpen,
		analyticsAllowed,
		openSettings,
		closeSettings,
		closeBanner,
		saveSettings,
		setAnalytics,
	}
}
