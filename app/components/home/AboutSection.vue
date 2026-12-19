<template>
	<section class="about" id="about">
		<div class="about__decor" aria-hidden="true">
			<div class="about__line about__line--top"></div>
			<div class="about__line about__line--mid"></div>
			<div class="about__line about__line--bottom"></div>
			<div class="about__rail about__rail--center"></div>
			<div class="about__rail about__rail--1"></div>
			<div class="about__rail about__rail--2"></div>
			<div class="about__rail about__rail--3"></div>
			<i class="about__dot about__dot--center-top"></i>
			<i class="about__dot about__dot--center-mid"></i>
			<i class="about__dot about__dot--center-bottom"></i>
			<i class="about__dot about__dot--1-top"></i>
			<i class="about__dot about__dot--2-top"></i>
			<i class="about__dot about__dot--3-top"></i>
			<i class="about__dot about__dot--1-bottom"></i>
			<i class="about__dot about__dot--2-bottom"></i>
			<i class="about__dot about__dot--3-bottom"></i>
		</div>
		<div class="container about__grid">
			<div class="about__copy">
				<h2>{{ about.title }}</h2>
				<p>{{ about.text }}</p>
				<div class="about__stats">
					<div class="about__stat about__stat--red">
						<b>{{ about.stat_item_1?.value_text }}</b>
						<span>{{ about.stat_item_1?.description }}</span>
					</div>
					<div class="about__stat">
						<b>{{ about.stat_item_2?.value_text }}</b>
						<span>{{ about.stat_item_2?.description }}</span>
					</div>
				</div>
			</div>
			<div class="about__photos">
				<img class="about__photo about__photo--main" :src="photoMain" :alt="about.img_1?.alternativeText || 'Производственный цех'">
				<div class="about__side">
					<ol class="about__steps">
						<li v-for="(item, index) in steps" :key="item.id || index">
							<b>{{ String(index + 1).padStart(2, '0') }}</b> {{ item.text }}
						</li>
					</ol>
					<div class="about__shot">
						<div class="about__bridge"></div>
						<img class="about__photo about__photo--side" :src="photoSide" :alt="about.img_2?.alternativeText || 'Конвейер на карьере'">
						<NuxtLink class="about__next" to="/about" aria-label="О компании">
							<UiIcon name="arrow-right" :size="22" />
						</NuxtLink>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import aboutMainFallback from '~/assets/images/home-about-1.jpg'
import aboutSideFallback from '~/assets/images/home-about-2.jpg'
import { newsImage } from '~/utils/news'

const props = defineProps({
	about: {
		type: Object,
		default: () => ({}),
	},
})

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')
const about = computed(() => props.about || {})
const steps = computed(() => about.value.list || [])
const photoMain = computed(() => newsImage(strapiUrl, about.value.img_1, aboutMainFallback))
const photoSide = computed(() => newsImage(strapiUrl, about.value.img_2, aboutSideFallback))
</script>
