<script>
	import GenericHeader from '$lib/components/generics/GenericHeader.svelte';
</script>

<GenericHeader title="Photos" subTitle="Good memories/favs will show here!"></GenericHeader>

<div class="grid w-full grid-cols-3 gap-2">
	<div class="group relative aspect-square h-full w-full bg-amber-200">
		<img
			class="absolute inset-0 h-full w-full object-cover"
			alt="Imagesss"
			src="https://static.wixstatic.com/media/2cc94a_07e55de318fe41538e17cb9de596cb45~mv2.jpg/v1/fill/w_2500,h_1406,al_c/2cc94a_07e55de318fe41538e17cb9de596cb45~mv2.jpg"
		/>
		<div
			class="to-transparentp-1 absolute bottom-0 w-full bg-linear-to-t from-black p-1.5 text-xs text-white opacity-0 duration-150 group-hover:opacity-100"
		>
			<p>Bangkok, Thailand</p>
			<div class="flex justify-between">
				<p class="line-clamp-1">
					It is a long established fact that a reader will be distracted by the readable content of
					a page when looking at its layout.
				</p>
				<a class="shrink-0">read more</a>
			</div>
		</div>
	</div>
	<div class="group relative aspect-square h-full w-full bg-amber-200">
		<img
			class="absolute inset-0 h-full w-full object-cover"
			alt="Imagesss"
			src="https://static.wixstatic.com/media/2cc94a_07e55de318fe41538e17cb9de596cb45~mv2.jpg/v1/fill/w_2500,h_1406,al_c/2cc94a_07e55de318fe41538e17cb9de596cb45~mv2.jpg"
		/>
		<div
			class="to-transparentp-1 absolute bottom-0 w-full bg-linear-to-t from-black p-1.5 text-xs text-white opacity-0 duration-150 group-hover:opacity-100"
		>
			<p>Bangkok, Thailand</p>
			<p>Dec 12, 2000</p>
		</div>
	</div>
	<div class="aspect-square h-full w-full bg-amber-200"></div>
	<div class="aspect-square h-full w-full bg-amber-200"></div>
</div>
