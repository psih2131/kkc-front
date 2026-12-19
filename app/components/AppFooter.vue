<template>
	<footer class="app-footer">
		<div class="app-footer__cap" aria-hidden="true"></div>
		<div class="container">
			<div class="app-footer__top">
				<div class="app-footer__brand">
					<NuxtLink class="app-footer__logo" to="/">
						<img
							:src="logoSrc"
							:alt="footer?.logo?.alternativeText || 'Калужские конвейерные системы'"
							:width="footer?.logo?.width || 280"
							:height="footer?.logo?.height || 55"
						>
					</NuxtLink>
					<p class="app-footer__about">{{ footer?.text_1 }}</p>
					<div class="app-footer__ids">
						<p>
							<span>ИНН/КПП</span>
							<b v-for="(line, index) in textLines(footer?.text_2)" :key="index">{{ line }}</b>
						</p>
						<p>
							<span>ОГРН</span>
							<b v-for="(line, index) in textLines(footer?.text_3)" :key="index">{{ line }}</b>
						</p>
					</div>
				</div>

				<nav aria-label="Продукция">
					<p class="app-footer__title">Продукция</p>
					<ul class="app-footer__list">
						<li><NuxtLink to="/products/konveernye-barabany" active-class="is-active">Барабаны</NuxtLink></li>
						<li><NuxtLink to="/products/konveernye-roliki" active-class="is-active">Ролики</NuxtLink></li>
						<li><NuxtLink to="/products/rolikoopory" active-class="is-active">Роликоопоры</NuxtLink></li>
						<li><NuxtLink to="/products/vintovye-konveery" active-class="is-active">Шнеки</NuxtLink></li>
						<li><NuxtLink to="/products/kovshi" active-class="is-active">Ковши</NuxtLink></li>
					</ul>
				</nav>

				<nav aria-label="Услуги">
					<p class="app-footer__title">Услуги</p>
					<ul class="app-footer__list">
						<li><NuxtLink to="/#production">Проэктирывание</NuxtLink></li>
						<li><NuxtLink to="/#production">Производство</NuxtLink></li>
						<li><NuxtLink to="/#production">Монтаж</NuxtLink></li>
						<li><NuxtLink to="/#production">Обслуживание</NuxtLink></li>
					</ul>
				</nav>

				<nav aria-label="Компания">
					<p class="app-footer__title">Компания</p>
					<ul class="app-footer__list">
						<li><NuxtLink to="/about" active-class="is-active">О компании</NuxtLink></li>
						<li><NuxtLink to="/production" active-class="is-active">Производство</NuxtLink></li>
						<li><NuxtLink to="/gallery" active-class="is-active">Галерея</NuxtLink></li>
						<li><NuxtLink to="/news" active-class="is-active">Новости</NuxtLink></li>
						<li><NuxtLink to="/contacts" active-class="is-active">Контакты</NuxtLink></li>
					</ul>
				</nav>

				<div class="app-footer__card">
					<div class="app-footer__card-wrapper">
						<p
							v-for="item in footer?.footer_contacts || []"
							:key="item.id"
							class="app-footer__contact app-footer__contact-red"
						>
							<span aria-hidden="true" v-html="item.svg_icom" />
							<a :href="item.link">{{ item.value }}</a>
						</p>
						<p class="app-footer__contact app-footer__contact-white">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M10.0119 1.66797C6.3401 1.66797 3.33594 4.66797 3.33594 8.33464C3.33594 12.8346 9.17736 17.918 9.42771 18.168C9.59461 18.2513 9.84495 18.3346 10.0119 18.3346C10.1787 18.3346 10.4291 18.2513 10.596 18.168C10.8463 17.918 16.6878 12.8346 16.6878 8.33464C16.6878 4.66797 13.6836 1.66797 10.0119 1.66797ZM10.0119 16.418C8.25942 14.7513 5.00492 11.168 5.00492 8.33464C5.00492 5.58464 7.25804 3.33464 10.0119 3.33464C12.7657 3.33464 15.0188 5.58464 15.0188 8.33464C15.0188 11.0846 11.7643 14.7513 10.0119 16.418ZM10.0119 5.0013C8.17597 5.0013 6.67389 6.5013 6.67389 8.33464C6.67389 10.168 8.17597 11.668 10.0119 11.668C11.8477 11.668 13.3498 10.168 13.3498 8.33464C13.3498 6.5013 11.8477 5.0013 10.0119 5.0013ZM10.0119 10.0013C9.09391 10.0013 8.34287 9.2513 8.34287 8.33464C8.34287 7.41797 9.09391 6.66797 10.0119 6.66797C10.9298 6.66797 11.6808 7.41797 11.6808 8.33464C11.6808 9.2513 10.9298 10.0013 10.0119 10.0013Z" fill="white" fill-opacity="0.59"/>
							</svg>

							<span>{{ footer?.address }}</span>
						</p>
						<p class="app-footer__contact app-footer__contact-white">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M10.0129 3.33464C6.32586 3.33464 3.33695 6.3194 3.33695 10.0013C3.33695 13.6832 6.32586 16.668 10.0129 16.668C13.6999 16.668 16.6888 13.6832 16.6888 10.0013C16.6888 6.3194 13.6999 3.33464 10.0129 3.33464ZM1.66797 10.0013C1.66797 5.39893 5.4041 1.66797 10.0129 1.66797C14.6216 1.66797 18.3578 5.39893 18.3578 10.0013C18.3578 14.6037 14.6216 18.3346 10.0129 18.3346C5.4041 18.3346 1.66797 14.6037 1.66797 10.0013ZM10.0129 5.0013C10.4737 5.0013 10.8473 5.3744 10.8473 5.83464V9.65612L13.1064 11.912C13.4323 12.2375 13.4323 12.7651 13.1064 13.0906C12.7805 13.416 12.2521 13.416 11.9263 13.0906L9.42279 10.5906C9.26629 10.4343 9.17837 10.2223 9.17837 10.0013V5.83464C9.17837 5.3744 9.55198 5.0013 10.0129 5.0013Z" fill="white" fill-opacity="0.59"/>
							</svg>

							<span>
								<template v-for="(item, index) in footer?.time_work_item || []" :key="item.id">
									<br v-if="index">{{ item.name }} - <b>{{ item.value }}</b>
								</template>
							</span>
						</p>
					</div>
				</div>
			</div>

			<div class="app-footer__bottom">
				<div class="app-footer__bottom-decor-wrapper">
					<div class="app-footer__bottom-line-1"></div>
					<div class="app-footer__bottom-line-2"></div>
					<div class="app-footer__bottom-line-3"></div>
				</div>
				<nav class="app-footer__legal" aria-label="Документы">
					<ul>
						<li v-for="item in docsPages?.data || []" :key="item.id">
							<NuxtLink :to="`/docs/${item.slug}`" target="_blank">{{ item.page_title_for_nav_meny || item.page_title }}</NuxtLink>
						</li>
						<li>
							<button type="button" class="app-footer__cookie" @click="openSettings()"><span>Настройки cookie</span></button>
						</li>
					</ul>
				</nav>
				<p class="app-footer__credit">Дизайн и разработка: <a href="https://kuzmich-agency.com/" target="_blank">kuzmich-agency</a></p>
			</div>
		</div>
	</footer>
</template>


<script setup>
import footerLogo from '~/assets/images/footer-logo.svg';

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data: docsPages } = await useFetch('/api/docs-pages', {
	baseURL: strapiUrl,
	key: 'docs-pages-footer',
})

const { data: footerData } = await useFetch('/api/footer-component', {
	baseURL: strapiUrl,
	key: 'footer-component',
	query: { populate: '*' },
})

const footer = computed(() => footerData.value?.data || null)

const logoSrc = computed(() => {
	const url = footer.value?.logo?.url
	if (!url) return footerLogo
	if (/^https?:\/\//i.test(url)) return url
	return `${strapiUrl}${url}`
})

function textLines(text) {
	return String(text || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
}

const { openSettings } = useCookieSettings()
</script>