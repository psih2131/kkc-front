<template>
	<header class="app-header">
		<div class="container">
			<NuxtLink class="app-header__logo" to="/">
				<img src="~/assets/images/header-logo.svg" alt="Калужские конвейерные системы" width="283" height="56">
			</NuxtLink>

			<nav class="app-header__nav" aria-label="Основное меню">
				<ul>
					<li class="app-header__drop">
						<NuxtLink class="app-header__link app-header__link--active" to="/#products" aria-haspopup="true">
							Продукция
							<UiIcon class="app-header__chevron" name="chevron" :size="16" />
						</NuxtLink>
						<ul class="app-header__menu">
							<li><NuxtLink to="/#products">Конвееры</NuxtLink></li>
							<li><NuxtLink to="/products/konveernye-barabany">Барабаны</NuxtLink></li>
							<li><NuxtLink to="/products/konveernye-roliki">Ролики</NuxtLink></li>
							<li><NuxtLink to="/products/rolikoopory">Роликоопоры</NuxtLink></li>
							<li><NuxtLink to="/products/vintovye-konveery">Шнеки</NuxtLink></li>
							<li><NuxtLink to="/products/kovshi">Ковши</NuxtLink></li>
							<li><NuxtLink to="/#parts">Комплектующие</NuxtLink></li>
						</ul>
					</li>
					<li><NuxtLink class="app-header__link" to="/about">О компании</NuxtLink></li>
					<li><NuxtLink class="app-header__link" to="/production">Производство</NuxtLink></li>
					<li><NuxtLink class="app-header__link" to="/gallery">Галерея</NuxtLink></li>
					<li><NuxtLink class="app-header__link" to="/news">Новости</NuxtLink></li>
					<li><NuxtLink class="app-header__link" to="/contacts">Контакты</NuxtLink></li>
				</ul>
			</nav>

			<div class="app-header__actions">
				<a class="app-header__action app-header__action--call" href="tel:+74842551119" aria-label="Позвонить">
					<UiIcon name="call" :size="24" />
				</a>
				<a class="app-header__action app-header__action--mail" href="mailto:info@kks-kaluga.ru" aria-label="Написать">
					<UiIcon name="email" :size="24" />
				</a>
			</div>
		</div>
	</header>
</template>
