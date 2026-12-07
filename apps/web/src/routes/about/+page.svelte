<script lang="ts">
	import GithubMark from '$lib/assets/icons/GithubMark.svelte';
	import ExperienceList from '$lib/components/generics/ExperienceList.svelte';
	import GenericHeader from '$lib/components/generics/GenericHeader.svelte';
	import experience from '$lib/data/experiences.json';
</script>

<div class="flex flex-1 flex-col gap-8">
	<GenericHeader
		title="Teruyuki Saito"
		subTitle="Software Developer · Bangkok, TH"
		description="I’m a recent Chulalongkorn University graduate currently open to software development roles.
			Lately, I’ve been diving deep into Kubernetes."
	>
		<div class="mt-1 flex items-center gap-1 text-sm text-neutral-600">
			<GithubMark size="16" />
			<a href="https://github.com/teruyukii">@teruyukii</a>
		</div>
	</GenericHeader>

	<ExperienceList items={experience} />
</div>
