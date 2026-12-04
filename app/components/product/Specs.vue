<template>
	<section
		class="product-specs"
		:class="{
			'product-specs--cream': data.cream,
			'product-specs--wash': data.wash,
			'product-specs--price-mid': data.priceScale === 'mid',
			'product-specs--price-drum': data.priceScale === 'drum',
		}"
		id="specs"
	>
		<div class="product-specs__bar" aria-hidden="true"></div>
		<div class="product-specs__line product-specs__line--bottom" aria-hidden="true"></div>
		<div class="product-specs__wrapper">
			<div class="container product-specs__grid">
				<div class="product-specs__board">
					<article v-for="metric in data.metrics" :key="metric.label" class="product-specs__cell">
						<p class="product-specs__value">{{ metric.value }} <small v-if="metric.unit">{{ metric.unit }}</small></p>
						<p class="product-specs__label">{{ metric.label }}</p>
					</article>
					<article class="product-specs__cell product-specs__cell--list" :class="{ 'product-specs__cell--options': data.optionsTitle }">
						<p v-if="data.optionsTitle" class="product-specs__options">{{ data.optionsTitle }}</p>
						<ul>
							<li v-for="item in data.points" :key="item">
								<UiIcon name="plus" :size="24" />
								<span>{{ item }}</span>
							</li>
						</ul>
					</article>
					<article class="product-specs__cell product-specs__cell--price">
						<p class="product-specs__price">
							<small v-if="data.price.from">{{ data.price.from }}</small>
							{{ data.price.amount }}
							<span>{{ data.price.unit }}</span>
							<small>{{ data.price.per }}</small>
						</p>
						<ProductBtn :text="data.more.label" dark icon="arrow-up" @click="modal.openModal('consultation')" />
					</article>
				</div>

				<div class="product-specs__view">
					<h2 v-html="data.title"></h2>
					<div class="product-specs__photo" :style="data.photo">
						<img :src="data.image" :alt="data.imageAlt">

						<button
							v-if="data.hots?.[0]"
							type="button"
							class="product-specs__hot"
							:class="{ 'is-open': openHot === 0 }"
							:style="{ left: data.hots[0].left, top: data.hots[0].top }"
							:aria-label="data.hots[0].label"
							@click="toggleHot(0)"
						>
							<span class="product-specs__hot-name">{{ data.hots[0].label }}</span>
							<i class="product-specs__hot-plus"><UiIcon name="plus" :size="12" /></i>
						</button>

						<button
							v-if="data.hots?.[1]"
							type="button"
							class="product-specs__hot"
							:class="{ 'is-open': openHot === 1 }"
							:style="{ left: data.hots[1].left, top: data.hots[1].top }"
							:aria-label="data.hots[1].label"
							@click="toggleHot(1)"
						>
							<span class="product-specs__hot-name">{{ data.hots[1].label }}</span>
							<i class="product-specs__hot-plus"><UiIcon name="plus" :size="12" /></i>
						</button>

						<button
							v-if="data.hots?.[2]"
							type="button"
							class="product-specs__hot"
							:class="{ 'is-open': openHot === 2 }"
							:style="{ left: data.hots[2].left, top: data.hots[2].top }"
							:aria-label="data.hots[2].label"
							@click="toggleHot(2)"
						>
							<span class="product-specs__hot-name">{{ data.hots[2].label }}</span>
							<i class="product-specs__hot-plus"><UiIcon name="plus" :size="12" /></i>
						</button>

						<button
							v-if="data.hots?.[3]"
							type="button"
							class="product-specs__hot"
							:class="{ 'is-open': openHot === 3 }"
							:style="{ left: data.hots[3].left, top: data.hots[3].top }"
							:aria-label="data.hots[3].label"
							@click="toggleHot(3)"
						>
							<span class="product-specs__hot-name">{{ data.hots[3].label }}</span>
							<i class="product-specs__hot-plus"><UiIcon name="plus" :size="12" /></i>
						</button>
					</div>
				</div>
			</div>
		</div>
		<div class="product-specs__bar-down" aria-hidden="true"></div>
	</section>
</template>

<script setup>
defineProps({
	data: { type: Object, required: true },
})

const modal = useModalStore()
const openHot = ref(null)

function toggleHot(id) {
	openHot.value = openHot.value === id ? null : id
}
</script>
