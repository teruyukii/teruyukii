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
	<Navbar />
	{@render children()}
{/if}
