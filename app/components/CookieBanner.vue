<template>
	<Transition name="cookie-banner">
		<div
			v-if="isOpen"
			class="cookie-banner"
			role="dialog"
			aria-live="polite"
			aria-label="Согласие на обработку данных"
		>
			<div class="cookie-banner__frame">
				<div class="cookie-banner__inner">
					<div class="cookie-banner__copy">
						<p class="cookie-banner__eyebrow">Конфиденциальность</p>
						<p class="cookie-banner__text">
							Мы используем <NuxtLink to="/docs/cookie-policy">cookies</NuxtLink> и обрабатываем персональные данные, чтобы сайт работал корректно и заявки доходили до нас.
							Продолжая пользоваться сайтом, вы соглашаетесь с <NuxtLink to="/docs/privacy-policy">политикой конфиденциальности</NuxtLink>.
						</p>
					</div>

					<div class="cookie-banner__actions">
						<button type="button" class="cookie-banner__decline" @click="close">
							Отклонить
						</button>
						<button type="button" class="cookie-banner__accept" @click="close">
							Принять
						</button>
					</div>
				</div>
			</div>
		</div>
	</Transition>
</template>

<script setup>
const isOpen = ref(true)

function close() {
	isOpen.value = false
}
</script>
