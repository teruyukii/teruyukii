<script lang="ts">
	import GithubMark from '$lib/assets/icons/GithubMark.svelte';
</script>

<div class="flex flex-1 flex-col gap-8">
	<header class="flex flex-col gap-3">
		<div>
			<h1 class="text-lg font-semibold tracking-tight text-neutral-900">Teruyuki Saito</h1>
			<p class="text-sm text-neutral-500">Software Developer · Bangkok, TH</p>
			<div class="mt-1 flex items-center gap-1 text-sm text-neutral-600">
				<GithubMark size="16" />
				<a href="https://github.com/teruyukii">@teruyukii</a>
			</div>
		</div>

		<p class="max-w-prose text-sm leading-relaxed text-neutral-600">
			I’m a recent Chulalongkorn University graduate currently open to software development roles.
			Lately, I’ve been diving deep into Kubernetes.
		</p>
	</header>

	<section aria-labelledby="year-2026" class="flex flex-col gap-3">
		<h2 id="year-2026" class="text-xs font-medium text-neutral-400">2026</h2>

		<ul class="flex flex-col gap-4">
			<li class="flex items-baseline justify-between gap-4">
				<div>
					<h3 class="text-sm font-medium text-neutral-900">WISE Mentorship</h3>
					<p class="text-sm text-neutral-500">Software Developer Member</p>
				</div>
				<time class="shrink-0 text-right text-sm text-neutral-500 tabular-nums">
					October – Current
				</time>
			</li>
			<li class="flex items-baseline justify-between gap-4">
				<div>
					<h3 class="text-sm font-medium text-neutral-900">Skooldio Tech</h3>
					<p class="text-sm text-neutral-500">Software Developer Intern</p>
				</div>
				<time class="shrink-0 text-right text-sm text-neutral-500 tabular-nums"> June – July </time>
			</li>
		</ul>

		<h2 id="year-2025" class="text-xs font-medium text-neutral-400">2025</h2>

		<ul class="flex flex-col gap-4">
			<li class="flex items-baseline justify-between gap-4">
				<div>
					<h3 class="text-sm font-medium text-neutral-900">
						Student Government of Chulalongkorn University
					</h3>
					<p class="text-sm text-neutral-500">Frontend Developer</p>
				</div>
				<time class="shrink-0 text-right text-sm text-neutral-500 tabular-nums"> May – July </time>
			</li>
		</ul>
	</section>
</div>
