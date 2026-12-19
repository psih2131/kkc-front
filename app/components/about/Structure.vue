<template>
	<section class="about-structure" id="structure">
		<div class="about-structure__edge about-structure__edge--top" aria-hidden="true"></div>
		<div class="about-structure__edge about-structure__edge--bottom" aria-hidden="true"></div>
		<div class="container">
			<div class="about-structure__head">

				<svg v-if="data.logo" width="107" height="41" viewBox="0 0 107 41" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M10.5737 0.678876L0.378906 0.754539V19.1806H3.77718L10.5737 13.1392V0.678876Z" fill="#E73D3D"/>
				<path d="M7.55304 19.1806L24.922 0.678876H37.7599L20.391 19.1806H7.55304Z" fill="#E73D3D"/>
				<path d="M3.77718 21.0685H0.378906V39.9478H10.5737V28.2427L3.77718 21.0685Z" fill="#E73D3D"/>
				<path d="M21.1461 21.0685H7.17546L23.4117 39.9478H37.7599L21.1461 21.0685Z" fill="#E73D3D"/>
				<path d="M47.5772 0.678876H40.7806L36.6272 5.20991V19.1806H40.7806L47.5772 13.1392V0.678876Z" fill="#E73D3D"/>
				<path d="M61.1703 0.678876L43.8013 19.1806H56.2616L73.6306 0.678876H61.1703Z" fill="#E73D3D"/>
				<path d="M40.403 21.0685H36.6272V35.4168L40.7806 39.9478H47.1996V27.8651L40.403 21.0685Z" fill="#E73D3D"/>
				<path d="M57.772 21.0685H43.8013H43.0461L60.0375 39.9478H74.3858L57.772 21.0685Z" fill="#E73D3D"/>
				<path d="M70.6099 19.1806C73.1604 3.78178 82.5005 -0.941434 105.725 0.678876V10.8737C91.1552 9.99522 83.8253 10.0865 81.1823 19.1806H70.6099Z" fill="#E73D3D"/>
				<path d="M3.9381 20.6912L4.0502 20.8092L10.95 28.0925V40.3257H0V20.6912H3.9381ZM21.3152 20.6912L38.5942 40.3257H23.237L6.35112 20.6912H21.3152ZM40.5581 20.6912L47.5758 27.709V40.3257H40.6134L36.3478 35.6722L36.2483 35.5645V20.6912H40.5581ZM57.941 20.6912L75.22 40.3257H59.868L59.7552 40.201L42.1967 20.6912H57.941ZM60.2043 39.5705H73.5489L57.5996 21.4464H43.8929L60.2043 39.5705ZM37.0034 35.2703L40.9452 39.5705H46.8207V28.0217L40.2454 21.4464H37.0034V35.2703ZM23.5829 39.5705H36.923L20.9737 21.4464H7.99642L23.5829 39.5705ZM0.755172 39.5705H10.1948V28.3941L3.61288 21.4464H0.755172V39.5705ZM10.95 13.3091L3.91967 19.5584H0V0.38046L10.5695 0.30155L10.95 0.299338V13.3091ZM38.631 0.30155L20.5534 19.5584H6.67929L24.6456 0.421021L24.757 0.30155H38.631ZM47.9534 0.30155V13.3091L40.9231 19.5584H36.2483V5.06341L40.6134 0.30155H47.9534ZM74.5017 0.30155L56.424 19.5584H42.9276L60.8939 0.421021L61.0052 0.30155H74.5017ZM80.2385 3.21309C85.8946 0.258193 94.1281 -0.507835 105.751 0.303025L106.102 0.327362V11.2751L105.701 11.2508C98.3986 10.8105 92.9901 10.6223 89.0764 11.6535C87.1327 12.1656 85.5768 12.9743 84.3477 14.1911C83.1178 15.4088 82.1915 17.058 81.5438 19.2863L81.4642 19.5584H70.1632L70.2362 19.1196C71.5236 11.3467 74.5428 6.18871 80.2385 3.21309ZM105.347 1.03239C93.9328 0.263134 85.9906 1.06028 80.5881 3.88272C75.2749 6.65855 72.3598 11.4282 71.0577 18.8033H80.9015C81.5721 16.618 82.5263 14.9319 83.816 13.655C85.1599 12.3245 86.8436 11.4602 88.8839 10.9226C92.8636 9.87411 98.2758 10.0522 105.347 10.4735V1.03239ZM44.6724 18.8033H56.0973L72.7576 1.05672H61.3327L44.6724 18.8033ZM37.0034 5.35619V18.8033H40.6362L47.1983 12.9699V1.05672H40.9452L37.0034 5.35619ZM8.42415 18.8033H20.2267L36.8869 1.05672H25.0844L8.42415 18.8033ZM0.755172 1.12973V18.8033H3.63279L10.1948 12.9699V1.05893L0.755172 1.12973Z" fill="#E73D3D"/>
				<path d="M70.6094 21.9004H81.1818C81.8465 30.9498 90.0675 30.9568 105.725 30.9625V40.4021C82.1374 41.548 72.3677 38.609 70.6094 21.9004Z" fill="#E73D3D"/>
				<path d="M81.5345 21.5234L81.5603 21.873C81.7222 24.0775 82.3404 25.6896 83.3818 26.8856C84.4258 28.0844 85.9289 28.9045 87.9335 29.4594C91.9673 30.5759 97.8733 30.5826 105.727 30.5855H106.104V40.7626L105.745 40.7796C93.9586 41.3522 85.5273 40.9144 79.8199 38.1881C76.9508 36.8176 74.7695 34.8692 73.1973 32.1932C71.6292 29.524 70.6786 26.15 70.2357 21.9408L70.1914 21.5234H81.5345ZM71.0343 22.2786C71.4881 26.2258 72.4038 29.3512 73.8485 31.8104C75.3398 34.3489 77.4043 36.1971 80.1458 37.5067C85.6036 40.1137 93.7396 40.5879 105.349 40.0414V31.3399C97.7277 31.3369 91.8222 31.3193 87.7322 30.1873C85.6414 29.6085 83.9862 28.7296 82.8125 27.3819C81.6962 26.1 81.0465 24.429 80.8376 22.2786H71.0343Z" fill="#E73D3D"/>
				</svg>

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
							<div class="about-structure__label-frame">
								<h3 class="about-structure__label">{{ item.label }}</h3>
							</div>
							<div v-if="item.photos?.length" class="about-structure__photos">
								<a
									v-for="(photo, photoIndex) in item.photos"
									:key="`${item.id}-${photoIndex}`"
									data-fancybox="structure"
									:href="photo"
									:data-caption="item.label"
								>
									<img :src="photo" :alt="item.label">
									<span class="about-structure__expand">
										<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
											<path d="M17 2C16.4477 2 16 2.44772 16 3C16 3.55228 16.4477 4 17 4L18.5858 4L14.2929 8.29289C13.9024 8.68342 13.9024 9.31658 14.2929 9.70711C14.6834 10.0976 15.3166 10.0976 15.7071 9.70711L20 5.41422L20 7.00001C20 7.55229 20.4477 8 21 8C21.5523 8 22 7.55229 22 7L22 3C22 2.44772 21.5523 2 21 2H17ZM4 18.5858L4 17C4 16.4477 3.55228 16 3 16C2.44771 16 2 16.4477 2 17L2 21C2 21.5523 2.44772 22 3 22H7C7.55228 22 8 21.5523 8 21C8 20.4477 7.55229 20 7 20H5.41421L9.70711 15.7071C10.0976 15.3166 10.0976 14.6834 9.70711 14.2929C9.31658 13.9024 8.68342 13.9024 8.29289 14.2929L4 18.5858Z" fill="white"/>
										</svg>
									</span>
									<span class="sr-only">Открыть фото {{ photoIndex + 1 }}</span>
								</a>
							</div>
							<ul v-if="itemFacts(item).length" class="about-structure__facts">
								<li v-for="(fact, factIndex) in itemFacts(item)" :key="factIndex">
									<b>{{ fact.value }}</b> {{ fact.label }}
								</li>
							</ul>
							<MarkdownText v-if="item.text" :text="item.text" />
							<template v-else>
								<p v-for="(paragraph, paragraphIndex) in data.paragraphs || []" :key="paragraphIndex">{{ paragraph }}</p>
							</template>
							<ProductBtn
								v-if="item.button?.href"
								:text="item.button.label"
								:to="item.button.href"
								icon="arrow-up"
							/>
							<ProductBtn
								v-else-if="index === data.items.length - 1 && data.button"
								:text="data.button.label"
								:to="data.button.href"
								icon="arrow-up"
							/>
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

const legacyFacts = [
	{ value: '12', label: 'сотрудников' },
	{ value: '256', label: 'станков и лазеров' },
	{ value: '7', label: 'цехов' },
]

function itemFacts(item) {
	if (Array.isArray(item.facts)) return item.facts
	return legacyFacts
}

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
