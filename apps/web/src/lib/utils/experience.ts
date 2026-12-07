export interface Experience {
	organization: string;
	role: string;
	startDate: string;
	endDate: string | null;
	createdAt: string;
	modifiedAt: string;
	employmentType: string;
	description: string;
	contents: string[];
}

export interface YearGroup<T> {
	year: number;
	items: T[];
}

const monthFormatter = new Intl.DateTimeFormat('en-US', {
	month: 'long',
	timeZone: 'UTC'
});

export function formatPeriod(startDate: string, endDate: string | null): string {
	const start = new Date(startDate);
	const startMonth = monthFormatter.format(start);

	if (!endDate) {
		return `${startMonth} – Current`;
	}

	const end = new Date(endDate);
	const endMonth = monthFormatter.format(end);

	// Include year on end date if the role spans across calendar years
	if (start.getUTCFullYear() !== end.getUTCFullYear()) {
		return `${startMonth} ${start.getUTCFullYear()} – ${endMonth} ${end.getUTCFullYear()}`;
	}

	return startMonth === endMonth ? startMonth : `${startMonth} – ${endMonth}`;
}

export function groupExperiencesByYear(items: Experience[]): YearGroup<Experience>[] {
	const sorted = [...items].sort(
		(a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
	);

	const map = new Map<number, Experience[]>();

	for (const item of sorted) {
		const year = new Date(item.startDate).getUTCFullYear();
		const bucket = map.get(year) ?? [];
		bucket.push(item);
		map.set(year, bucket);
	}

	return Array.from(map.entries()).map(([year, groupItems]) => ({
		year,
		items: groupItems
	}));
}
