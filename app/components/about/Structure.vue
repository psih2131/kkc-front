<template>
	<section class="about-structure" id="structure">
		<div class="container">
			<div class="about-structure__head">
				<img
					v-if="data.logo"
					class="about-structure__logo"
					src="~/assets/images/header-logo.svg"
					alt="KKC"
					width="106"
					height="41"
				>
				<h2>{{ data.title }}</h2>
			</div>

			<div class="about-structure__layout">
				<nav class="about-structure__nav" aria-label="Структура">
					<button
						v-for="item in data.items"
						:key="item.id"
						type="button"
						:class="{ 'is-active': active === item.id }"
						@click="goTo(item.id)"
					>
						{{ item.label }}
					</button>
				</nav>

				<div class="about-structure__panels">
					<Fancybox>
						<article
							v-for="(item, index) in data.items"
							:id="item.id"
							:key="item.id"
							class="about-structure__panel"
						>
							<div class="about-structure__photos">
								<a
									v-for="(photo, photoIndex) in item.photos"
									:key="`${item.id}-${photoIndex}`"
									data-fancybox="structure"
									:href="photo"
									:data-caption="item.label"
								>
									<img :src="photo" :alt="item.label">
									<span class="about-structure__expand">
										<UiIcon name="expand" :size="24" />
									</span>
									<span class="sr-only">Открыть фото {{ photoIndex + 1 }}</span>
								</a>
							</div>
							<ul class="about-structure__facts">
								<li><b>12</b> сотрудников</li>
								<li><b>256</b> станков и лазеров</li>
								<li><b>7</b> цехов</li>
							</ul>
							<p>{{ data.text }}</p>
							<a
								v-if="index === data.items.length - 1 && data.button"
								class="product-btn"
								:href="data.button.href"
							>
								{{ data.button.label }}
								<UiIcon name="arrow-up" :size="24" />
							</a>
						</article>
					</Fancybox>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
const props = defineProps({
	data: { type: Object, required: true },
})

const active = ref(props.data.items[0]?.id || '')

function syncActive() {
	const line = window.innerHeight * 0.35
	let current = props.data.items[0]?.id || ''
	props.data.items.forEach((item) => {
		const node = document.getElementById(item.id)
		if (node && node.getBoundingClientRect().top <= line) current = item.id
	})
	active.value = current
}

function goTo(id) {
	active.value = id
	document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
	syncActive()
	window.addEventListener('scroll', syncActive, { passive: true })
})

onUnmounted(() => {
	window.removeEventListener('scroll', syncActive)
})
</script>
