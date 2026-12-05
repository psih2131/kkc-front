<template>
	<div v-if="html" class="markdown-text" v-html="html" />
</template>

<script setup>
import { marked } from 'marked'

const props = defineProps({
	text: {
		type: String,
		default: '',
	},
})

const html = computed(() => marked.parse(props.text || '', {
	async: false,
	gfm: true,
}))
</script>
