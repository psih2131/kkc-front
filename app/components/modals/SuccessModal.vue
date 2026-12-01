<template>
	<div
		class="modal modal--success"
		role="dialog"
		aria-modal="true"
		aria-labelledby="success-modal-title"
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

			<div class="modal__success">
				<div class="modal__success-icon" aria-hidden="true">
					<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M11.5 19.0858L7.20711 14.7929C6.81658 14.4024 6.18342 14.4024 5.79289 14.7929C5.40237 15.1834 5.40237 15.8166 5.79289 16.2071L10.7929 21.2071C11.1834 21.5976 11.8166 21.5976 12.2071 21.2071L22.2071 11.2071C22.5976 10.8166 22.5976 10.1834 22.2071 9.79289C21.8166 9.40237 21.1834 9.40237 20.7929 9.79289L11.5 19.0858Z" fill="currentColor"/>
					</svg>
				</div>
				<p class="modal__eyebrow">Заявка принята</p>
				<h2 id="success-modal-title">Спасибо за обращение</h2>
				<p class="modal__lead">Мы получили вашу заявку и свяжемся с вами в ближайшее рабочее время.</p>
			</div>
		</div>
	</div>
</template>

<script setup>
const modal = useModalStore()
</script>
