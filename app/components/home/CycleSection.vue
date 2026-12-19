<template>
	<section
		class="cycle"
		:class="{
			'cycle--single': isSingleSlide,
			'cycle--no-width-anim': noWidthAnim,
		}"
		id="production"
	>
		<div class="cycle__decor" aria-hidden="true">
			<div class="cycle__line cycle__line--bottom"></div>
			<div class="cycle__rail"></div>
			<i class="cycle__dot cycle__dot--top"></i>
			<i class="cycle__dot cycle__dot--bottom"></i>
		</div>
		<div class="container">
			<div class="cycle__head">
				<h2>
					<img class="cycle__mark" src="~/assets/images/text-logo.svg" alt="" width="87" height="34">
					<template v-for="(line, index) in cycleTitleLines" :key="index">
						<br v-if="index">{{ line }}
					</template>
				</h2>
				<div class="cycle__aside">
					<p>{{ cycleSection.text }}</p>
					<CutLink text="Подробнее о производстве" to="/production" />
				</div>
			</div>

			<div class="cycle__row">
				<ClientOnly>
					<swiper-container ref="cycleSwiper" class="cycle__swiper" :init="false">
						<swiper-slide
							v-for="(item, index) in cycle"
							:key="item.id"
							:class="{ 'is-active-slide': isSingleSlide || index === cycleIndex }"
							:style="slideStyle(index)"
						>
							<article
								class="cycle-card"
								:class="{ 'is-active': isSingleSlide || index === cycleIndex }"
								@click="goToCycle(index, { scroll: isSingleSlide })"
							>
								<img :src="item.image" :alt="item.title">
								<p class="cycle-card__num">{{ item.num }}</p>
								<span class="cycle-card__mark" aria-hidden="true">
									<span v-if="item.icon" class="cycle-card__icon" v-html="item.icon"></span>
									<UiIcon v-else name="develop" :size="23" />
								</span>
								<h3>{{ item.title }}</h3>
								<p class="cycle-card__text">{{ item.text }}</p>
								<svg class="cycle-card__stroke" viewBox="0 0 525 615" preserveAspectRatio="none" aria-hidden="true">
									<path d="M20 0H505L525 20V595L505 615H20L0 595V20L20 0Z" />
								</svg>
							</article>
						</swiper-slide>
					</swiper-container>
				</ClientOnly>

				<div class="cycle__nav">
					<button
						type="button"
						class="cycle__nav-btn cycle__nav-btn--prev"
						aria-label="Предыдущий цех"
						@click="cyclePrev"
					>
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M11.7071 5.29289C11.3166 4.90237 10.6834 4.90237 10.2929 5.29289L4.29289 11.2929C4.10536 11.4804 4 11.7348 4 12C4 12.2652 4.10536 12.5196 4.29289 12.7071L10.2929 18.7071C10.6834 19.0976 11.3166 19.0976 11.7071 18.7071C12.0976 18.3166 12.0976 17.6834 11.7071 17.2929L7.41421 13L19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11L7.41421 11L11.7071 6.70711C12.0976 6.31658 12.0976 5.68342 11.7071 5.29289Z" fill="currentColor"/>
						</svg>
					</button>

					<div class="cycle__segments" aria-hidden="true">
						<i
							v-for="(item, index) in cycle"
							:key="item.id"
							:class="{ 'is-active': cycleIndex === index }"
						/>
					</div>

					<button
						type="button"
						class="cycle__nav-btn cycle__nav-btn--next"
						aria-label="Следующий цех"
						@click="cycleNext"
					>
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M12.2929 5.29289C12.6834 4.90237 13.3166 4.90237 13.7071 5.29289L19.7071 11.2929C19.8946 11.4804 20 11.7348 20 12C20 12.2652 19.8946 12.5196 19.7071 12.7071L13.7071 18.7071C13.3166 19.0976 12.6834 19.0976 12.2929 18.7071C11.9024 18.3166 11.9024 17.6834 12.2929 17.2929L16.5858 13L5 13C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11L16.5858 11L12.2929 6.70711C11.9024 6.31658 11.9024 5.68342 12.2929 5.29289Z" fill="currentColor"/>
						</svg>
					</button>
				</div>
			</div>

			<div class="cycle__progress">
				<span><b>{{ cycleIndex + 1 }}</b>/{{ cycle.length }}</span>
				<div class="cycle__track">
					<i :style="{ width: `${100 / cycle.length}%`, transform: `translateX(${cycleIndex * 100}%)` }"></i>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import workshop from '~/assets/images/depart-img-1.jpg'
import { newsImage } from '~/utils/news'

const props = defineProps({
	section: {
		type: Object,
		default: () => ({}),
	},
})

const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')
const cycleSection = computed(() => props.section || {})

const cycleTitleLines = computed(() => {
	const title = cycleSection.value.title || ''
	return title.split(/(?=производства)/i).map((line) => line.trim()).filter(Boolean)
})

const cycle = computed(() => (cycleSection.value.cycle_slider || []).map((item, index) => ({
	id: item.id || index,
	num: `${String(index + 1).padStart(2, '0')}.`,
	title: item.title || '',
	text: item.text || cycleSection.value.text || '',
	image: newsImage(strapiUrl, item.image, workshop),
	icon: item.svg_icon || '',
})))

const SINGLE_MQ = '(max-width: 750px)'
const CYCLE_ANIM_MS = 400
const CYCLE_GAP = 16

const WIDTH_STEPS = [
	{ query: '(max-width: 750px)', single: true },
	{ query: '(max-width: 980px)', active: 454, inactive: 250 },
	{ query: '(max-width: 1250px)', active: 442, inactive: 243 },
	{ query: '(max-width: 1480px)', active: 435, inactive: 239 },
	{ query: null, active: 525, inactive: 289 },
]

const cycleSwiper = ref(null)
const cycleIndex = ref(0)
const cycleBusy = ref(false)
const isSingleSlide = ref(false)
const noWidthAnim = ref(false)
const slideWidths = ref({ active: 525, inactive: 289 })

let mediaLists = []
let pendingMove = null

function wait(ms) {
	return new Promise((resolve) => window.setTimeout(resolve, ms))
}

function waitCycleTransition(swiper, speed) {
	return new Promise((resolve) => {
		let done = false
		const finish = () => {
			if (done) return
			done = true
			swiper.off('slideChangeTransitionEnd', finish)
			resolve()
		}
		swiper.on('slideChangeTransitionEnd', finish)
		window.setTimeout(finish, speed + 80)
	})
}

function resolveWidthStep() {
	for (const step of WIDTH_STEPS) {
		if (!step.query || window.matchMedia(step.query).matches) return step
	}
	return WIDTH_STEPS[WIDTH_STEPS.length - 1]
}

function slideStyle(index) {
	if (isSingleSlide.value) return { width: '100%' }
	const width = index === cycleIndex.value ? slideWidths.value.active : slideWidths.value.inactive
	return { width: `${width}px` }
}

function applySwiperMode() {
	const el = cycleSwiper.value
	const swiper = el?.swiper
	if (!el || !swiper) return

	const single = isSingleSlide.value
	swiper.allowTouchMove = single
	swiper.params.slidesPerView = single ? 1 : 'auto'
	swiper.params.spaceBetween = CYCLE_GAP
	swiper.params.speed = single ? 300 : CYCLE_ANIM_MS
	swiper.update()
	swiper.slideTo(cycleIndex.value, 0)
}

function syncLayoutMode() {
	const step = resolveWidthStep()
	const nextSingle = !!step.single
	const nextWidths = nextSingle
		? { active: 0, inactive: 0 }
		: { active: step.active, inactive: step.inactive }

	const changed =
		nextSingle !== isSingleSlide.value
		|| nextWidths.active !== slideWidths.value.active
		|| nextWidths.inactive !== slideWidths.value.inactive

	isSingleSlide.value = nextSingle
	slideWidths.value = nextWidths

	if (changed) nextTick(() => applySwiperMode())
}

function flushPending() {
	if (!pendingMove) return
	const next = pendingMove
	pendingMove = null
	goToCycle(next.index, next.opts)
}

async function goToCycle(index, opts = {}) {
	const { scroll = false } = opts
	const swiper = cycleSwiper.value?.swiper
	if (!swiper) return

	const next = Math.max(0, Math.min(index, cycle.value.length - 1))
	if (next === cycleIndex.value) return

	if (cycleBusy.value) {
		pendingMove = { index: next, opts }
		return
	}

	if (isSingleSlide.value) {
		cycleBusy.value = true
		cycleIndex.value = next
		swiper.slideTo(next, 300)
		await waitCycleTransition(swiper, 300)
		cycleBusy.value = false
		flushPending()
		return
	}

	cycleBusy.value = true
	noWidthAnim.value = scroll
	cycleIndex.value = next

	await nextTick()
	swiper.update()

	if (scroll) {
		if (swiper.animating) {
			swiper.slideTo(swiper.activeIndex, 0)
		}
		const moving = swiper.slideTo(next, CYCLE_ANIM_MS)
		if (moving !== false) {
			await waitCycleTransition(swiper, CYCLE_ANIM_MS)
		}
	}
	else {
		await wait(CYCLE_ANIM_MS)
	}

	await nextTick()
	swiper.update()
	noWidthAnim.value = false
	cycleBusy.value = false
	flushPending()
}

function cyclePrev() {
	goToCycle(cycleIndex.value - 1, { scroll: true })
}

function cycleNext() {
	goToCycle(cycleIndex.value + 1, { scroll: true })
}

onMounted(async () => {
	mediaLists = WIDTH_STEPS
		.filter((step) => step.query)
		.map((step) => window.matchMedia(step.query))

	syncLayoutMode()
	mediaLists.forEach((mql) => mql.addEventListener('change', syncLayoutMode))

	await nextTick()
	const el = cycleSwiper.value
	if (!el) return

	Object.assign(el, {
		slidesPerView: isSingleSlide.value ? 1 : 'auto',
		spaceBetween: CYCLE_GAP,
		speed: isSingleSlide.value ? 300 : CYCLE_ANIM_MS,
		watchOverflow: true,
		initialSlide: cycleIndex.value,
		allowTouchMove: isSingleSlide.value,
	})
	el.initialize()
	await nextTick()
	el.swiper?.update()
	el.swiper?.slideTo(cycleIndex.value, 0)
})

onBeforeUnmount(() => {
	mediaLists.forEach((mql) => mql.removeEventListener('change', syncLayoutMode))
})
</script>
