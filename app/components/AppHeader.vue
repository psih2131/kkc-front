<template>
	<!-- <header
		class="app-header"
		:class="{
			'app-header--down': isDown && !isMenuOpen,
			'app-header--menu': isMenuOpen,
		}"
	>
		<div class="container">
			<NuxtLink class="app-header__logo" to="/" @click="closeMenu">
				<img
					:src="logoSrc"
					:alt="header?.header_logo?.alternativeText || 'Калужские конвейерные системы'"
				>
			</NuxtLink>

			<nav class="app-header__nav" aria-label="Основное меню">
				<ul class="app-header__list">
					<li
						class="app-header__drop"
						:class="{ 'is-open': isDropOpen }"
						@mouseenter="isDropOpen = true"
						@mouseleave="isDropOpen = false"
					>
						<span
							class="app-header__link"
							:class="{ 'app-header__link--active': isProductsActive }"
							aria-haspopup="true"
						>
							Продукция
							<UiIcon class="app-header__chevron" name="chevron" :size="16" />
						</span>
						<ul class="app-header__menu">
							<li><NuxtLink to="/products/konveernye-barabany" active-class="is-active" @click="closeDrop">Барабаны</NuxtLink></li>
							<li><NuxtLink to="/products/konveernye-roliki" active-class="is-active" @click="closeDrop">Ролики</NuxtLink></li>
							<li><NuxtLink to="/products/rolikoopory" active-class="is-active" @click="closeDrop">Роликоопоры</NuxtLink></li>
							<li><NuxtLink to="/products/vintovye-konveery" active-class="is-active" @click="closeDrop">Шнеки</NuxtLink></li>
							<li><NuxtLink to="/products/kovshi" active-class="is-active" @click="closeDrop">Ковши</NuxtLink></li>
						</ul>
					</li>
					<li><NuxtLink class="app-header__link" active-class="app-header__link--active" to="/about">О компании</NuxtLink></li>
					<li><NuxtLink class="app-header__link" active-class="app-header__link--active" to="/production">Производство</NuxtLink></li>
					<li><NuxtLink class="app-header__link" active-class="app-header__link--active" to="/gallery">Галерея</NuxtLink></li>
					<li><NuxtLink class="app-header__link" active-class="app-header__link--active" to="/news">Новости</NuxtLink></li>
					<li><NuxtLink class="app-header__link" active-class="app-header__link--active" to="/contacts">Контакты</NuxtLink></li>
				</ul>
			</nav>

			<div class="app-header__actions">
				<span class="app-header__action-slot">
					<a
						class="app-header__action app-header__action--call"
						:href="header?.phone?.link"
						:aria-label="header?.phone?.value"
						v-html="header?.phone?.svg_icom"
					/>
					<span class="app-header__action-text" aria-hidden="true"><span>{{ header?.phone?.value }}</span></span>
				</span>
				<span class="app-header__action-slot">
					<a
						class="app-header__action app-header__action--mail"
						:href="header?.email?.link"
						:aria-label="header?.email?.value"
						v-html="header?.email?.svg_icom"
					/>
					<span class="app-header__action-text" aria-hidden="true"><span>{{ header?.email?.value }}</span></span>
				</span>
				<button
					type="button"
					class="app-header__burger"
					:class="{ 'is-active': isMenuOpen }"
					:aria-expanded="isMenuOpen"
					:aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
					@click="toggleMenu"
				>
					<div class="app-header__burger-line"></div>
					<div class="app-header__burger-line"></div>
				</button>
			</div>
		</div>

		<div class="app-header__mobile" :class="{ 'is-open': isMenuOpen }">
			<nav class="app-header__mobile-nav" aria-label="Мобильное меню">
				<ul class="app-header__mobile-list">
					<li class="app-header__mobile-group">
						<button
							type="button"
							class="app-header__mobile-link app-header__mobile-link--toggle"
							:class="{ 'is-open': isProductsOpen, 'app-header__mobile-link--active': isProductsActive }"
							@click="isProductsOpen = !isProductsOpen"
						>
							Продукция
							<UiIcon class="app-header__chevron" name="chevron" :size="16" />
						</button>
						<ul class="app-header__mobile-sub" :class="{ 'is-open': isProductsOpen }">
							<li><NuxtLink to="/products/konveernye-barabany" active-class="is-active" @click="closeMenu">Барабаны</NuxtLink></li>
							<li><NuxtLink to="/products/konveernye-roliki" active-class="is-active" @click="closeMenu">Ролики</NuxtLink></li>
							<li><NuxtLink to="/products/rolikoopory" active-class="is-active" @click="closeMenu">Роликоопоры</NuxtLink></li>
							<li><NuxtLink to="/products/vintovye-konveery" active-class="is-active" @click="closeMenu">Шнеки</NuxtLink></li>
							<li><NuxtLink to="/products/kovshi" active-class="is-active" @click="closeMenu">Ковши</NuxtLink></li>
						</ul>
					</li>
					<li><NuxtLink class="app-header__mobile-link" active-class="app-header__mobile-link--active" to="/about" @click="closeMenu">О компании</NuxtLink></li>
					<li><NuxtLink class="app-header__mobile-link" active-class="app-header__mobile-link--active" to="/production" @click="closeMenu">Производство</NuxtLink></li>
					<li><NuxtLink class="app-header__mobile-link" active-class="app-header__mobile-link--active" to="/gallery" @click="closeMenu">Галерея</NuxtLink></li>
					<li><NuxtLink class="app-header__mobile-link" active-class="app-header__mobile-link--active" to="/news" @click="closeMenu">Новости</NuxtLink></li>
					<li><NuxtLink class="app-header__mobile-link" active-class="app-header__mobile-link--active" to="/contacts" @click="closeMenu">Контакты</NuxtLink></li>
				</ul>
			</nav>
		</div>
	</header> -->
</template>

<script setup>
import headerLogo from '~/assets/images/header-logo.svg'

const route = useRoute()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data: headerData } = await useFetch('/api/header-component', {
	baseURL: strapiUrl,
	key: 'header-component',
	query: { populate: '*' },
})

const header = computed(() => headerData.value?.data || null)

const logoSrc = computed(() => {
	const url = header.value?.header_logo?.url
	if (!url) return headerLogo
	if (/^https?:\/\//i.test(url)) return url
	return `${strapiUrl}${url}`
})

const isDown = ref(false)
const isMenuOpen = ref(false)
const isDropOpen = ref(false)
const isProductsOpen = ref(false)
const lastY = ref(0)

const isProductsActive = computed(() => route.path.startsWith('/products'))

function closeDrop() {
	isDropOpen.value = false
}

function toggleMenu() {
	isMenuOpen.value = !isMenuOpen.value
	if (!isMenuOpen.value) isProductsOpen.value = false
	document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

function closeMenu() {
	isMenuOpen.value = false
	isDropOpen.value = false
	isProductsOpen.value = false
	document.body.style.overflow = ''
}

function onScroll() {
	const y = window.scrollY

	if (y > lastY.value && y > 110) {
		isDown.value = true
	} else {
		isDown.value = false
	}

	lastY.value = y
}

watch(() => route.fullPath, closeMenu)

onMounted(() => {
	lastY.value = window.scrollY
	onScroll()
	window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
	window.removeEventListener('scroll', onScroll)
	document.body.style.overflow = ''
})
</script>
