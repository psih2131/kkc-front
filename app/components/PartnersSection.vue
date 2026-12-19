<template>
	<section class="partners" id="partners">
		<div class="container">
			<div class="partners__head">
				<h2>{{ title }}</h2>
				<p>Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.</p>
			</div>
		</div>
		<div class="partners__viewport">
			<div class="partners__track">
				<div v-for="copy in 2" :key="copy" class="partners__set">
					<div v-for="(logo, index) in logos" :key="`${copy}-${index}`" class="partners__card">
						<img :src="logo.src" :alt="logo.alt">
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import { newsImage } from '~/utils/news'

const localLogos = Object.entries(
	import.meta.glob('~/assets/images/partners/pr-*.png', { eager: true, import: 'default' }),
)
	.sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
	.map(([, src]) => ({ src, alt: '' }))

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data } = await useFetch('/api/partners-sec-component', {
	baseURL: strapiUrl,
	key: 'partners-sec-component',
	query: {
		populate: '*',
	},
})

const section = computed(() => data.value?.data || null)
const title = computed(() => section.value?.section_title || 'Наши партнеры')

const logos = computed(() => {
	const media = section.value?.partners_logos
	if (!media?.length) return localLogos
	return media.map((item) => ({
		src: newsImage(strapiUrl, item),
		alt: item.alternativeText || '',
	}))
})
</script>
