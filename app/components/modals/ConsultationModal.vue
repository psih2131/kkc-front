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

			<div class="modal__form">
				<label class="modal__field">
					<span>Имя</span>
					<input v-model.trim="form.name" type="text" name="name" autocomplete="name" placeholder="Как к вам обращаться">
				</label>

				<label class="modal__field">
					<span>Компания</span>
					<input v-model.trim="form.company" type="text" name="company" autocomplete="organization" placeholder="Название организации">
				</label>

				<label class="modal__field">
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
				</label>

				<label class="modal__field">
					<span>Email</span>
					<input v-model.trim="form.email" type="email" name="email" autocomplete="email" placeholder="name@company.ru">
				</label>

				<label class="modal__field modal__field--full">
					<span>Задача</span>
					<textarea v-model.trim="form.message" name="message" rows="4" placeholder="Тип оборудования, объём, сроки или вопрос"></textarea>
				</label>

				<label class="modal__consent">
					<input v-model="form.consent" type="checkbox" name="consent">
					<span>Согласен на <NuxtLink to="/docs/obrabotka-personalnyh-dannyh" @click.stop="modal.closeModal()">обработку персональных данных</NuxtLink></span>
				</label>

				<div class="modal__actions">
					<CutBtn text="Отправить заявку" @click="modal.openModal('success')" />
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { vMaska } from 'maska/vue'

const modal = useModalStore()

const form = reactive({
	name: '',
	company: '',
	phone: '',
	email: '',
	message: '',
	consent: false,
})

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
