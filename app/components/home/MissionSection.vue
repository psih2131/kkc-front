<template>
	<section class="mission">
		<div class="container mission__inner">
			<p class="mission__word">Миссия</p>
			<p class="mission__text">{{ mission.text }}</p>
		</div>
	</section>
</template>

<script setup>
defineProps({
	mission: {
		type: Object,
		default: () => ({}),
	},
})
</script>
