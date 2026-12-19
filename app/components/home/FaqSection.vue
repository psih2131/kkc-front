<template>
	<section class="faq">
		<div class="container faq__grid">
			<div class="faq__intro">
				<h2>{{ faqSection.title }}</h2>
				<p>{{ faqSection.text }}</p>
				<div class="faq__action faq__action--desktop">
					<CutBtn :text="faqSection.button_text || 'Задать вопрос'" @click="modal.openModal('consultation')" />
				</div>
			</div>
			<div class="faq__list">
				<div class="faq__line"></div>
				<HomeFaqItem
					v-for="(item, index) in faq"
					:key="item.id || index"
					:number="String(index + 1).padStart(2, '0')"
					:question="item.question"
					:answer="item.answer"
				/>
			</div>
			<div class="faq__action faq__action--mobile">
				<CutBtn :text="faqSection.button_text || 'Задать вопрос'" @click="modal.openModal('consultation')" />
			</div>
		</div>
	</section>
</template>

<script setup>
const props = defineProps({
	section: {
		type: Object,
		default: () => ({}),
	},
})

const modal = useModalStore()
const faqSection = computed(() => props.section || {})
const faq = computed(() => faqSection.value.faq_list || [])
</script>
