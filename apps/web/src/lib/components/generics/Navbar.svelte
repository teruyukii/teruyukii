<script lang="ts">
	import '$lib/styles/global.css';
	import favicon from '$lib/assets/favicon.svg';
	import NavMenuItem from './Navbar/NavMenuItem.svelte';
</script>

<nav class="sticky top-0 z-50 flex flex-col items-center justify-center bg-white font-sans">
	<div class="flex w-full max-w-md items-center justify-between gap-12 px-4 pt-4 pb-3 sm:px-8">
		<a class="flex items-center gap-2 font-medium" href="/"
			><img alt="My App Logo" class="logo h-4 w-4" src={favicon} />teruyuki</a
		>

		<!-- <div class="hidden items-center gap-4 text-sm sm:flex">
			<a class="flex" href="/">stories</a>
			<a class="nav-link" href="/about">works</a>
			<a class="nav-link" href="/about">journals</a>
			<a class="nav-link" href="/contact">contact</a>
		</div> -->
	</div>
	<div class="relative w-full max-w-md overflow-hidden pb-2 pl-2 text-sm sm:pr-8 sm:pb-2 sm:pl-6">
		<div class="flex w-full max-w-md scrollbar-none items-center justify-start overflow-x-auto">
			<a class="nav-menu-items" href="/">🪷 newyear</a>
			<NavMenuItem href="/hello">helloooo</NavMenuItem>
			<a class="nav-menu-items" href="/">blogs</a>
			<a class="nav-menu-items" href="/">newyear</a>
			<a class="nav-menu-items" href="/">newyear</a>
			<a class="nav-menu-items" href="/">newyear</a>
			<a class="nav-menu-items" href="/">newyear</a>
			<a class="nav-menu-items" href="/">newyear</a>
			<a class="nav-menu-items" href="/">newyear</a>
			<a class="nav-menu-items" href="/">newyear</a>
		</div>
		<div
			class="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-white to-transparent"
		></div>
	</div>
</nav>
