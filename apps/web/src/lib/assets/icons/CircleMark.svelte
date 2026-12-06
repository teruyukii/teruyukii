<script>
	let { size, color = 'current color' } = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 18 18" fill="none">
	<circle cx="9" cy="9" r="9" fill={color} />
</svg>
