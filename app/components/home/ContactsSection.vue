<template>
	<section class="contacts" id="contacts">
		<div class="contacts__cap" aria-hidden="true"></div>
		<div class="container">
			<div class="contacts__top">
				<div class="contacts__offer">
					<h2>Подберем оптимальное решение под ваши задачи</h2>
					<p>Конвейерный ролик является важной частью ленточного конвейера и основной опорой конвейерной ленты, служащей для её поддержки и перемещения грузов. Лотковый ролик, плоский ролик, центрирующий ролик, ударный ролик</p>
					<NuxtLink class="cut-btn" to="/#contacts">
						Получить консультацию
						<UiIcon name="arrow-up" :size="24" />
					</NuxtLink>
				</div>
				<div class="contacts__photo">
					<img src="~/assets/images/contacts-sec-image.jpg" alt="Офис Калужских конвейерных систем">
				</div>
			</div>

			<div class="contacts__grid">
				<div class="contacts__cell">
					<p class="contacts__label"><UiIcon name="call" :size="20" /> Номер телефона</p>
					<a href="tel:+74842551119">+7 484 255-11-19</a>
				</div>
				<div class="contacts__cell">
					<p class="contacts__label"><UiIcon name="email" :size="20" /> Электронная почта</p>
					<a href="mailto:info@kks-kaluga.ru">info@kks-kaluga.ru</a>
				</div>
				<div class="contacts__cell">
					<p class="contacts__label"><UiIcon name="location" :size="20" /> Адрес</p>
					<p>ул. Железняки, 20, Калуга, Калужская обл., Россия, 248010</p>
				</div>
				<div class="contacts__cell">
					<p class="contacts__label"><UiIcon name="clock" :size="20" /> Время работы</p>
					<p>Будни - <b>08:30–17:30</b><br>Выходные - <b>Закрыто</b></p>
				</div>
			</div>
		</div>
	</section>
</template>

<style lang="scss" scoped>
@import '~/assets/scss/vars';
@import '~/assets/scss/mixins';

.contacts {
	position: relative;
	margin-top: 90px;
	padding: 84px 0 70px;
	background: $grey1;

	&__cap {
		position: absolute;
		top: -50px;
		right: 0;
		width: min(590px, 46vw);
		height: 50px;
		background: $grey1;
		clip-path: polygon(50px 0, 100% 0, 100% 100%, 0 100%);
	}

	&__top {
		display: grid;
		grid-template-columns: minmax(0, 634px) minmax(0, 719px);
		gap: 40px 87px;
		align-items: start;
	}

	&__offer {
		h2 {
			font-family: $textFont;
			font-weight: 500;
			font-size: 45px;
			line-height: 49px;
			text-transform: uppercase;
			color: $dark1;
		}

		p {
			margin: 35px 0 48px;
			max-width: 536px;
			font-family: $mainFont;
			font-size: 18px;
			line-height: 1.35;
			color: $dark2;
		}
	}

	&__photo {
		height: 366px;
		padding: 30px;
		border: 1px solid $line;
		@include chamfer-tl-br(15px, 40px);

		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
			border: 1px solid $line;
			@include chamfer-tl-br(15px, 30px);
		}
	}

	&__grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		margin-top: 60px;
		border: 1px solid $line;
		@include chamfer-tl-br(15px, 40px);
	}

	&__cell {
		min-height: 251px;
		padding: 30px 30px 40px;
		border-right: 1px solid $line;

		&:last-child {
			border-right: 0;
		}

		a,
		p:last-child {
			font-family: $textFont;
			font-weight: 500;
			font-size: 25px;
			line-height: 1.15;
			color: $red1;
		}

		p:last-child {
			font-family: $textFont;
			font-weight: 400;
			font-size: 18px;
			color: $textMuted;
		}

		b {
			color: $red1;
			font-weight: 400;
		}
	}

	&__label {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 88px;
		font-family: $textFont;
		font-size: 16px;
		color: $dark1;

		.ui-icon {
			flex: 0 0 auto;
		}
	}
}

.cut-btn {
	display: inline-flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
	width: 291px;
	height: 60px;
	padding: 0 25px;
	background: $red1;
	color: $white1;
	font-family: $mainFont;
	font-size: 16px;
	@include chamfer-tl-br(5px, 10px);
}

@media only screen and (max-width: 1240px) {
	.contacts__top,
	.contacts__grid {
		grid-template-columns: 1fr 1fr;
	}

	.contacts__cell:nth-child(2) {
		border-right: 0;
	}
}

@media only screen and (max-width: 760px) {
	.contacts__top,
	.contacts__grid {
		grid-template-columns: 1fr;
	}

	.contacts__cell {
		border-right: 0;
		border-bottom: 1px solid $line;
		min-height: 0;
	}

	.contacts__label {
		margin-bottom: 16px;
	}

	.contacts__offer h2 {
		font-size: 32px;
		line-height: 1.1;
	}
}
</style>
