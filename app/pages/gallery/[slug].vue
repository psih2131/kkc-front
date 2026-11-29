<template>
	<main class="gallery-page">
		<section class="gallery-album">
			<div class="gallery-album__line" aria-hidden="true"></div>
			<div class="container">
				<p class="gallery-album__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					<NuxtLink to="/gallery">Галерея</NuxtLink> -
					{{ category.title }}
				</p>
				<div class="gallery-album__head">
					<h1>{{ category.title }} <span>({{ category.photos.length }})</span></h1>
					<NuxtLink class="product-btn" to="/gallery">
						Все категории
						<UiIcon name="enter" :size="24" />
					</NuxtLink>
				</div>

				<Fancybox>
					<div class="gallery-album__featured">
						<a
							v-for="(photo, index) in featured"
							:key="`feat-${index}`"
							data-fancybox="gallery-album"
							:href="photo"
							:data-caption="`${category.title} — ${index + 1}`"
						>
							<img :src="photo" :alt="`${category.title} ${index + 1}`">
							<span class="gallery-album__expand">
								<UiIcon name="expand" :size="24" />
							</span>
						</a>
					</div>

					<div v-if="rest.length" class="gallery-album__grid">
						<a
							v-for="(photo, index) in rest"
							:key="`rest-${index}`"
							data-fancybox="gallery-album"
							:href="photo"
							:data-caption="`${category.title} — ${index + featured.length + 1}`"
						>
							<img :src="photo" :alt="`${category.title} ${index + featured.length + 1}`">
							<span class="gallery-album__expand">
								<UiIcon name="expand" :size="24" />
							</span>
						</a>
					</div>
				</Fancybox>
			</div>
		</section>

		<section class="gallery-cats gallery-cats--album">
			<div class="container">
				<div class="gallery-cats__head">
					<h2>Другие категории</h2>
					<span class="gallery-cats__split" aria-hidden="true"></span>
					<p>
						Продукция KKC широко используется в теплоэнергетике, портах, на цементных заводах, в угольных шахтах и металлургии, а также в лёгкой конвейерной отрасли.
					</p>
				</div>

				<div class="gallery-cats__grid">
					<NuxtLink
						v-for="item in otherCategories"
						:key="item.slug"
						class="gallery-cats__card"
						:to="`/gallery/${item.slug}`"
					>
						<img :src="item.image" :alt="item.title">
						<span class="gallery-cats__caption">{{ item.title }}</span>
						<span class="gallery-cats__add">
							<UiIcon name="plus" :size="24" />
						</span>
					</NuxtLink>
				</div>
			</div>
		</section>

		<HomeContactsSection />
	</main>
</template>

<script setup>
import { galleryCategories, getGalleryCategory } from '~/data/gallery'

const route = useRoute()
const category = getGalleryCategory(String(route.params.slug))

if (!category) {
	throw createError({ statusCode: 404, statusMessage: 'Category not found' })
}

const featured = computed(() => category.photos.slice(0, 3))
const rest = computed(() => category.photos.slice(3))
const otherCategories = computed(() =>
	galleryCategories.filter(item => item.slug !== category.slug).slice(0, 3),
)

useSeoMeta({
	title: `${category.title} — Галерея ККС`,
	description: `Фотографии категории ${category.title}`,
})
</script>
