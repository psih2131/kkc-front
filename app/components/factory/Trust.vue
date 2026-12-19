<template>
	<section class="factory-trust">
		<div class="factory-trust__rail" aria-hidden="true"></div>
		<i class="factory-trust__dot factory-trust__dot--top" aria-hidden="true"></i>
		<i class="factory-trust__dot factory-trust__dot--bottom" aria-hidden="true"></i>
		<div class="factory-trust__rail factory-trust__rail--right" aria-hidden="true"></div>
		<i class="factory-trust__dot factory-trust__dot--right factory-trust__dot--top" aria-hidden="true"></i>
		<i class="factory-trust__dot factory-trust__dot--right factory-trust__dot--bottom" aria-hidden="true"></i>
		<div class="container factory-trust__layout">
			<div class="factory-trust__cards">
				<article
					v-for="(item, index) in stats"
					:key="index"
					class="factory-trust__card"
					:class="{ 'factory-trust__card--accent': item.accent }"
				>
					<b>{{ item.value }}</b>
					<span>{{ item.label }}</span>
				</article>
			</div>
			<div class="factory-trust__copy">
				<h2>{{ section.title }}</h2>
				<p>{{ section.text }}</p>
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

const section = computed(() => props.section || {})

const stats = computed(() => (section.value.stats || []).map((item) => ({
	value: item.value_text || '',
	label: item.description || '',
	accent: !!item.is_accent,
})))
</script>
