<template>
	<footer class="app-footer">
		<div class="app-footer__cap" aria-hidden="true"></div>
		<div class="container">
			<div class="app-footer__top">
				<div class="app-footer__brand">
					<img src="~/assets/images/footer-logo.svg" alt="Калужские конвейерные системы" width="280" height="55">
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
						<li><NuxtLink class="is-active" to="/#products">Конвееры</NuxtLink></li>
						<li><NuxtLink to="/#products">Барабаны</NuxtLink></li>
						<li><NuxtLink to="/#products">Ролики</NuxtLink></li>
						<li><NuxtLink to="/#products">Шнеки</NuxtLink></li>
						<li><NuxtLink to="/#parts">Комплектующие</NuxtLink></li>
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
						<li><NuxtLink to="/about">О компании</NuxtLink></li>
						<li><NuxtLink to="/production">Производство</NuxtLink></li>
						<li><NuxtLink to="/gallery">Проекты</NuxtLink></li>
						<li><NuxtLink to="/contacts">Контакты</NuxtLink></li>
					</ul>
				</nav>

				<div class="app-footer__card">
					<p class="app-footer__contact">
						<UiIcon name="call" :size="20" />
						<a href="tel:+74842551119">+7 484 255-11-19</a>
					</p>
					<p class="app-footer__contact">
						<UiIcon name="email" :size="20" />
						<a href="mailto:info@kks-kaluga.ru">info@kks-kaluga.ru</a>
					</p>
					<p class="app-footer__contact">
						<UiIcon name="location" :size="20" />
						<span>ул. Железняки, 20, Калуга, Калужская обл., Россия, 248010</span>
					</p>
					<p class="app-footer__contact">
						<UiIcon name="clock" :size="20" />
						<span>Будни - <b>08:30–17:30</b><br>Выходные - <b>Закрыто</b></span>
					</p>
				</div>
			</div>

			<div class="app-footer__bottom">
				<nav class="app-footer__legal" aria-label="Документы">
					<ul>
						<li><NuxtLink to="/">Политика конфиденциальности</NuxtLink></li>
						<li><NuxtLink to="/">Публичная оферта</NuxtLink></li>
						<li><NuxtLink to="/">Куки</NuxtLink></li>
					</ul>
				</nav>
				<p class="app-footer__credit">Дизайн и разработка: <b>kuzmich-agency</b></p>
			</div>
		</div>
	</footer>
</template>
