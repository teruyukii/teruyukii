<script lang="ts">
	import '$lib/styles/global.css';
	import favicon from '$lib/assets/favicon.svg';
	import NavbarMenuItem from './NavbarMenuItem.svelte';
</script>

<nav class="sticky top-0 z-50 flex flex-col items-center justify-center bg-white font-sans">
	<div class="flex w-full max-w-md items-center justify-between gap-12 px-4 pt-4 pb-3 sm:px-8">
		<a class="flex items-center gap-2 font-medium" href="/"
			><img alt="My App Logo" class="logo h-4 w-4" src={favicon} />teruyuki</a
		>
	</div>
	<div class="relative w-full max-w-md overflow-hidden pb-2 pl-2 text-sm sm:pr-8 sm:pb-2 sm:pl-6">
		<div class="flex w-full max-w-md scrollbar-none items-center justify-start overflow-x-auto">
			<NavbarMenuItem href="/hello">New year</NavbarMenuItem>
			<NavbarMenuItem href="/journals">journals</NavbarMenuItem>
			<NavbarMenuItem href="/notes">notes</NavbarMenuItem>
			<NavbarMenuItem href="/photos">photos</NavbarMenuItem>
			<NavbarMenuItem href="/about">about me</NavbarMenuItem>
		</div>
		<div
			class="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-white to-transparent"
		></div>
	</div>
</nav>
