<template>
	<section class="idler-kinds" id="kinds">
		<div class="idler-kinds__line idler-kinds__line--top" aria-hidden="true"></div>
		<div class="idler-kinds__rail" aria-hidden="true"></div>
		<i class="idler-kinds__dot" aria-hidden="true"></i>
		<i class="idler-kinds__dot idler-kinds__dot--bottom" aria-hidden="true"></i>
		<div class="container">
			<div class="idler-kinds__layout">
				<div class="idler-kinds__intro">
					<div class="idler-kinds__wrapper">
						<h2>Виды изготавливаемых роликоопор</h2>
					    <p>Роликоопоры являются важными элементами ленточного конвейера, обеспечивающими поддержку и правильное положение конвейерной ленты. В зависимости от конструкции оборудования и условий эксплуатации применяются различные виды роликоопор: желобчатые, плоские, центрирующие, подвесные, усиленные и другие. Изготавливаем как стандартные исполнения, так и нестандартные конструкции по чертежам заказчика.</p>

					</div>
					
					<div class="idler-kinds__intro-btn-wrapper">
						<ProductBtn text="Получить консультацию" icon="arrow-up" @click="modal.openModal('consultation')" />
					</div>
					
				</div>
				<div class="idler-kinds__slider">
					<ClientOnly>
						<swiper-container ref="kindSwiper" class="idler-kinds__swiper" :init="false">
							<swiper-slide v-for="item in kinds" :key="item.num">
								<div class="idler-kinds__board">
									<article class="idler-kinds__shot">
										<h3>{{ item.title }}</h3>
										<span>{{ item.num }}</span>
										<img :src="typeImg" :alt="item.title">
									</article>
									<article class="idler-kinds__about">
										<h3>Про роликоопору</h3>
										<UiIcon name="plus" :size="24" />
										<p>{{ item.text }}</p>
										<div class="idler-kinds__meta">
											<p><span>Диаметр барабана:</span> <b>194-1200мм</b></p>
											<p><span>Ширина ленты:</span> <b>500-1400мм</b></p>
										</div>
									</article>
								</div>
							</swiper-slide>
						</swiper-container>
					</ClientOnly>
					<div class="idler-kinds__nav">
						<button type="button" class="idler-kinds__nav-btn idler-kinds__nav-btn--prev" aria-label="Предыдущий вид" @click="prev">
							<UiIcon name="arrow-left" :size="20" />
						</button>
						<div class="idler-kinds__segments" aria-hidden="true">
							<i
								v-for="(item, index) in kinds"
								:key="item.num"
								:class="{ 'is-active': activeIndex === index }"
							/>
						</div>
						<button type="button" class="idler-kinds__nav-btn idler-kinds__nav-btn--next" aria-label="Следующий вид" @click="next">
							<UiIcon name="arrow-right" :size="20" />
						</button>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import typeImg from '~/assets/images/products/opory/types-img-1.png'

const kinds = [
	{
		num: '001',
		title: 'Желобчатая роликоопора',
		text: 'Желобчатые роликоопоры предназначены для поддержки верхней рабочей ветви конвейерной ленты и придания ей необходимой желобчатой формы. Такая конструкция обеспечивает устойчивое положение транспортируемого материала, снижает риск его просыпания и способствует равномерному распределению нагрузки по ширине ленты.',
	},
	{
		num: '002',
		title: 'Плоские',
		text: 'Плоские роликоопоры предназначены для поддержки холостой ветви конвейерной ленты при её обратном движении. Конструкция обеспечивает равномерную опору ленты, предотвращает её чрезмерное натяжение и снижает трение, обеспечивая надёжную работу конвейерной системы.',
	},
	{
		num: '003',
		title: 'Стойка дефлектора',
		text: 'Дефлекторные стойки предназначены для предотвращения бокового смещения конвейерной ленты и поддержания её правильного положения на конвейере. Устанавливаемые на них дефлекторные ролики обеспечивают центрирующее воздействие на края ленты, снижая риск её схода и повреждения при эксплуатации.',
	},
	{
		num: '004',
		title: 'Центрирующие',
		text: 'Центрирующие роликоопоры предназначены для автоматического корректирования положения конвейерной ленты и предотвращения её бокового смещения. Благодаря подвижной конструкции роликоопора реагирует на смещение ленты и способствует её возвращению в рабочее положение, снижая риск схода и повреждения ленты.',
	},
	{
		num: '005',
		title: 'Подвесные (гирляндные)',
		text: 'Подвесные (гирляндные) роликоопоры предназначены для поддержки конвейерной ленты на конвейерах с подвижной системой крепления роликов. Гибкая конструкция гирлянды позволяет роликам адаптироваться к изменению ленты, обеспечивая её стабильное движение и равномерное распределение нагрузки по ширине конвейера.',
	},
	{
		num: '006',
		title: 'Усиленные',
		text: 'Усиленные роликоопоры предназначены для эксплуатации на конвейерах с повышенными нагрузками. Усиленная конструкция обеспечивает дополнительную жёсткость и прочность узла, повышает его устойчивость к механическим воздействиям и способствует надёжной работе конвейера в тяжёлых условиях эксплуатации.',
	},
	{
		num: '007',
		title: 'Нестандартные',
		text: 'Изготавливаем роликоопоры по индивидуальным чертежам и техническим требованиям заказчика.',
	},
]

const modal = useModalStore()
const kindSwiper = ref(null)
const activeIndex = ref(0)

function prev() {
	kindSwiper.value?.swiper?.slidePrev()
}

function next() {
	kindSwiper.value?.swiper?.slideNext()
}

onMounted(async () => {
	await nextTick()
	const el = kindSwiper.value
	if (!el) return
	Object.assign(el, {
		slidesPerView: 1,
		speed: 600,
		loop: true,
	})
	el.initialize()

	const swiper = el.swiper
	if (!swiper) return
	const count = kinds.length || 1
	activeIndex.value = swiper.realIndex % count
	swiper.on('slideChange', () => {
		activeIndex.value = swiper.realIndex % count
	})
})
</script>
