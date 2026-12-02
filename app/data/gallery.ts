import ceh1 from '~/assets/images/gallery/ceh-1.jpg'
import ceh2 from '~/assets/images/gallery/ceh-2.jpg'
import ceh3 from '~/assets/images/gallery/ceh-3.jpg'
import factory1 from '~/assets/images/factory-page/x1.jpg'
import factory2 from '~/assets/images/factory-page/x2.jpg'
import factory3 from '~/assets/images/factory-page/x3.jpg'
import factory4 from '~/assets/images/factory-page/x4.jpg'
import factory5 from '~/assets/images/factory-page/x5.jpg'
import factory6 from '~/assets/images/factory-page/x6.jpg'
import about1 from '~/assets/images/about-page/st1.jpg'
import about2 from '~/assets/images/about-page/st2.jpg'
import about3 from '~/assets/images/about-page/st3.jpg'
import aboutHero from '~/assets/images/about-page/hero.jpg'
import factoryHero from '~/assets/images/factory-page/hero.jpg'
import depart from '~/assets/images/depart-img-1.jpg'

export const gallerySlides = [
	{ title: 'Производственный цех', image: ceh1 },
	{ title: 'Лазер нарезки деталей', image: ceh2 },
	{ title: 'Производственный цех', image: ceh3 },
	{ title: 'Цех заготовки', image: factory1 },
	{ title: 'Токарный участок', image: factory2 },
	{ title: 'Сборка узлов', image: factory3 },
]

export const galleryCategories = [
	{
		slug: 'lentochnye-konveery',
		title: 'Ленточные конвееры',
		image: factory4,
		photos: [factory4, ceh1, factoryHero, factory1, about1, factory5, ceh2, factory2, about2, factory3, about3, depart],
	},
	{
		slug: 'kovshovye-konveery',
		title: 'Ковшовые конвееры',
		image: factory5,
		photos: [factory5, ceh2, aboutHero, factory3, about2, factory6, ceh3, factory1, about3, factory4, depart, factory2],
	},
	{
		slug: 'bunkernye-sistemy',
		title: 'Бункерные системы',
		image: factory6,
		photos: [factory6, ceh3, depart, factory2, about3, factory4, ceh1, factoryHero, about1, factory5, about2, ceh2],
	},
	{
		slug: 'vintovye-konveery',
		title: 'Винтовые конвееры',
		image: about1,
		photos: [about1, factory1, ceh1, about2, factory3, ceh2, about3, factory5, depart, factory6, factoryHero, factory4],
	},
	{
		slug: 'rolikovye-konveery',
		title: 'Роликовые конвееры',
		image: about2,
		photos: [about2, factory2, ceh2, about3, factory4, ceh3, about1, factory6, factoryHero, factory1, depart, factory5],
	},
	{
		slug: 'komplektuyushchie',
		title: 'Комплектующие',
		image: about3,
		photos: [about3, factory3, ceh3, about1, factory5, ceh1, about2, factory1, depart, factory2, factoryHero, factory6],
	},
]

export function getGalleryCategory(slug: string) {
	return galleryCategories.find(item => item.slug === slug)
}
