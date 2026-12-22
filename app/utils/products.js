import { newsImage } from './news'

// В текстовых полях Strapi разрешаем только разметку, которую использует страница.
function inlineHtml(text) {
	return (text || '').replace(/<(?!\/?(?:b|small|span)>|br\s*\/?>|span class="product-hero__accent">)/g, '&lt;')
}

export function mapProductHero(section, strapiUrl, middleTab) {
	if (!section) return null

	const tabs = section.nav_tabs
	const imageAlt = section.slider_title?.replace(/<[^>]*>/g, '')
	return {
		title: inlineHtml(section.title),
		text: section.text,
		sliderTitle: inlineHtml(section.slider_title),
		actions: {
			request: section.btn_text_1,
			download: section.btn_text_2,
			href: newsImage(strapiUrl, section.btn_2_file),
			filename: section.btn_2_file?.name,
		},
		slides: (section.slider_image?.images || []).filter(image => image.url).map(image => ({
			src: newsImage(strapiUrl, image),
			alt: image.alternativeText || imageAlt,
		})),
		tabs: ['specs', middleTab, 'types'].map((tone, index) => ({
			tone,
			num: `0${index + 1}`,
			label: tabs?.[`tab_${index + 1}_title`],
			href: tabs?.[`tab_${index + 1}_link`],
		})).filter(tab => tab.label && tab.href),
	}
}

export function mapProductTrust(section) {
	if (!section) return null

	return {
		title: section.title,
		text: section.text,
		cards: [
			{ value: section.box_1_title, note: section.box_1_text },
			{ value: section.box_2_title, note: section.box_2_text },
		],
	}
}

export function mapProductSpecs(section, strapiUrl) {
	if (!section) return null

	return {
		title: inlineHtml(section.title),
		metrics: [section.prod_spec_box_1, section.prod_spec_box_2]
			.filter(Boolean)
			.map(box => ({ value: box.value, label: box.text })),
		points: (section.prod_spec_list || []).map(item => item.text).filter(Boolean),
		priceHtml: inlineHtml(section.price_list_text),
		more: { label: 'Подробнее о конструктиве' },
		image: newsImage(strapiUrl, section.image),
		imageAlt: section.image?.alternativeText || section.title?.replace(/<[^>]*>/g, ''),
	}
}

export function mapProductTypes(section, strapiUrl) {
	if (!section) return null

	return {
		title: section.title_sec,
		text: inlineHtml(section.text),
		items: (section.prod_types_slider || []).map((item, index) => ({
			num: String(index + 1).padStart(3, '0'),
			title: item.title,
			alt: item.image?.alternativeText || item.title,
			meta: item.values?.replace(/\\n/g, '\n'),
			image: newsImage(strapiUrl, item.image),
		})),
	}
}
