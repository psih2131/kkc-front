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
						<p v-if="data.price" class="product-specs__price">
							<small v-if="data.price.from">{{ data.price.from }}</small>
							{{ data.price.amount }}
							<span>{{ data.price.unit }}</span>
							<small>{{ data.price.per }}</small>
						</p>
						<p v-else-if="data.priceHtml" class="product-specs__price" v-html="data.priceHtml"></p>
						<ProductBtn :text="data.more.label" dark icon="arrow-up" @click="modal.openModal('consultation')" />
					</article>
				</div>

				<div class="product-specs__view">
					<h2 v-html="data.title"></h2>
					<div v-if="data.image" class="product-specs__media">
						<div class="product-specs__photo" :style="{
							'--photo-top': data.photo?.top,
							'--photo-width': data.photo?.width,
							'--photo-height': data.photo?.height,
						}">
							<img :src="data.image" :alt="data.imageAlt">

							<button
								v-for="(hot, index) in data.hots"
								:key="hot.label"
								type="button"
								class="product-specs__hot"
								:class="{ 'is-open': openHot === index }"
								:style="{ left: hot.left, top: hot.top }"
								:aria-label="hot.label"
								@click="toggleHot(index)"
							>
								<span class="product-specs__hot-name">{{ hot.label }}</span>
								<i class="product-specs__hot-plus"><UiIcon name="plus" :size="12" /></i>
							</button>
						</div>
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
