<template>
	<main class="news-page">
		<article class="news-post">
			<div class="news-post__line" aria-hidden="true"></div>
			<div class="container">
				<p class="news-post__crumb">
					<NuxtLink to="/">Главная</NuxtLink> -
					<NuxtLink to="/news">Новости</NuxtLink>
				</p>

				<p class="news-post__date">{{ post.date }}</p>
				<h1>{{ post.title }}</h1>
				<p class="news-post__lead">{{ post.lead }}</p>

				<figure class="news-post__cover">
					<img :src="post.cover" :alt="post.title">
				</figure>

				<div class="news-post__content">
					<h2>Как правильно выбрать новостройку: советы для будущих владельцев</h2>
					<p>
						Самым верным решение при выборе новостройки является обращение к брокеру по недвижимости. При работе с профессионалам, Ваш выбор квартиры в новостройке окажется приятным занятием и вы сможете подобрать лучший вариант как для жизни, так и для инвестирования.
					</p>

					<h3>Преимущества работы с брокером:</h3>
					<ul>
						<li>Вам не нужно самостоятельно искать что-то подходящее среди сотен новостроек страны, брокер сам пришлет вам наилучшие варианты под ваш запрос</li>
						<li>Брокер может договориться о получении скидок от застройщика.</li>
						<li>Вы не работаете с перекупами, брокер помогает подобрать квартиру, но сделка происходит между покупателем и застройщиком.</li>
						<li>
							Самое главное.
							<b>Брокер</b> не берет с покупателя <b>НИКАКИХ</b> денег. За работу брокеру оплачивает застройщик, но никак не покупатель.
						</li>
						<li>С брокером недвижимости квартиры дешевле, тк брокерам доступны спец предложения на покупку квартир</li>
					</ul>

					<p>
						Выбор новостройки — важный и ответственный шаг. От того, насколько правильно вы сделаете свой выбор, зависит ваше будущее комфортное проживание. Чтобы не ошибиться и сделать правильный выбор, следует учесть множество важных аспектов.
					</p>

					<h2>Топ 5 Новостроек Москвы на 2023 год</h2>
					<p>
						Описание: Жилой комплекс «Бадаевский» на Кутузовском проспекте представляет собой уникальное место для жизни, которое получило широкое признание как на местном, так и на международном уровне. Этот проект, разработанный швейцарским архитектурным бюро Herzog &amp; de Meuron, стал первым московским проектом в категории «Жилищное строительство», победившим на World Architecture Festival. Ответственный за разработку проекта — девелопер Capital Group.
					</p>

					<h3>Преимущества работы с брокером:</h3>
					<ul>
						<li>Вам не нужно самостоятельно искать что-то подходящее среди сотен новостроек страны, брокер сам пришлет вам наилучшие варианты под ваш запрос</li>
						<li>Брокер может договориться о получении скидок от застройщика.</li>
						<li>Вы не работаете с перекупами, брокер помогает подобрать квартиру, но сделка происходит между покупателем и застройщиком.</li>
						<li>
							Самое главное.
							<b>Брокер</b> не берет с покупателя <b>НИКАКИХ</b> денег. За работу брокеру оплачивает застройщик, но никак не покупатель.
						</li>
						<li>С брокером недвижимости квартиры дешевле, тк брокерам доступны спец предложения на покупку квартир</li>
					</ul>

					<p>
						Выбор новостройки — важный и ответственный шаг. От того, насколько правильно вы сделаете свой выбор, зависит ваше будущее комфортное проживание. Чтобы не ошибиться и сделать правильный выбор, следует учесть множество важных аспектов.
					</p>
				</div>

				<div class="news-post__tags">
					<NuxtLink
						v-for="tag in post.tags"
						:key="tag"
						class="news-post__tag"
						:to="tagLink(tag)"
					>
						{{ tag }}
					</NuxtLink>
				</div>

				<NuxtLink class="product-btn news-post__back" to="/news">
					Вернутся ко всем постам
					<UiIcon name="enter" :size="24" />
				</NuxtLink>
			</div>
		</article>

		<section class="news-related">
			<div class="container">
				<h2>Похожие новости</h2>
				<div class="news-related__grid">
					<HomeNewsCard
						v-for="item in related"
						:key="item.slug"
						:title="item.cardTitle"
						:text="item.excerpt"
						:image="item.image"
						:tag="item.tag"
						:to="`/news/${item.slug}`"
					/>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup>
import { getPostBySlug, getRelatedPosts, newsCategories } from '~/data/news'

const route = useRoute()
const post = getPostBySlug(String(route.params.slug))

if (!post) {
	throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

const related = getRelatedPosts(post.slug)

function tagLink(label) {
	const found = newsCategories.find(item => item.label === label)
	return found ? `/news/category/${found.slug}` : '/news'
}

useSeoMeta({
	title: `${post.title} — Новости ККС`,
	description: post.lead,
})
</script>
