<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		title: string;
		subTitle: string;
		description?: string;
		children?: Snippet;
	}

	let { title, subTitle, description, children, class: className }: Props = $props();
</script>

<header class="flex flex-col gap-3">
	<div>
		<h1 class="text-lg font-semibold tracking-tight text-neutral-900 {className ?? ''}">
			{title}
		</h1>
		<p class="text-sm text-neutral-500">{subTitle}</p>
		<!-- Add custom elements -->
		{@render children?.()}
	</div>

	<p class="max-w-prose text-sm leading-relaxed text-neutral-600">
		{description}
	</p>
</header>
