import post1 from '~/assets/images/news/post-1.jpg'
import post2 from '~/assets/images/news/post-2.jpg'
import post3 from '~/assets/images/news/post-3.jpg'
import heroImg from '~/assets/images/bg-image/home-hero-img.jpg'

export const newsCategories = [
	{ slug: 'meropriyatiya', label: 'Мероприятия' },
	{ slug: 'vystavki', label: 'Выставки' },
	{ slug: 'postavka', label: 'Поставка' },
	{ slug: 'novoe-oborudyvanie', label: 'Новое оборудывание' },
]

const excerpt = 'Размышляя над проблемой, автор приводит слова старого мастера о том, что истинное ремесло требует терпения.'
const cardTitle = 'Когда требуется обучение по международным перевозкам и СПК'

export const newsPosts = [
	{
		slug: 'novostrojki-moskvy',
		title: 'Новостройки Москвы — как купить квартиру в новостройке Москвы?',
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'meropriyatiya',
		date: 'Опублковано 12 мая 2024',
		image: post1,
		cover: heroImg,
		lead: 'В данной статье мы расскажем Вам, про самые выдающие новостройки Москвы. Рассмотрим отзывы покупателей, ценовую политику, расположение, благоустройство, инфраструктуру и планировки квартир в самых новых ЖК Москвы.',
		tags: ['Мероприятия', 'Новое оборудывание'],
	},
	{
		slug: 'obuchenie-spk-2',
		title: cardTitle,
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'vystavki',
		date: 'Опублковано 12 мая 2024',
		image: post2,
		cover: post2,
		lead: excerpt,
		tags: ['Выставки'],
	},
	{
		slug: 'obuchenie-spk-3',
		title: cardTitle,
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'postavka',
		date: 'Опублковано 12 мая 2024',
		image: post3,
		cover: post3,
		lead: excerpt,
		tags: ['Поставка'],
	},
	{
		slug: 'obuchenie-spk-4',
		title: cardTitle,
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'novoe-oborudyvanie',
		date: 'Опублковано 12 мая 2024',
		image: post1,
		cover: post1,
		lead: excerpt,
		tags: ['Новое оборудывание'],
	},
	{
		slug: 'obuchenie-spk-5',
		title: cardTitle,
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'meropriyatiya',
		date: 'Опублковано 12 мая 2024',
		image: post2,
		cover: post2,
		lead: excerpt,
		tags: ['Мероприятия'],
	},
	{
		slug: 'obuchenie-spk-6',
		title: cardTitle,
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'vystavki',
		date: 'Опублковано 12 мая 2024',
		image: post3,
		cover: post3,
		lead: excerpt,
		tags: ['Выставки'],
	},
	{
		slug: 'obuchenie-spk-7',
		title: cardTitle,
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'postavka',
		date: 'Опублковано 12 мая 2024',
		image: post1,
		cover: post1,
		lead: excerpt,
		tags: ['Поставка'],
	},
	{
		slug: 'obuchenie-spk-8',
		title: cardTitle,
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'novoe-oborudyvanie',
		date: 'Опублковано 12 мая 2024',
		image: post2,
		cover: post2,
		lead: excerpt,
		tags: ['Новое оборудывание'],
	},
	{
		slug: 'obuchenie-spk-9',
		title: cardTitle,
		cardTitle,
		excerpt,
		tag: 'СРО',
		category: 'meropriyatiya',
		date: 'Опублковано 12 мая 2024',
		image: post3,
		cover: post3,
		lead: excerpt,
		tags: ['Мероприятия'],
	},
]

export function getCategoryBySlug(slug: string) {
	return newsCategories.find(item => item.slug === slug)
}

export function getPostBySlug(slug: string) {
	return newsPosts.find(item => item.slug === slug)
}

export function getPostsByCategory(slug?: string) {
	if (!slug) return newsPosts
	return newsPosts.filter(item => item.category === slug)
}

export function getRelatedPosts(slug: string, limit = 3) {
	return newsPosts.filter(item => item.slug !== slug).slice(0, limit)
}
