<template>
	<section class="parts" id="parts">
		<div class="parts__decor" aria-hidden="true">
			<div class="parts__line parts__line--top"></div>
			<div class="parts__line parts__line--bottom"></div>
			<div class="parts__rail parts__rail--1"></div>
			<div class="parts__rail parts__rail--2"></div>
			<div class="parts__rail parts__rail--3"></div>
			<div class="parts__rail parts__rail--4"></div>
			<i class="parts__dot parts__dot--1-top"></i>
			<i class="parts__dot parts__dot--2-top"></i>
			<i class="parts__dot parts__dot--3-top"></i>
			<i class="parts__dot parts__dot--4-top"></i>
			<i class="parts__dot parts__dot--1-bottom"></i>
			<i class="parts__dot parts__dot--2-bottom"></i>
			<i class="parts__dot parts__dot--3-bottom"></i>
			<i class="parts__dot parts__dot--4-bottom"></i>
		</div>

		<div class="container">
			<div class="parts__head">
				<h2>{{ section?.section_title }}</h2>
				<div class="parts__head-border"></div>
				<div class="parts__stats">
					<p v-html="section?.text_1"></p>
					<p v-html="section?.text_2"></p>
				</div>
			</div>

			<div class="parts__layout">
				<ul class="parts__list">
					<li v-for="(item, index) in items" :key="item">
						<button
							type="button"
							:class="{ 'is-active': active === index }"
							@click="active = index"
						>
							<span>{{ item }}</span>
							<svg class="parts__list-arrow" width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
								<path d="M8.29289 0.292893C8.68342 -0.0976311 9.31658 -0.0976311 9.70711 0.292893L15.7071 6.29289C15.8946 6.48043 16 6.73478 16 7C16 7.26522 15.8946 7.51957 15.7071 7.70711L9.70711 13.7071C9.31658 14.0976 8.68342 14.0976 8.29289 13.7071C7.90237 13.3166 7.90237 12.6834 8.29289 12.2929L12.5858 8L1 8C0.447715 8 0 7.55229 0 7C0 6.44772 0.447715 6 1 6L12.5858 6L8.29289 1.70711C7.90237 1.31658 7.90237 0.683417 8.29289 0.292893Z" fill="currentColor"/>
							</svg>
						</button>
					</li>
				</ul>

				<div class="parts__stage">
					<img src="~/assets/images/products/konveer-klc-80.png" alt="Конвеер КЛС-800">
					<button
						v-for="(spot, index) in spots"
						:key="`${spot.label}-${index}`"
						class="parts__spot"
						:class="{ 'is-labeled': active === index }"
						type="button"
						:style="{ left: spot.x, top: spot.y }"
						@click="active = index"
						@mouseenter="active = index"
					>
						<div class="parts__pill">{{ spot.label }}</div>
						<div class="parts__pill-icon">
							<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M8.74476 2.91406C9.14729 2.91406 9.4736 3.24037 9.4736 3.6429V8.01593H13.8466C14.2492 8.01593 14.5755 8.34224 14.5755 8.74477C14.5755 9.14729 14.2492 9.4736 13.8466 9.4736H9.4736V13.8466C9.4736 14.2492 9.14729 14.5755 8.74476 14.5755C8.34224 14.5755 8.01592 14.2492 8.01592 13.8466V9.4736H3.6429C3.24037 9.4736 2.91406 9.14729 2.91406 8.74477C2.91406 8.34224 3.24037 8.01593 3.6429 8.01593H8.01592V3.6429C8.01592 3.24037 8.34224 2.91406 8.74476 2.91406Z" fill="currentColor"/>
							</svg>
						</div>
					</button>
					<p class="parts__name">Конвеер <b>КЛС-800</b></p>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/parts-sec-component', {
	baseURL: strapiUrl,
	key: 'parts-sec-component',
})

const section = computed(() => data.value?.data || null)

const items = [
	'Конвейерные барабаны',
	'Роликоопоры желобчатые',
	'Стойка дефлектора',
	'Гирлядные роликоопоры',
	'Центрирующая роликоопора',
	'Роликоопора холостой ветви',
]

const spotsDesktop = [
	{ x: '20%', y: '87%', label: 'Конвейерные барабаны' },
	{ x: '27.5%', y: '42%', label: 'Роликоопоры желобчатые' },
	{ x: '40.1%', y: '29.5%', label: 'Стойка дефлектора' },
	{ x: '57.9%', y: '15.5%', label: 'Гирлядные роликоопоры' },
	{ x: '68.4%', y: '12.5%', label: 'Центрирующая роликоопора' },
	{ x: '69.6%', y: '49%', label: 'Роликоопора холостой ветви' },
]

const spots1480 = [
	{ x: '9.5%', y: '87%', label: 'Конвейерные барабаны' },
	{ x: '18%', y: '42%', label: 'Роликоопоры желобчатые' },
	{ x: '32.2%', y: '29.5%', label: 'Стойка дефлектора' },
	{ x: '52.4%', y: '15.5%', label: 'Гирлядные роликоопоры' },
	{ x: '64.2%', y: '12.5%', label: 'Центрирующая роликоопора' },
	{ x: '65.6%', y: '49%', label: 'Роликоопора холостой ветви' },
]

const spots1250 = [
	{ x: '-8.7%', y: '87%', label: 'Конвейерные барабаны' },
	{ x: '1.5%', y: '42%', label: 'Роликоопоры желобчатые' },
	{ x: '18.6%', y: '29.5%', label: 'Стойка дефлектора' },
	{ x: '42.8%', y: '15.5%', label: 'Гирлядные роликоопоры' },
	{ x: '57%', y: '12.5%', label: 'Центрирующая роликоопора' },
	{ x: '58.7%', y: '49%', label: 'Роликоопора холостой ветви' },
]

const spots980 = [
	{ x: '14.4%', y: '87%', label: 'Конвейерные барабаны' },
	{ x: '22.5%', y: '42%', label: 'Роликоопоры желобчатые' },
	{ x: '35.9%', y: '29.5%', label: 'Стойка дефлектора' },
	{ x: '55%', y: '15.5%', label: 'Гирлядные роликоопоры' },
	{ x: '66.2%', y: '12.5%', label: 'Центрирующая роликоопора' },
	{ x: '67.5%', y: '49%', label: 'Роликоопора холостой ветви' },
]

const spots750 = [
	{ x: '14.4%', y: '75.3%', label: 'Конвейерные барабаны' },
	{ x: '22.5%', y: '36.3%', label: 'Роликоопоры желобчатые' },
	{ x: '35.9%', y: '25.5%', label: 'Стойка дефлектора' },
	{ x: '55%', y: '13.4%', label: 'Гирлядные роликоопоры' },
	{ x: '66.2%', y: '10.8%', label: 'Центрирующая роликоопора' },
	{ x: '67.5%', y: '42.4%', label: 'Роликоопора холостой ветви' },
]

const spots400 = [
	{ x: '14.4%', y: '66.6%', label: 'Конвейерные барабаны' },
	{ x: '22.5%', y: '32.2%', label: 'Роликоопоры желобчатые' },
	{ x: '35.9%', y: '22.6%', label: 'Стойка дефлектора' },
	{ x: '55%', y: '11.9%', label: 'Гирлядные роликоопоры' },
	{ x: '66.2%', y: '9.6%', label: 'Центрирующая роликоопора' },
	{ x: '67.5%', y: '37.5%', label: 'Роликоопора холостой ветви' },
]

const spots = ref(spotsDesktop)
const active = ref(0)

function syncSpots() {
	if (window.matchMedia('(max-width: 400px)').matches) spots.value = spots400
	else if (window.matchMedia('(max-width: 750px)').matches) spots.value = spots750
	else if (window.matchMedia('(max-width: 980px)').matches) spots.value = spots980
	else if (window.matchMedia('(max-width: 1250px)').matches) spots.value = spots1250
	else if (window.matchMedia('(max-width: 1480px)').matches) spots.value = spots1480
	else spots.value = spotsDesktop
}

onMounted(() => {
	syncSpots()
	window.addEventListener('resize', syncSpots)
})

onBeforeUnmount(() => {
	window.removeEventListener('resize', syncSpots)
})
</script>
