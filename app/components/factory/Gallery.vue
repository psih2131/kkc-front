<template>
	<section class="factory-gallery" id="photos">
		<div class="container">
			<div class="factory-gallery__head">
				<h2>{{ data.title }}</h2>
				<span class="factory-gallery__split" aria-hidden="true"></span>
				<p>{{ data.text }}</p>
				<a class="product-btn" :href="data.button.href">
					{{ data.button.label }}
					<UiIcon name="arrow-up" :size="24" />
				</a>
			</div>

			<Fancybox>
				<div class="factory-gallery__grid">
					<a
						v-for="item in data.items"
						:key="item.title"
						data-fancybox="factory-gallery"
						:href="item.image"
						:data-caption="item.title"
					>
						<img :src="item.image" :alt="item.title">
						<span class="factory-gallery__caption">{{ item.title }}</span>
						<span class="factory-gallery__expand">
							<UiIcon name="expand" :size="24" />
						</span>
					</a>
				</div>
			</Fancybox>
		</div>
	</section>
</template>

<script setup>
defineProps({
	data: { type: Object, required: true },
})
</script>
