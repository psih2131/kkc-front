<template>
	<section class="roller-compare" id="compare">
		<div class="roller-compare__rail" aria-hidden="true"></div>
		<div class="container roller-compare__grid">
			<h2>{{ data.title }}</h2>
			<div class="roller-compare__wrapper">
				<div v-if="data.ours" class="roller-compare__col">
					<article class="roller-compare__card roller-compare__card--ours">
						<header>
							<h3>{{ data.ours.title }}</h3>
							<span>001</span>
						</header>
						<img v-if="data.ours.image" :src="data.ours.image" :alt="data.ours.alt">
					</article>
					<ul ref="oursList" class="roller-compare__list roller-compare__list--ours">
						<li v-for="item in data.ours.points" :key="item.id">
							<i>
								<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M10.9993 3.66699C11.5056 3.66699 11.916 4.0774 11.916 4.58366V10.0837H17.416C17.9223 10.0837 18.3327 10.4941 18.3327 11.0003C18.3327 11.5066 17.9223 11.917 17.416 11.917H11.916V17.417C11.916 17.9233 11.5056 18.3337 10.9993 18.3337C10.4931 18.3337 10.0827 17.9233 10.0827 17.417V11.917H4.58268C4.07642 11.917 3.66602 11.5066 3.66602 11.0003C3.66602 10.4941 4.07642 10.0837 4.58268 10.0837H10.0827V4.58366C10.0827 4.0774 10.4931 3.66699 10.9993 3.66699Z" fill="white"/>
								</svg>
							</i>
							<span>{{ item.text }}</span>
						</li>
					</ul>
				</div>

				<div v-if="data.theirs" class="roller-compare__col">
					<article class="roller-compare__card">
						<header>
							<h3>{{ data.theirs.title }}</h3>
							<span>002</span>
						</header>
						<img v-if="data.theirs.image" :src="data.theirs.image" :alt="data.theirs.alt">
					</article>
					<ul ref="theirsList" class="roller-compare__list roller-compare__list-grey">
						<li v-for="item in data.theirs.points" :key="item.id">
							<i>
								<svg width="15" height="2" viewBox="0 0 15 2" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
									<rect width="15" height="2" rx="1" fill="#E73D3D"/>
								</svg>
							</i>
							<span>{{ item.text }}</span>
						</li>
					</ul>
				</div>
			</div>
			
		</div>
	</section>
</template>

<script setup>
defineProps({
	data: { type: Object, required: true },
})

const oursList = ref(null)
const theirsList = ref(null)

function syncListHeight() {
	const lists = [oursList.value, theirsList.value].filter(Boolean)
	if (!lists.length) return

	if (window.matchMedia('(max-width: 750px)').matches) {
		lists.forEach((el) => {
			el.style.height = ''
		})
		return
	}

	lists.forEach((el) => {
		el.style.height = 'auto'
	})

	const max = Math.max(...lists.map((el) => el.offsetHeight))

	lists.forEach((el) => {
		el.style.height = `${max}px`
	})
}

onMounted(async () => {
	await nextTick()
	syncListHeight()
	window.addEventListener('resize', syncListHeight)
})

onBeforeUnmount(() => {
	window.removeEventListener('resize', syncListHeight)
})
</script>
