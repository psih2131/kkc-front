<template>
	<Transition name="modals">
		<div
			v-if="modal.activeModal"
			class="modals"
			role="presentation"
		>
			<div
				class="modals__overlay"
				aria-hidden="true"
				@click="modal.closeModal()"
			/>

			<div class="modals__stage">
				<Transition name="modal-panel" mode="out-in">
					<ConsultationModal
						v-if="modal.activeModal === 'consultation'"
						key="consultation"
					/>
					<SuccessModal
						v-else-if="modal.activeModal === 'success'"
						key="success"
					/>
				</Transition>
			</div>
		</div>
	</Transition>
</template>

<script setup>
const modal = useModalStore()

watch(() => modal.activeModal, (name) => {
	if (!import.meta.client) return
	document.body.style.overflow = name ? 'hidden' : ''
}, { immediate: true })

function onKeydown(event) {
	if (event.key === 'Escape' && modal.activeModal) {
		modal.closeModal()
	}
}

onMounted(() => {
	window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
	window.removeEventListener('keydown', onKeydown)
	if (import.meta.client) {
		document.body.style.overflow = ''
	}
})
</script>
