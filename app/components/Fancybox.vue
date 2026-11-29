<script>
export default {
	props: {
		fancyboxOptions: {
			type: Object,
			default: () => ({}),
		},
	},
	async mounted() {
		const { Fancybox } = await import('@fancyapps/ui/dist/fancybox/')
		await import('@fancyapps/ui/dist/fancybox/fancybox.css')
		this.fancybox = Fancybox
		this.bind()
	},
	updated() {
		this.bind()
	},
	unmounted() {
		this.fancybox?.unbind(this.$refs.container)
		this.fancybox?.close()
	},
	methods: {
		bind() {
			if (!this.fancybox || !this.$refs.container) return
			this.fancybox.unbind(this.$refs.container)
			this.fancybox.bind(this.$refs.container, '[data-fancybox]', {
				...(this.fancyboxOptions || {}),
			})
		},
	},
}
</script>

<template>
	<div ref="container">
		<slot />
	</div>
</template>
