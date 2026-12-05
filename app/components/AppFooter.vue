<template>
	<footer class="app-footer">
		<div class="app-footer__cap" aria-hidden="true"></div>
		<div class="container">
			<div class="app-footer__top">
				<div class="app-footer__brand">
					<NuxtLink class="app-footer__logo" to="/">
						<img :src="footerLogo" alt="Калужские конвейерные системы" width="280" height="55">
					</NuxtLink>
					<p class="app-footer__about">
						Производство конвейеров и комплектующих, элеваторов, шнеков, питателей, грохотов, грузоподъемных кранов, металлоконструкций.
					</p>
					<div class="app-footer__ids">
						<p><span>ИНН/КПП</span><b>4028059097</b><b>402801001</b></p>
						<p><span>ОГРН</span><b>1154028000763</b><b>от 23 марта 2015 г.</b></p>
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
						<p class="app-footer__contact app-footer__contact-red">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M3.1986 3.33464H6.94541L8.15309 6.34966L6.21301 7.64126C5.98085 7.79581 5.84141 8.05601 5.84141 8.33464C5.84353 8.41266 5.84141 8.33547 5.84141 8.33547L5.84141 8.33634L5.84142 8.33821L5.84144 8.34241L5.84157 8.35269C5.84169 8.36037 5.8419 8.3697 5.84225 8.38063C5.84296 8.40247 5.84423 8.43072 5.84652 8.46494C5.85109 8.53335 5.85969 8.62583 5.87587 8.73894C5.90822 8.96502 5.97099 9.27473 6.09286 9.63983C6.33756 10.3729 6.81837 11.3221 7.7548 12.2572C8.69124 13.1924 9.64173 13.6725 10.3758 13.9169C10.7414 14.0386 11.0516 14.1013 11.278 14.1336C11.3912 14.1497 11.4838 14.1583 11.5524 14.1629C11.5866 14.1651 11.6149 14.1664 11.6368 14.1671C11.6477 14.1675 11.6571 14.1677 11.6648 14.1678L11.675 14.1679L11.6793 14.168L11.6811 14.168L11.682 14.168C11.682 14.168 11.7752 14.1629 11.6828 14.168C11.9989 14.168 12.2879 13.9896 12.4292 13.7073L12.9881 12.5911L16.6898 13.2072V16.8071C14.9281 17.0615 10.1702 17.3123 6.43148 13.5787C2.69272 9.84513 2.94383 5.09388 3.1986 3.33464ZM7.57185 8.73971L9.07888 7.73641C9.73556 7.29923 9.99582 6.46245 9.7027 5.73068L8.49502 2.71565C8.24156 2.08289 7.62786 1.66797 6.94541 1.66797H3.155C2.39686 1.66797 1.68322 2.19394 1.55876 3.01539C1.27561 4.88422 0.890206 10.4021 5.25134 14.7572C9.61247 19.1123 15.138 18.7274 17.0095 18.4447C17.8321 18.3204 18.3587 17.6077 18.3587 16.8507V13.2072C18.3587 12.3925 17.7689 11.6972 16.9641 11.5633L13.2625 10.9472C12.5397 10.8269 11.823 11.1914 11.4953 11.8458L11.2062 12.4233C11.1153 12.401 11.0138 12.3724 10.9036 12.3357C10.386 12.1634 9.6675 11.8102 8.93495 11.0787C8.2024 10.3472 7.84873 9.62969 7.67619 9.11278C7.62956 8.9731 7.596 8.84751 7.57185 8.73971Z" fill="#E73D3D"/>
							</svg>

							<a href="tel:+74842551119">+7 484 255-11-19</a>
						</p>
						<p class="app-footer__contact app-footer__contact-red">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M1.67188 4.9987C1.67188 4.07822 2.4191 3.33203 3.34085 3.33203H16.6927C17.6144 3.33203 18.3617 4.07822 18.3617 4.9987V14.9987C18.3617 15.9192 17.6144 16.6654 16.6927 16.6654H3.34085C2.4191 16.6654 1.67188 15.9192 1.67188 14.9987V4.9987ZM4.6081 4.9987L10.0168 9.72472L15.4254 4.9987H4.6081ZM16.6927 6.106L10.5663 11.4592C10.2517 11.7341 9.78188 11.7341 9.46725 11.4592L3.34085 6.106V14.9987H16.6927V6.106Z" fill="#E73D3D"/>
							</svg>

							<a href="mailto:info@kks-kaluga.ru">info@kks-kaluga.ru</a>
						</p>
						<p class="app-footer__contact app-footer__contact-white">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M10.0119 1.66797C6.3401 1.66797 3.33594 4.66797 3.33594 8.33464C3.33594 12.8346 9.17736 17.918 9.42771 18.168C9.59461 18.2513 9.84495 18.3346 10.0119 18.3346C10.1787 18.3346 10.4291 18.2513 10.596 18.168C10.8463 17.918 16.6878 12.8346 16.6878 8.33464C16.6878 4.66797 13.6836 1.66797 10.0119 1.66797ZM10.0119 16.418C8.25942 14.7513 5.00492 11.168 5.00492 8.33464C5.00492 5.58464 7.25804 3.33464 10.0119 3.33464C12.7657 3.33464 15.0188 5.58464 15.0188 8.33464C15.0188 11.0846 11.7643 14.7513 10.0119 16.418ZM10.0119 5.0013C8.17597 5.0013 6.67389 6.5013 6.67389 8.33464C6.67389 10.168 8.17597 11.668 10.0119 11.668C11.8477 11.668 13.3498 10.168 13.3498 8.33464C13.3498 6.5013 11.8477 5.0013 10.0119 5.0013ZM10.0119 10.0013C9.09391 10.0013 8.34287 9.2513 8.34287 8.33464C8.34287 7.41797 9.09391 6.66797 10.0119 6.66797C10.9298 6.66797 11.6808 7.41797 11.6808 8.33464C11.6808 9.2513 10.9298 10.0013 10.0119 10.0013Z" fill="white" fill-opacity="0.59"/>
							</svg>

							<span>ул. Железняки, 20, Калуга, Калужская обл., Россия, 248010</span>
						</p>
						<p class="app-footer__contact app-footer__contact-white">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M10.0129 3.33464C6.32586 3.33464 3.33695 6.3194 3.33695 10.0013C3.33695 13.6832 6.32586 16.668 10.0129 16.668C13.6999 16.668 16.6888 13.6832 16.6888 10.0013C16.6888 6.3194 13.6999 3.33464 10.0129 3.33464ZM1.66797 10.0013C1.66797 5.39893 5.4041 1.66797 10.0129 1.66797C14.6216 1.66797 18.3578 5.39893 18.3578 10.0013C18.3578 14.6037 14.6216 18.3346 10.0129 18.3346C5.4041 18.3346 1.66797 14.6037 1.66797 10.0013ZM10.0129 5.0013C10.4737 5.0013 10.8473 5.3744 10.8473 5.83464V9.65612L13.1064 11.912C13.4323 12.2375 13.4323 12.7651 13.1064 13.0906C12.7805 13.416 12.2521 13.416 11.9263 13.0906L9.42279 10.5906C9.26629 10.4343 9.17837 10.2223 9.17837 10.0013V5.83464C9.17837 5.3744 9.55198 5.0013 10.0129 5.0013Z" fill="white" fill-opacity="0.59"/>
							</svg>

							<span>Будни - <b>08:30–17:30</b><br>Выходные - <b>Закрыто</b></span>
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
							<NuxtLink :to="`/docs/${item.slug}`">{{ item.page_title_for_nav_meny || item.page_title }}</NuxtLink>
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
</script>