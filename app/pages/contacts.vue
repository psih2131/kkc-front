<template>
	<main class="main">
		<section class="contacts-hero">
			<div class="contacts-hero__line" aria-hidden="true"></div>
			<div class="container contacts-hero__layout">
				<div class="contacts-hero__copy">
					<h1 v-html="page?.title"></h1>
					<p>{{ page?.text }}</p>
					<CutBtn text="Получить консультацию" @click="modal.openModal('consultation')" />
				</div>
				<div class="contacts-hero__stage">
					<div class="contacts-hero__stage-wrapper">
						<img :src="heroSrc" :alt="page?.image?.alternativeText || 'Предприятие ККС'">
					</div>
					
				</div>
			</div>
		</section>

		<section class="contacts-info">
			<div class="container">
				<div class="contacts-info__grid">
					<div class="contacts-info__grid-wrapper">
						<div class="contacts-info__cell">
							<p class="contacts-info__label">
								<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
									<path d="M3.1986 3.33464H6.94541L8.15309 6.34966L6.21301 7.64126C5.98085 7.79581 5.84141 8.05601 5.84141 8.33464C5.84353 8.41266 5.84141 8.33547 5.84141 8.33547L5.84141 8.33634L5.84142 8.33821L5.84144 8.34241L5.84157 8.35269C5.84169 8.36037 5.8419 8.3697 5.84225 8.38063C5.84296 8.40247 5.84423 8.43072 5.84652 8.46494C5.85109 8.53335 5.85969 8.62583 5.87587 8.73894C5.90822 8.96502 5.97099 9.27473 6.09286 9.63983C6.33756 10.3729 6.81837 11.3221 7.7548 12.2572C8.69124 13.1924 9.64173 13.6725 10.3758 13.9169C10.7414 14.0386 11.0516 14.1013 11.278 14.1336C11.3912 14.1497 11.4838 14.1583 11.5524 14.1629C11.5866 14.1651 11.6149 14.1664 11.6368 14.1671C11.6477 14.1675 11.6571 14.1677 11.6648 14.1678L11.675 14.1679L11.6793 14.168L11.6811 14.168L11.682 14.168C11.682 14.168 11.7752 14.1629 11.6828 14.168C11.9989 14.168 12.2879 13.9896 12.4292 13.7073L12.9881 12.5911L16.6898 13.2072V16.8071C14.9281 17.0615 10.1702 17.3123 6.43148 13.5787C2.69272 9.84513 2.94383 5.09388 3.1986 3.33464ZM7.57185 8.73971L9.07888 7.73641C9.73556 7.29923 9.99582 6.46245 9.7027 5.73068L8.49502 2.71565C8.24156 2.08289 7.62786 1.66797 6.94541 1.66797H3.155C2.39686 1.66797 1.68322 2.19394 1.55876 3.01539C1.27561 4.88422 0.890206 10.4021 5.25134 14.7572C9.61247 19.1123 15.138 18.7274 17.0095 18.4447C17.8321 18.3204 18.3587 17.6077 18.3587 16.8507V13.2072C18.3587 12.3925 17.7689 11.6972 16.9641 11.5633L13.2625 10.9472C12.5397 10.8269 11.823 11.1914 11.4953 11.8458L11.2062 12.4233C11.1153 12.401 11.0138 12.3724 10.9036 12.3357C10.386 12.1634 9.6675 11.8102 8.93495 11.0787C8.2024 10.3472 7.84873 9.62969 7.67619 9.11278C7.62956 8.9731 7.596 8.84751 7.57185 8.73971Z" fill="#1F1F1F"/>
								</svg>
								Номера телефона (основные)
							</p>
							<div class="contacts-info__phones">
								<p v-for="item in mainPhones" :key="item.id">
									<a :href="item.link">{{ item.value }}</a>
									<span v-if="item.description"> - {{ item.description }}</span>
								</p>
							</div>
						</div>
						<div class="contacts-info__cell">
							<p class="contacts-info__label">
								<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
									<path d="M3.1986 3.33464H6.94541L8.15309 6.34966L6.21301 7.64126C5.98085 7.79581 5.84141 8.05601 5.84141 8.33464C5.84353 8.41266 5.84141 8.33547 5.84141 8.33547L5.84141 8.33634L5.84142 8.33821L5.84144 8.34241L5.84157 8.35269C5.84169 8.36037 5.8419 8.3697 5.84225 8.38063C5.84296 8.40247 5.84423 8.43072 5.84652 8.46494C5.85109 8.53335 5.85969 8.62583 5.87587 8.73894C5.90822 8.96502 5.97099 9.27473 6.09286 9.63983C6.33756 10.3729 6.81837 11.3221 7.7548 12.2572C8.69124 13.1924 9.64173 13.6725 10.3758 13.9169C10.7414 14.0386 11.0516 14.1013 11.278 14.1336C11.3912 14.1497 11.4838 14.1583 11.5524 14.1629C11.5866 14.1651 11.6149 14.1664 11.6368 14.1671C11.6477 14.1675 11.6571 14.1677 11.6648 14.1678L11.675 14.1679L11.6793 14.168L11.6811 14.168L11.682 14.168C11.682 14.168 11.7752 14.1629 11.6828 14.168C11.9989 14.168 12.2879 13.9896 12.4292 13.7073L12.9881 12.5911L16.6898 13.2072V16.8071C14.9281 17.0615 10.1702 17.3123 6.43148 13.5787C2.69272 9.84513 2.94383 5.09388 3.1986 3.33464ZM7.57185 8.73971L9.07888 7.73641C9.73556 7.29923 9.99582 6.46245 9.7027 5.73068L8.49502 2.71565C8.24156 2.08289 7.62786 1.66797 6.94541 1.66797H3.155C2.39686 1.66797 1.68322 2.19394 1.55876 3.01539C1.27561 4.88422 0.890206 10.4021 5.25134 14.7572C9.61247 19.1123 15.138 18.7274 17.0095 18.4447C17.8321 18.3204 18.3587 17.6077 18.3587 16.8507V13.2072C18.3587 12.3925 17.7689 11.6972 16.9641 11.5633L13.2625 10.9472C12.5397 10.8269 11.823 11.1914 11.4953 11.8458L11.2062 12.4233C11.1153 12.401 11.0138 12.3724 10.9036 12.3357C10.386 12.1634 9.6675 11.8102 8.93495 11.0787C8.2024 10.3472 7.84873 9.62969 7.67619 9.11278C7.62956 8.9731 7.596 8.84751 7.57185 8.73971Z" fill="#1F1F1F"/>
								</svg>
								Номер телефона (Отдел продаж)
							</p>
							<div class="contacts-info__phones">
								<p v-for="item in salePhones" :key="item.id">
									<a :href="item.link">{{ item.value }}</a>
									<span v-if="item.description"> - {{ item.description }}</span>
								</p>
							</div>
						</div>
						<div class="contacts-info__cell">
							<p class="contacts-info__label">
								<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
									<path d="M1.66797 4.9987C1.66797 4.07822 2.4152 3.33203 3.33695 3.33203H16.6888C17.6105 3.33203 18.3578 4.07822 18.3578 4.9987V14.9987C18.3578 15.9192 17.6105 16.6654 16.6888 16.6654H3.33695C2.4152 16.6654 1.66797 15.9192 1.66797 14.9987V4.9987ZM4.6042 4.9987L10.0129 9.72472L15.4215 4.9987H4.6042ZM16.6888 6.106L10.5624 11.4592C10.2478 11.7341 9.77797 11.7341 9.46335 11.4592L3.33695 6.106V14.9987H16.6888V6.106Z" fill="#1F1F1F"/>
								</svg>
								Электронная почта
							</p>
							<div class="contacts-info__phones">
								<p v-for="item in emails" :key="item.id">
									<a :href="item.link">{{ item.value }}</a>
									<span v-if="item.description"> - {{ item.description }}</span>
								</p>
							</div>
						</div>
						<div class="contacts-info__cell">
							<p class="contacts-info__label">
								<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
									<path d="M10.0129 3.33464C6.32586 3.33464 3.33695 6.3194 3.33695 10.0013C3.33695 13.6832 6.32586 16.668 10.0129 16.668C13.6999 16.668 16.6888 13.6832 16.6888 10.0013C16.6888 6.3194 13.6999 3.33464 10.0129 3.33464ZM1.66797 10.0013C1.66797 5.39893 5.4041 1.66797 10.0129 1.66797C14.6216 1.66797 18.3578 5.39893 18.3578 10.0013C18.3578 14.6037 14.6216 18.3346 10.0129 18.3346C5.4041 18.3346 1.66797 14.6037 1.66797 10.0013ZM10.0129 5.0013C10.4737 5.0013 10.8473 5.3744 10.8473 5.83464V9.65612L13.1064 11.912C13.4323 12.2375 13.4323 12.7651 13.1064 13.0906C12.7805 13.416 12.2521 13.416 11.9263 13.0906L9.42279 10.5906C9.26629 10.4343 9.17837 10.2223 9.17837 10.0013V5.83464C9.17837 5.3744 9.55198 5.0013 10.0129 5.0013Z" fill="#1F1F1F"/>
								</svg>
								Время работы
							</p>
							<p class="contacts-info__hours">
								<template v-for="(item, index) in timeWork" :key="item.id">
									<br v-if="index">{{ item.name }} - <b>{{ item.value }}</b>
								</template>
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>

		<section class="contacts-map" id="map">
			<div class="container">
				<div class="contacts-map__frame">
					<div class="contacts-map__canvas">
						<ClientOnly>
							<YandexMap
								:settings="{
									location: {
										center: officeCoords,
										zoom: 12,
									},
								}"
								width="100%"
								height="100%"
							>
								<YandexMapDefaultSchemeLayer :settings="{ customization: mapCustomization }" />
								<YandexMapDefaultFeaturesLayer />
								<YandexMapMarker
									:settings="{ coordinates: officeCoords }"
									position="top left-center"
								>
									<img
										class="contacts-map__pin"
										:src="pin"
										alt=""
										width="77"
										height="77"
									>
								</YandexMapMarker>
							</YandexMap>
						</ClientOnly>
					</div>

					<article class="contacts-map__card">
						<p class="contacts-map__label">
							<UiIcon name="location" :size="20" />
							Юредичесский адрес предприятия
						</p>
						<p class="contacts-map__address">
							{{ page?.address_text }}
						</p>
					</article>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup>
import {
	YandexMap,
	YandexMapDefaultFeaturesLayer,
	YandexMapDefaultSchemeLayer,
	YandexMapMarker,
} from 'vue-yandex-maps'
import hero from '~/assets/images/contacts-page/hero.jpg'
import pin from '~/assets/images/contacts-page/map-pin.svg'
import mapCustomization from '~/assets/maps/yandex-gray-day.json'

const modal = useModalStore()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data: contactsData } = await useFetch('/api/contacts-page', {
	baseURL: strapiUrl,
	key: 'contacts-page',
	query: {
		'populate[image]': true,
		'populate[contacts][populate]': '*',
	},
})

const page = computed(() => contactsData.value?.data || null)
const contacts = computed(() => page.value?.contacts || {})
const mainPhones = computed(() => contacts.value.main_phones || [])
const salePhones = computed(() => contacts.value.sale_phones || [])
const emails = computed(() => contacts.value.emails || [])
const timeWork = computed(() => contacts.value.time_work || [])

const heroSrc = computed(() => {
	const url = page.value?.image?.url
	if (!url) return hero
	if (/^https?:\/\//i.test(url)) return url
	return `${strapiUrl}${url}`
})

const officeCoords = computed(() => {
	const parts = String(page.value?.map_coordinates_yandex || '')
		.split(',')
		.map((part) => Number(part.trim()))
		.filter((value) => Number.isFinite(value))

	if (parts.length >= 2) return [parts[0], parts[1]]
	return [36.25194, 54.54889]
})

useSeoMeta({
	title: 'Контакты — Калужские конвеерные системы',
	description: () => page.value?.text || 'Контакты предприятия Калужские конвеерные системы',
})
</script>
