<template>
	<header
		class="app-header"
		:class="{
			'app-header--down': isDown && !isMenuOpen,
			'app-header--menu': isMenuOpen,
		}"
	>
		<div class="container">
			<NuxtLink class="app-header__logo" to="/" @click="closeMenu">
				<img :src="headerLogo" alt="Калужские конвейерные системы">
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
					<a class="app-header__action app-header__action--call" href="tel:+74842551119" aria-label="+7 484 255-11-19">
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M3.83221 4H8.32216L9.76937 7.61803L7.44449 9.16795C7.16629 9.35342 6.99919 9.66565 6.99919 10C7.00173 10.0936 6.99919 10.001 6.99919 10.001L6.99919 10.002L6.9992 10.0043L6.99923 10.0093L6.99938 10.0217C6.99952 10.0309 6.99977 10.0421 7.0002 10.0552C7.00104 10.0814 7.00257 10.1153 7.00531 10.1564C7.01078 10.2385 7.0211 10.3494 7.04049 10.4852C7.07925 10.7565 7.15447 11.1281 7.30051 11.5662C7.59374 12.4459 8.16992 13.5849 9.29208 14.7071C10.4142 15.8293 11.5533 16.4054 12.433 16.6987C12.8711 16.8447 13.2427 16.9199 13.514 16.9587C13.6497 16.9781 13.7607 16.9884 13.8428 16.9939C13.8839 16.9966 13.9178 16.9981 13.944 16.999C13.9571 16.9994 13.9683 16.9997 13.9775 16.9998L13.9899 17L13.9949 17L13.9971 17L13.9982 17C13.9982 17 14.1098 16.9939 13.9992 17C14.378 17 14.7242 16.786 14.8936 16.4472L15.5633 15.1078L19.9992 15.8471V20.167C17.8881 20.4723 12.1866 20.7732 7.7063 16.2929C3.226 11.8126 3.52691 6.1111 3.83221 4ZM9.07284 10.4861L10.8788 9.28213C11.6657 8.75751 11.9776 7.75338 11.6263 6.87525L10.1791 3.25722C9.87538 2.4979 9.13996 2 8.32216 2H3.77996C2.87145 2 2.01628 2.63116 1.86713 3.6169C1.52782 5.8595 1.06597 12.481 6.29208 17.7071C11.5182 22.9332 18.1397 22.4714 20.3823 22.1321C21.368 21.9829 21.9992 21.1277 21.9992 20.2192V15.8471C21.9992 14.8694 21.2924 14.0351 20.328 13.8743L15.8921 13.135C15.026 12.9907 14.1671 13.4281 13.7745 14.2134L13.428 14.9064C13.3191 14.8796 13.1975 14.8453 13.0654 14.8013C12.4451 14.5946 11.5841 14.1707 10.7063 13.2929C9.82846 12.4151 9.40464 11.5541 9.19787 10.9338C9.142 10.7662 9.10178 10.6154 9.07284 10.4861Z" fill="white"/>
						</svg>
					</a>
					<span class="app-header__action-text" aria-hidden="true"><span>+7 484 255-11-19</span></span>
				</span>
				<span class="app-header__action-slot">
					<a class="app-header__action app-header__action--mail" href="mailto:info@kks-kaluga.ru" aria-label="info@kks-kaluga.ru">
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M2 6C2 4.89543 2.89543 4 4 4H20C21.1046 4 22 4.89543 22 6V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V6ZM5.51859 6L12 11.6712L18.4814 6H5.51859ZM20 7.32877L12.6585 13.7526C12.2815 14.0825 11.7185 14.0825 11.3415 13.7526L4 7.32877V18H20V7.32877Z" fill="#1F1F1F"/>
						</svg>
					</a>
					<span class="app-header__action-text" aria-hidden="true"><span>info@kks-kaluga.ru</span></span>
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
	</header>
</template>

<script setup>
import headerLogo from '~/assets/images/header-logo.svg'

const route = useRoute()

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
