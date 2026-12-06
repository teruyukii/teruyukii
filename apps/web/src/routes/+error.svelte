<script lang="ts">
	import { page } from '$app/state';
	import CircleMark from '$lib/assets/icons/CircleMark.svelte';
	import GenericButton from '$lib/components/generics/GenericButton.svelte';
</script>

<main class="flex flex-1 flex-col items-center justify-center">
	<div class="mb-2">
		<CircleMark color="#FFB420" size="32" />
	</div>
	<h1 class="font-semibold">Oh, Something's wrong here</h1>
	<p class="text-sm">{page.error?.message ?? 'Something went wrong'} with status {page.status}</p>
	<GenericButton href="/" class="mt-2 text-sm">Go back</GenericButton>
</main>
