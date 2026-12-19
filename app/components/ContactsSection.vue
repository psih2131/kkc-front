<template>
	<section class="contacts" id="contacts">
		<div class="contacts__cap" aria-hidden="true"></div>
		<div class="contacts__line contacts__line--bottom" aria-hidden="true"></div>
		<div class="container">
			<div class="contacts__top">
				<div class="contacts__offer">
					<h2>{{ section?.title }}</h2>
					<p>{{ section?.text }}</p>
					<CutBtn text="Получить консультацию" @click="modal.openModal('consultation')" />
				</div>
				<div class="contacts__photo">
					<div class="contacts__photo-wrapper">
						<img :src="photoSrc" :alt="section?.image?.alternativeText || 'Офис Калужских конвейерных систем'">
					</div>
				</div>
			</div>

			<div class="contacts__grid">
				<div class="contacts__grid-wrapper">
					<div class="contacts__cell">
						<p class="contacts__label">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M3.1986 3.33464H6.94541L8.15309 6.34966L6.21301 7.64126C5.98085 7.79581 5.84141 8.05601 5.84141 8.33464C5.84353 8.41266 5.84141 8.33547 5.84141 8.33547L5.84141 8.33634L5.84142 8.33821L5.84144 8.34241L5.84157 8.35269C5.84169 8.36037 5.8419 8.3697 5.84225 8.38063C5.84296 8.40247 5.84423 8.43072 5.84652 8.46494C5.85109 8.53335 5.85969 8.62583 5.87587 8.73894C5.90822 8.96502 5.97099 9.27473 6.09286 9.63983C6.33756 10.3729 6.81837 11.3221 7.7548 12.2572C8.69124 13.1924 9.64173 13.6725 10.3758 13.9169C10.7414 14.0386 11.0516 14.1013 11.278 14.1336C11.3912 14.1497 11.4838 14.1583 11.5524 14.1629C11.5866 14.1651 11.6149 14.1664 11.6368 14.1671C11.6477 14.1675 11.6571 14.1677 11.6648 14.1678L11.675 14.1679L11.6793 14.168L11.6811 14.168L11.682 14.168C11.682 14.168 11.7752 14.1629 11.6828 14.168C11.9989 14.168 12.2879 13.9896 12.4292 13.7073L12.9881 12.5911L16.6898 13.2072V16.8071C14.9281 17.0615 10.1702 17.3123 6.43148 13.5787C2.69272 9.84513 2.94383 5.09388 3.1986 3.33464ZM7.57185 8.73971L9.07888 7.73641C9.73556 7.29923 9.99582 6.46245 9.7027 5.73068L8.49502 2.71565C8.24156 2.08289 7.62786 1.66797 6.94541 1.66797H3.155C2.39686 1.66797 1.68322 2.19394 1.55876 3.01539C1.27561 4.88422 0.890206 10.4021 5.25134 14.7572C9.61247 19.1123 15.138 18.7274 17.0095 18.4447C17.8321 18.3204 18.3587 17.6077 18.3587 16.8507V13.2072C18.3587 12.3925 17.7689 11.6972 16.9641 11.5633L13.2625 10.9472C12.5397 10.8269 11.823 11.1914 11.4953 11.8458L11.2062 12.4233C11.1153 12.401 11.0138 12.3724 10.9036 12.3357C10.386 12.1634 9.6675 11.8102 8.93495 11.0787C8.2024 10.3472 7.84873 9.62969 7.67619 9.11278C7.62956 8.9731 7.596 8.84751 7.57185 8.73971Z" fill="#1F1F1F"/>
							</svg>
							Номера телефона (основные)
						</p>
						<div class="contacts__phones">
							<p v-for="item in phones" :key="item.id">
								<a :href="item.link">{{ item.value }}</a>
								<span v-if="item.description"> - {{ item.description }}</span>
							</p>
						</div>
					</div>
					<div class="contacts__cell">
						<p class="contacts__label">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M1.66797 4.9987C1.66797 4.07822 2.4152 3.33203 3.33695 3.33203H16.6888C17.6105 3.33203 18.3578 4.07822 18.3578 4.9987V14.9987C18.3578 15.9192 17.6105 16.6654 16.6888 16.6654H3.33695C2.4152 16.6654 1.66797 15.9192 1.66797 14.9987V4.9987ZM4.6042 4.9987L10.0129 9.72472L15.4215 4.9987H4.6042ZM16.6888 6.106L10.5624 11.4592C10.2478 11.7341 9.77797 11.7341 9.46335 11.4592L3.33695 6.106V14.9987H16.6888V6.106Z" fill="#1F1F1F"/>
							</svg>

							Электронная почта
						</p>
						<a v-for="item in emails" :key="item.id" :href="item.link">{{ item.value }}</a>
					</div>
					<div class="contacts__cell">
						<p class="contacts__label">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M10.0119 1.66797C6.3401 1.66797 3.33594 4.66797 3.33594 8.33464C3.33594 12.8346 9.17736 17.918 9.42771 18.168C9.59461 18.2513 9.84495 18.3346 10.0119 18.3346C10.1787 18.3346 10.4291 18.2513 10.596 18.168C10.8463 17.918 16.6878 12.8346 16.6878 8.33464C16.6878 4.66797 13.6836 1.66797 10.0119 1.66797ZM10.0119 16.418C8.25942 14.7513 5.00492 11.168 5.00492 8.33464C5.00492 5.58464 7.25804 3.33464 10.0119 3.33464C12.7657 3.33464 15.0188 5.58464 15.0188 8.33464C15.0188 11.0846 11.7643 14.7513 10.0119 16.418ZM10.0119 5.0013C8.17597 5.0013 6.67389 6.5013 6.67389 8.33464C6.67389 10.168 8.17597 11.668 10.0119 11.668C11.8477 11.668 13.3498 10.168 13.3498 8.33464C13.3498 6.5013 11.8477 5.0013 10.0119 5.0013ZM10.0119 10.0013C9.09391 10.0013 8.34287 9.2513 8.34287 8.33464C8.34287 7.41797 9.09391 6.66797 10.0119 6.66797C10.9298 6.66797 11.6808 7.41797 11.6808 8.33464C11.6808 9.2513 10.9298 10.0013 10.0119 10.0013Z" fill="#1F1F1F"/>
							</svg>

							Адрес
						</p>
						<p>{{ list.address }}</p>
					</div>
					<div class="contacts__cell">
						<p class="contacts__label">
							<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M10.0129 3.33464C6.32586 3.33464 3.33695 6.3194 3.33695 10.0013C3.33695 13.6832 6.32586 16.668 10.0129 16.668C13.6999 16.668 16.6888 13.6832 16.6888 10.0013C16.6888 6.3194 13.6999 3.33464 10.0129 3.33464ZM1.66797 10.0013C1.66797 5.39893 5.4041 1.66797 10.0129 1.66797C14.6216 1.66797 18.3578 5.39893 18.3578 10.0013C18.3578 14.6037 14.6216 18.3346 10.0129 18.3346C5.4041 18.3346 1.66797 14.6037 1.66797 10.0013ZM10.0129 5.0013C10.4737 5.0013 10.8473 5.3744 10.8473 5.83464V9.65612L13.1064 11.912C13.4323 12.2375 13.4323 12.7651 13.1064 13.0906C12.7805 13.416 12.2521 13.416 11.9263 13.0906L9.42279 10.5906C9.26629 10.4343 9.17837 10.2223 9.17837 10.0013V5.83464C9.17837 5.3744 9.55198 5.0013 10.0129 5.0013Z" fill="#1F1F1F"/>
							</svg>

							Время работы
						</p>
						<p>
							<template v-for="(item, index) in timeWork" :key="item.id">
								<br v-if="index">{{ item.name }} - <b>{{ item.value }}</b>
							</template>
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>


<script setup>
import contactsImage from '~/assets/images/contacts-sec-image.jpg'

const modal = useModalStore()
const config = useRuntimeConfig()
const strapiUrl = String(config.public.strapiUrl || '').replace(/\/$/, '')

const { data: contactsData } = await useFetch('/api/contacts-sec-component', {
	baseURL: strapiUrl,
	key: 'contacts-sec-component',
	query: {
		'populate[image]': true,
		'populate[consacts_list][populate]': '*',
	},
})

const section = computed(() => contactsData.value?.data || null)
const list = computed(() => section.value?.consacts_list || {})
const phones = computed(() => list.value.phones || [])
const emails = computed(() => list.value.emails || [])
const timeWork = computed(() => list.value.time_work || [])

const photoSrc = computed(() => {
	const url = section.value?.image?.url
	if (!url) return contactsImage
	if (/^https?:\/\//i.test(url)) return url
	return `${strapiUrl}${url}`
})
</script>
