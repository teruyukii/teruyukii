<script lang="ts">
	import '$lib/styles/global.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navbar from '$lib/components/generics/Navbar.svelte';
	let { children } = $props();
	import { env } from '$env/dynamic/public';
</script>

<svelte:head
	><link href={favicon} rel="icon" />
	<title>Teruyuki Saito – Personal Blog</title>
	<meta content="Hello, it's Teru (Teruyuki Saito)" name="description" />
</svelte:head>
{#if env.PUBLIC_MAINTENANCE_PAGE === 'true'}
	<div class="flex min-h-dvh flex-col font-sans">
		<main class="grid flex-1 place-items-center p-6">
			<div class="flex flex-col items-center">
				<img src={favicon} alt="Witthayu Logo" class="mb-2 h-8 w-auto" />
				<h2 class="font-semibold">Teruyuki Saito</h2>
				<p class="text-sm">Software Developer</p>
			</div>
		</main>

		<footer class="flex flex-col items-center justify-center gap-1 p-4 text-sm sm:flex-row">
			<div class="flex gap-1">
				<p>Mail:</p>
				<a href="mailto:contact@teruyuki.co" class="underline">contact@teruyuki.co</a>
			</div>
			<div class="flex gap-1">
				<p>Github:</p>
				<a href="https://github.com/teruyukii" class="underline">@teruyukii</a>
			</div>
		</footer>
	</div>
{:else}
	<Navbar />
	{@render children()}
{/if}
