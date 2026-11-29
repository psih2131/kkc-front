<template>
	<main class="contacts-page">
		<section class="contacts-hero">
			<div class="contacts-hero__line" aria-hidden="true"></div>
			<div class="container contacts-hero__layout">
				<div class="contacts-hero__copy">
					<h1>
						<span>Контакты</span>
						нашего предприятия
					</h1>
					<p>
						Наши специалисты с радостью ответят на ваши вопросы, помогут подобрать необходимое решение и предоставят подробную информацию о продукции и условиях сотрудничества. Свяжитесь с нами удобным для вас способом — мы всегда открыты к диалогу и новым партнёрствам.
					</p>
					<a class="product-btn" href="#map">
						Получить консультацию
						<UiIcon name="arrow-up" :size="24" />
					</a>
				</div>
				<div class="contacts-hero__stage">
					<img :src="hero" alt="Предприятие ККС">
				</div>
			</div>
		</section>

		<section class="contacts-info">
			<div class="container">
				<div class="contacts-info__grid">
					<div class="contacts-info__cell">
						<p class="contacts-info__label">
							<UiIcon name="call" :size="20" />
							Номера телефона (основные)
						</p>
						<div class="contacts-info__phones">
							<p>
								<a href="tel:+78005552336">8-800-555-23-36</a>
								<span> - зам</span>
							</p>
							<p>
								<a href="tel:+74994505093">8-499-450-50-93</a>
								<span> - дирректор</span>
							</p>
						</div>
					</div>
					<div class="contacts-info__cell">
						<p class="contacts-info__label">
							<UiIcon name="call" :size="20" />
							Номер телефона (Отдел продаж)
						</p>
						<a href="tel:+79222329813">8-922-232-98-13</a>
					</div>
					<div class="contacts-info__cell">
						<p class="contacts-info__label">
							<UiIcon name="email" :size="20" />
							Электронная почта
						</p>
						<a href="mailto:info@kks-kaluga.ru">info@kks-kaluga.ru</a>
					</div>
					<div class="contacts-info__cell">
						<p class="contacts-info__label">
							<UiIcon name="clock" :size="20" />
							Время работы
						</p>
						<p class="contacts-info__hours">
							Будни - <b>08:30–17:30</b><br>
							Выходные - <b>Закрыто</b>
						</p>
					</div>
				</div>
			</div>
		</section>

		<section class="contacts-map" id="map">
			<div class="container">
				<div class="contacts-map__frame">
					<div class="contacts-map__canvas" aria-hidden="true"></div>

					<article class="contacts-map__card">
						<p class="contacts-map__label">
							<UiIcon name="location" :size="20" />
							Юредичесский адрес предприятия
						</p>
						<p class="contacts-map__address">
							ул. Железняки, 20, Калуга, Калужская обл., Россия, 248010
						</p>
					</article>

					<div class="contacts-map__search" aria-hidden="true">
						<span>Введите адрес</span>
					</div>

					<div class="contacts-map__zoom" aria-hidden="true">
						<button type="button" tabindex="-1">+</button>
						<button type="button" tabindex="-1">−</button>
					</div>

					<img
						class="contacts-map__pin"
						:src="pin"
						alt=""
						width="77"
						height="77"
						aria-hidden="true"
					>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup>
import hero from '~/assets/images/contacts-page/hero.jpg'
import pin from '~/assets/images/contacts-page/map-pin.svg'

useSeoMeta({
	title: 'Контакты — Калужские конвеерные системы',
	description: 'Контакты предприятия Калужские конвеерные системы',
})
</script>
