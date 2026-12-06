<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		children: Snippet;
	}

	let { href, children, class: className, ...rest }: Props = $props();
</script>

<a class="generics-button-main {className ?? ''}" {href} {...rest}> {@render children()}</a>
