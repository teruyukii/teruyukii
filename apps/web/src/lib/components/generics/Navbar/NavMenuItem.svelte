<script lang="ts">
	import CircleMark from '$lib/assets/icons/CircleMark.svelte';
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		children: Snippet;
	}

	let { href, children, class: className, ...rest }: Props = $props();
</script>

<a class="nav-menu-items {className ?? ''}" {href} {...rest}> {@render children()}</a>
