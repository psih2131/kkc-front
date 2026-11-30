<template>
	<section class="hero">
		<div class="hero__decor" aria-hidden="true">
			<div class="hero__line hero__line--top"></div>
			<div class="hero__line hero__line--bottom"></div>
			<div class="hero__rail" style="--x: 88px"></div>
			<div class="hero__rail" style="--x: 167px"></div>
			<div class="hero__rail" style="--x: 955px"></div>
			<div class="hero__rail" style="--x: 1178px"></div>
			<div class="hero__rail" style="--x: 1680px"></div>
			<i class="hero__dot" style="--x: 88px; --y: 0"></i>
			<i class="hero__dot" style="--x: 167px; --y: 0"></i>
			<i class="hero__dot" style="--x: 1178px; --y: 0"></i>
			<i class="hero__dot" style="--x: 1678px; --y: 0"></i>
			<i class="hero__dot" style="--x: 88px; --y: 100%"></i>
			<i class="hero__dot" style="--x: 167px; --y: 100%"></i>
			<i class="hero__dot" style="--x: 1178px; --y: 100%"></i>
			<i class="hero__dot" style="--x: 1678px; --y: 100%"></i>
		</div>

		<div class="hero__media">
			<img src="~/assets/images/bg-image/home-hero-img.jpg" alt="Конвейерная линия на промышленной площадке">
		</div>

		<div class="container hero__content">
			<div class="hero__panel">
				<h1>
					<span>Изготавлеваем</span>
					<span class="hero__accent">Комплектующие</span>
					<span>для конвееров</span>
				</h1>
				<p class="hero__lead">Мы проектируем, производим и поставляем конвейерное оборудование для предприятий добывающей, металлургической и перерабатывающей промышленности, обеспечивая высокое качество на каждом этапе производства.</p>
				<a class="cut-btn" href="#contacts">
					Получить консультацию
					<UiIcon name="arrow-up" :size="24" />
				</a>
			</div>
			<div class="hero__stat">
				<p>30 лет</p>
				<span>В конвеерной отрасли</span>
			</div>
		</div>
	</section>
</template>
