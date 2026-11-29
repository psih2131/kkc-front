<template>
	<section class="parts" id="parts">
		<div class="container">
			<div class="parts__head">
				<h2>Дополнительные комплектующие которые мы производим и продаем</h2>
				<div class="parts__stats">
					<p><b>25</b> производимых деталей под заказ</p>
					<p><b>17</b> деталей в свободной продаже</p>
				</div>
			</div>

			<div class="parts__layout">
				<ul class="parts__list">
					<li v-for="(item, index) in items" :key="item">
						<button
							type="button"
							:class="{ 'is-active': active === index }"
							@click="active = index"
						>
							<span>{{ item }}</span>
							<UiIcon :name="active === index ? 'arrow-right' : 'arrow-right'" :size="active === index ? 24 : 16" />
						</button>
					</li>
				</ul>

				<div class="parts__stage">
					<img src="~/assets/images/products/konveer-klc-80.png" alt="Конвеер КЛС-800">
					<button
						v-for="(spot, index) in spots"
						:key="spot.label"
						class="parts__spot"
						:class="{ 'is-labeled': active === index }"
						type="button"
						:style="{ left: spot.x, top: spot.y }"
						@click="active = index"
					>
						<span v-if="active === index" class="parts__pill">{{ spot.label }}</span>
						<i><UiIcon name="plus" :size="16" /></i>
					</button>
					<p class="parts__name">Конвеер <b>КЛС-800</b></p>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
const items = [
	'Конвейерные барабаны',
	'Роликоопоры желобчатые',
	'Стойка дефлектора',
	'Гирляндные роликоопоры',
	'Центрирующая роликоопора',
	'Роликоопора холостой ветви',
]

const spots = [
	{ x: '28%', y: '42%', label: 'Название детали' },
	{ x: '39%', y: '30%', label: 'Название детали' },
	{ x: '58%', y: '14%', label: 'Название детали' },
	{ x: '62%', y: '40%', label: 'Название детали' },
	{ x: '68%', y: '8%', label: 'Название детали' },
	{ x: '57%', y: '78%', label: 'Название детали' },
]

const active = ref(0)
</script>

<style lang="scss" scoped>
@import '~/assets/scss/vars';
@import '~/assets/scss/mixins';

.parts {
	padding: 90px 0 80px;

	&__head {
		display: grid;
		grid-template-columns: minmax(0, 700px) 1px minmax(280px, 1fr);
		gap: 40px 70px;
		align-items: start;

		h2 {
			font-family: $textFont;
			font-weight: 500;
			font-size: 45px;
			line-height: 49px;
			text-transform: uppercase;
			color: $dark1;
		}
	}

	&__stats {
		p {
			margin-bottom: 20px;
			font-family: $textFont;
			font-weight: 300;
			font-size: 25px;
			line-height: 1;
			text-transform: uppercase;
			color: rgba(31, 31, 31, 0.68);
		}

		b {
			color: $red1;
			font-weight: 300;
		}
	}

	&__layout {
		display: grid;
		grid-template-columns: 402px minmax(0, 1fr);
		gap: 24px;
		margin-top: 48px;
		align-items: start;
	}

	&__list {
		background: $grey1;
		@include chamfer-all(16px);

		li + li {
			border-top: 1px solid $pageBg;
		}

		button {
			display: flex;
			align-items: center;
			justify-content: space-between;
			width: 100%;
			min-height: 62px;
			padding: 0 24px 0 30px;
			background: transparent;
			color: $dark1;
			font-family: $textFont;
			font-weight: 500;
			font-size: 22px;
			text-align: left;

			.ui-icon {
				flex: 0 0 auto;
				opacity: 0.45;
			}

			&.is-active .ui-icon {
				opacity: 1;
			}
		}
	}

	&__stage {
		position: relative;
		min-height: 420px;

		img {
			display: block;
			width: 100%;
			height: 420px;
			object-fit: contain;
		}
	}

	&__spot {
		position: absolute;
		display: flex;
		align-items: center;
		padding: 0;
		background: transparent;
		transform: translate(-50%, -50%);

		i {
			display: grid;
			place-items: center;
			width: 36px;
			height: 36px;
			border-radius: 50%;
			background: $white1;
			color: $dark1;
			box-shadow: 0 0 0 1px rgba(31, 31, 31, 0.08);
		}
	}

	&__pill {
		margin-right: 8px;
		padding: 14px 18px;
		border-radius: 22px 22px 22px 22px;
		background: $dark1;
		color: $white1;
		font-family: $textFont;
		font-weight: 500;
		font-size: 16px;
		white-space: nowrap;
	}

	&__name {
		margin-top: 12px;
		text-align: right;
		font-family: $textFont;
		font-weight: 500;
		font-size: 35px;
		line-height: 1;
		text-transform: uppercase;
		color: $dark1;

		b {
			color: $red1;
			font-weight: 500;
		}
	}
}

@media only screen and (max-width: 1240px) {
	.parts__head,
	.parts__layout {
		grid-template-columns: 1fr;
	}

	.parts__head h2,
	.parts__name {
		font-size: 32px;
		line-height: 1.1;
	}
}
</style>
