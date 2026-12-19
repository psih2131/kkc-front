<template>
	<div
		class="modal modal--consultation"
		role="dialog"
		aria-modal="true"
		aria-labelledby="consultation-modal-title"
	>
		<div class="modal__wrapper">
			<button
				type="button"
				class="modal__close"
				aria-label="Закрыть"
				@click="modal.closeModal()"
			>
				<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
					<path d="M4.29289 4.29289C4.68342 3.90237 5.31658 3.90237 5.70711 4.29289L10 8.58579L14.2929 4.29289C14.6834 3.90237 15.3166 3.90237 15.7071 4.29289C16.0976 4.68342 16.0976 5.31658 15.7071 5.70711L11.4142 10L15.7071 14.2929C16.0976 14.6834 16.0976 15.3166 15.7071 15.7071C15.3166 16.0976 14.6834 16.0976 14.2929 15.7071L10 11.4142L5.70711 15.7071C5.31658 16.0976 4.68342 16.0976 4.29289 15.7071C3.90237 15.3166 3.90237 14.6834 4.29289 14.2929L8.58579 10L4.29289 5.70711C3.90237 5.31658 3.90237 4.68342 4.29289 4.29289Z" fill="currentColor"/>
				</svg>
			</button>

			<div class="modal__head">
				<p class="modal__eyebrow">Обратная связь</p>
				<h2 id="consultation-modal-title">Получить консультацию</h2>
				<p class="modal__lead">Оставьте контакты — подберём решение под задачу производства и свяжемся в рабочее время.</p>
			</div>

			<form class="modal__form" novalidate @submit.prevent="submit">
				<label class="modal__field" :class="{ 'is-error': errors.name }">
					<span>Имя</span>
					<input v-model.trim="form.name" type="text" name="name" autocomplete="name" placeholder="Как к вам обращаться">
					<small v-if="errors.name">{{ errors.name }}</small>
				</label>

				<label class="modal__field">
					<span>Компания</span>
					<input v-model.trim="form.company" type="text" name="company" autocomplete="organization" placeholder="Название организации">
				</label>

				<label class="modal__field" :class="{ 'is-error': errors.phone }">
					<span>Телефон</span>
					<input
						v-model="form.phone"
						v-maska="phoneMask"
						type="tel"
						name="phone"
						inputmode="tel"
						autocomplete="tel"
						placeholder="+7 (___) ___-__-__"
					>
					<small v-if="errors.phone">{{ errors.phone }}</small>
				</label>

				<label class="modal__field" :class="{ 'is-error': errors.email }">
					<span>Email</span>
					<input v-model.trim="form.email" type="email" name="email" autocomplete="email" placeholder="name@company.ru">
					<small v-if="errors.email">{{ errors.email }}</small>
				</label>

				<label class="modal__field modal__field--full">
					<span>Задача</span>
					<textarea v-model.trim="form.message" name="message" rows="4" placeholder="Тип оборудования, объём, сроки или вопрос"></textarea>
				</label>

				<div class="modal__consent" :class="{ 'is-error': errors.consent }">
					<input id="consultation-consent" v-model="form.consent" type="checkbox" name="consent">
					<p>
						<label for="consultation-consent">Я даю согласие на обработку моих персональных данных в соответствии с</label>
						<NuxtLink to="/docs/privacy-policy" target="_blank" rel="noopener noreferrer">Политикой обработки персональных данных</NuxtLink>
						и
						<NuxtLink to="/docs/soglasie-na-obrabotku-personalnyh-dannyh" target="_blank" rel="noopener noreferrer">Согласием на обработку персональных данных</NuxtLink>.
					</p>
				</div>
				<p v-if="errors.consent" class="modal__error">{{ errors.consent }}</p>
				<p v-if="errors.form" class="modal__error">{{ errors.form }}</p>

				<div class="modal__actions">
					<CutBtn type="submit" :text="pending ? 'Отправка...' : 'Отправить заявку'" />
				</div>
			</form>
		</div>
	</div>
</template>

<script setup>
import { vMaska } from 'maska/vue'

const modal = useModalStore()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const form = reactive({
	name: '',
	company: '',
	phone: '',
	email: '',
	message: '',
	consent: false,
})

const errors = reactive({
	name: '',
	phone: '',
	email: '',
	consent: '',
	form: '',
})

const pending = ref(false)

const phonePattern = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate() {
	errors.name = form.name ? '' : 'Укажите имя'
	errors.phone = phonePattern.test(form.phone) ? '' : 'Укажите телефон полностью'
	errors.email = !form.email || emailPattern.test(form.email) ? '' : 'Укажите корректный email'
	errors.consent = form.consent ? '' : 'Нужно согласие на обработку персональных данных'
	errors.form = ''
	return !errors.name && !errors.phone && !errors.email && !errors.consent
}

async function submit() {
	if (pending.value || !validate()) return

	pending.value = true
	try {
		await $fetch('/api/form-request-modals', {
			baseURL: strapiUrl,
			method: 'POST',
			body: {
				data: {
					name: form.name,
					company: form.company || null,
					phone: form.phone,
					email: form.email || null,
					text: form.message || null,
					page_url: window.location.href,
				},
			},
		})
		form.name = ''
		form.company = ''
		form.phone = ''
		form.email = ''
		form.message = ''
		form.consent = false
		modal.openModal('success')
	} catch {
		errors.form = 'Не удалось отправить заявку. Попробуйте ещё раз.'
	} finally {
		pending.value = false
	}
}

const phoneMask = {
	mask: '+7 (###) ###-##-##',
	eager: true,
	preProcess(value) {
		let digits = String(value).replace(/\D/g, '')
		if (digits.startsWith('8')) digits = `7${digits.slice(1)}`
		if (digits.startsWith('7')) digits = digits.slice(1)
		return digits.slice(0, 10)
	},
}
</script>
