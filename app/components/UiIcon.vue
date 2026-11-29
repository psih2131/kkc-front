<template>
	<svg
		class="ui-icon"
		:width="size"
		:height="size"
		viewBox="0 0 24 24"
		fill="none"
		aria-hidden="true"
	>
		<g v-if="name === 'call'">
			<path
				d="M8.2 3.5H5.7c-.8 0-1.5.7-1.5 1.5v1.8c0 6.2 5 11.2 11.2 11.2h1.8c.8 0 1.5-.7 1.5-1.5v-2.5l-3.2-1.6-1.5 1.5a9.2 9.2 0 0 1-4.5-4.5l1.5-1.5-1.6-3.2Z"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
		</g>
		<g v-else-if="name === 'email'">
			<path d="M3.5 6.5h17v11h-17v-11Z" stroke="currentColor" stroke-width="1.5" />
			<path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
		</g>
		<g v-else-if="name === 'location'">
			<path
				d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10Z"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
			<circle cx="12" cy="11" r="2" stroke="currentColor" stroke-width="1.5" />
		</g>
		<g v-else-if="name === 'clock'">
			<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5" />
			<path d="M12 8v4.2l2.8 1.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
		</g>
		<path
			v-else-if="name === 'arrow-up'"
			d="M7 17 17 7M9 7h8v8"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="square"
			stroke-linejoin="miter"
		/>
		<path
			v-else-if="name === 'arrow-right'"
			d="M5 12h14M13 6l6 6-6 6"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="square"
			stroke-linejoin="miter"
		/>
		<path
			v-else-if="name === 'arrow-left'"
			d="M19 12H5M11 6 5 12l6 6"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="square"
			stroke-linejoin="miter"
		/>
		<path
			v-else-if="name === 'plus'"
			d="M12 5v14M5 12h14"
			stroke="currentColor"
			stroke-width="1.6"
		/>
		<path
			v-else-if="name === 'download'"
			d="M12 4v10M8 10l4 4 4-4M5 19h14"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="square"
			stroke-linejoin="miter"
		/>
		<path
			v-else-if="name === 'check'"
			d="M5 12.5 9.5 17 19 7"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="square"
			stroke-linejoin="miter"
		/>
		<path
			v-else-if="name === 'cross'"
			d="M7 7l10 10M17 7 7 17"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="square"
		/>
		<path
			v-else-if="name === 'chevron'"
			d="M5.29289 9.29289C5.68342 8.90237 6.31658 8.90237 6.70711 9.29289L12 14.5858L17.2929 9.29289C17.6834 8.90237 18.3166 8.90237 18.7071 9.29289C19.0976 9.68342 19.0976 10.3166 18.7071 10.7071L12.7071 16.7071C12.3166 17.0976 11.6834 17.0976 11.2929 16.7071L5.29289 10.7071C4.90237 10.3166 4.90237 9.68342 5.29289 9.29289Z"
			fill="currentColor"
		/>
		<g v-else-if="name === 'search'">
			<circle cx="11" cy="11" r="6.25" stroke="currentColor" stroke-width="1.6" />
			<path d="m15.8 15.8 3.7 3.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" />
		</g>
		<g v-else-if="name === 'expand'">
			<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter" />
		</g>
		<g v-else-if="name === 'develop'">
			<path d="M3.5 5.5h17v11h-17v-11Z" stroke="currentColor" stroke-width="1.5" />
			<path d="M8 19.5h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
			<path d="m8.5 9.5 2.2 2.2-2.2 2.2M15.5 9.5l-2.2 2.2 2.2 2.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
		</g>
		<g v-else-if="name === 'enter'">
			<path
				d="M3 14c0-.55.45-1 1-1h12a3 3 0 0 0 3-3V6a1 1 0 1 1 2 0v4a5 5 0 0 1-5 5H4a1 1 0 0 1-1-1Z"
				fill="currentColor"
			/>
			<path
				d="M3.29 14.71a1 1 0 0 1 0-1.42l4-4a1 1 0 1 1 1.42 1.42L5.41 14l3.3 3.29a1 1 0 1 1-1.42 1.42l-4-4Z"
				fill="currentColor"
			/>
		</g>
	</svg>
</template>

<script setup>
defineProps({
	name: {
		type: String,
		required: true,
	},
	size: {
		type: [Number, String],
		default: 24,
	},
})
</script>
