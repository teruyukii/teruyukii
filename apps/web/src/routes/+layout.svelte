<script lang="ts">
	import '$lib/styles/global.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navbar from '$lib/components/generics/Navbar.svelte';
	let { children } = $props();
	import { env } from '$env/dynamic/public';
	import MaintenancePage from '$lib/layout/MaintenancePage.svelte';
</script>

<svelte:head
	><link href={favicon} rel="icon" />
	<title>Teruyuki Saito – Personal Blog</title>
	<meta content="Hello, it's Teru (Teruyuki Saito)" name="description" />
</svelte:head>
{#if env.PUBLIC_MAINTENANCE_PAGE === 'true'}
	<MaintenancePage />
{:else}
	<div class="flex min-h-dvh flex-col">
		<Navbar />
		<main class="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-4 font-sans sm:px-8 sm:py-8">
			{@render children()}
		</main>
	</div>
{/if}
