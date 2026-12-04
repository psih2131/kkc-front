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
const stats = [
	{ value: '30 лет', label: 'На рынке' },
	{ value: '7', label: 'Цехов', accent: true },
	{ value: '>150', label: 'Сотрудников' },
	{ value: '1000+', label: 'Реализованных проектов', accent: true },
	{ value: '120', label: 'Партнеров' },
]
</script>
