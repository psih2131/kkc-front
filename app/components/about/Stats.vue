<template>
	<section class="about-stats">
		<div class="about-stats__line" aria-hidden="true"></div>
		<i class="about-stats__dot about-stats__dot--top" aria-hidden="true"></i>
		<i class="about-stats__dot about-stats__dot--bottom" aria-hidden="true"></i>
		<div class="container">
			<ul>
				<li v-for="item in stats" :key="item.label" :class="{ 'is-accent': item.accent }">
					<b>{{ item.value }}</b>
					<span>{{ item.label }}</span>
				</li>
			</ul>
		</div>
	</section>
</template>

<script setup>
const props = defineProps({
	stats: {
		type: Array,
		default: () => [],
	},
})

const stats = computed(() => (props.stats || []).map((item) => ({
	value: item.value_text || '',
	label: item.description || '',
	accent: !!item.is_accent,
})))
</script>
