<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import GithubMark from '$lib/assets/icons/GithubMark.svelte';
</script>

<div class="flex min-h-dvh flex-col font-sans">
	<main class="grid flex-1 place-items-center p-6">
		<div class="flex flex-col items-center">
			<img src={favicon} alt="Witthayu Logo" class="mb-2 h-8 w-auto" />
			<h2 class="font-semibold">Teruyuki Saito</h2>
			<p class="text-sm">Software Developer</p>
			<p class="text-sm">@Bangkok, Thailand</p>
		</div>
	</main>

	<footer class="flex flex-col items-center justify-center gap-1 p-4 text-sm sm:flex-row">
		<div class="flex gap-1">
			<a href="mailto:contact@teruyuki.co">contact@teruyuki.co</a>
		</div>
		<p class="hidden sm:block">|</p>
		<div class="flex items-center gap-1">
			<GithubMark size="16" />
			<a href="https://github.com/teruyukii">@teruyukii</a>
		</div>
	</footer>
</div>
