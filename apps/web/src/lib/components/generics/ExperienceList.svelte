<script lang="ts">
	import { formatPeriod, groupExperiencesByYear, type Experience } from '$lib/utils/experience';

	let { items }: { items: Experience[] } = $props();
	let groups = $derived(groupExperiencesByYear(items));
</script>

<section class="flex flex-col gap-3">
	{#each groups as group (group.year)}
		<h2 id="year-{group.year}" class="text-xs font-medium text-neutral-400">
			{group.year}
		</h2>

		<ul aria-labelledby="year-{group.year}" class="flex flex-col gap-4">
			{#each group.items as exp (`${exp.organization}-${exp.role}-${exp.startDate}`)}
				<li class="flex items-baseline justify-between gap-4">
					<div>
						<h3 class="text-sm font-medium text-neutral-900">{exp.organization}</h3>
						<p class="text-sm text-neutral-500">{exp.role}</p>
					</div>
					<time
						datetime={exp.startDate}
						class="shrink-0 text-right text-sm text-neutral-500 tabular-nums"
					>
						{formatPeriod(exp.startDate, exp.endDate)}
					</time>
				</li>
			{/each}
		</ul>
	{/each}
</section>
