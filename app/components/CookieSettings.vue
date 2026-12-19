<template>
	<Transition name="cookie-settings">
		<section
			v-if="settingsOpen"
			class="cookie-settings"
			role="dialog"
			aria-label="Настройки cookie"
		>
			<header class="cookie-settings__bar">
				<button type="button" class="cookie-settings__back" @click="closeSettings">
					<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
						<path d="M11.2 3.6 6.3 9l4.9 5.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
					</svg>
					Уведомление о cookie
				</button>
			</header>

			<div class="cookie-settings__body">
				<h2 class="cookie-settings__title">Настройки cookie</h2>
				<p class="cookie-settings__lead">
					Обязательные cookies включены по умолчанию.
					Остальные категории можно настроить.
				</p>
				<p class="cookie-settings__note">
					Выберите категории файлов cookie, которые вы разрешаете использовать на этом сайте. Вы можете изменить настройки в любой момент. Включение категории «Аналитика (Яндекс.Метрика)» означает ваше согласие на обработку данных сервисом Яндекс.Метрика на условиях
					<NuxtLink to="/docs/soglasie-yandex-metrika">Согласия на использование сервиса Яндекс.Метрика</NuxtLink>.
					Подробнее:
					<NuxtLink to="/docs/privacy-policy">Политика обработки персональных данных</NuxtLink>.
				</p>

				<ul class="cookie-settings__list">
					<li v-for="item in categories" :key="item.id" class="cookie-settings__item">
						<div class="cookie-settings__row">
							<button
								type="button"
								class="cookie-settings__expand"
								:aria-expanded="openId === item.id"
								@click="toggleOpen(item.id)"
							>
								<span class="cookie-settings__plus" aria-hidden="true">{{ openId === item.id ? '−' : '+' }}</span>
								{{ item.title }}
							</button>

							<span v-if="item.locked" class="cookie-settings__always">Всегда разрешено</span>
							<label v-else class="cookie-settings__switch">
								<span class="cookie-settings__state">{{ analyticsAllowed ? 'Разрешено' : 'Запрещено' }}</span>
								<input
									type="checkbox"
									:checked="analyticsAllowed"
									@change="setAnalytics($event.target.checked)"
								>
								<span class="cookie-settings__toggle" aria-hidden="true" />
							</label>
						</div>
						<p v-if="openId === item.id" class="cookie-settings__desc">{{ item.text }}</p>
					</li>
				</ul>
			</div>

			<footer class="cookie-settings__actions">
				<button type="button" class="cookie-settings__save" @click="saveSettings">
					Сохранить
				</button>
			</footer>
		</section>
	</Transition>
</template>

<script setup>
const { settingsOpen, analyticsAllowed, closeSettings, saveSettings, setAnalytics } = useCookieSettings()
const openId = ref('')

const categories = [
	{
		id: 'required',
		title: 'Обязательные cookies',
		locked: true,
		text: 'Необходимы для функционирования сайта: отображение страниц, работа форм авторизации, безопасность, поддержание сессии. Отключить нельзя.',
	},
	{
		id: 'analytics',
		title: 'Аналитические cookies',
		text: 'Помогают понять, как посетители используют сайт: сбор статистики, анализ поведения, улучшение интерфейса. По умолчанию выключено. Провайдер: ООО «Яндекс» (ИНН 7736207543, ОГРН 1027700229193).',
	},
]

function toggleOpen(id) {
	openId.value = openId.value === id ? '' : id
}
</script>
