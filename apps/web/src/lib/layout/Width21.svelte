<script lang="ts">
	import Footer from '$lib/components/generics/Footer.svelte';
	import '$lib/styles/global.css';

	let { children, sidebar } = $props();
</script>

<div class="flex h-[calc(100dvh-60px)] w-full flex-col items-start gap-4 p-4 md:flex-row md:p-8">
	<section class="flex w-full scrollbar-none flex-col md:h-full md:max-w-2/3 md:overflow-y-auto">
		{@render children()}
	</section>
	<section class="flex w-full flex-col justify-between md:h-full md:max-w-1/3">
		<div>
			{@render sidebar()}
		</div>
		<Footer />
	</section>
</div>
