import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export type Work = CollectionEntry<'work'>;

/** Published case studies, campaigns first, each run in its own order. */
export async function getWork(): Promise<Work[]> {
	const all = await getCollection('work', ({ data }) => !data.draft);
	const rank = { campaign: 0, piece: 1 } as const;
	return all.sort((a, b) => rank[a.data.format] - rank[b.data.format] || a.data.order - b.data.order);
}

/**
 * The order of the home wall: Ad Legends leads, as the tile that runs the full width (his call with Dave, 2026-12-30: "you're
 * burying the lead"), then the best known work, campaigns and single pieces mixed.
 * Anything not named here follows, in its usual order.
 */
const wallOrder = [
	'ad-legends',
	'samsung-do-what-you-cant',
	'mcdonalds-sundial',
	'unitedhealthcare-our-song',
	'att-believe',
	'windex-glass',
	'sprint-times-square',
	'kelloggs-alien',
	'baygon-light-for-hope',
	'art-institute-magritte',
	'off-repellent-bouquet',
	'mcdonalds-academy-awards',
	'abbott-rebel-wilson',
	'mcdonalds-fresh-salads',
	'sprint-crash-test',
	'ziploc-found-in-translation',
	'windex-graffiti',
	'army-special-forces',
	'off-the-street-club',
];

export async function getWall(): Promise<Work[]> {
	const work = await getWork();
	const rank = (w: Work) => {
		const i = wallOrder.indexOf(w.id);
		return i === -1 ? wallOrder.length : i;
	};
	return work.map((w, i) => ({ w, i })).sort((a, b) => rank(a.w) - rank(b.w) || a.i - b.i).map(({ w }) => w);
}

/** The name set in caps for a case study. */
export const brandOf = (w: Work) => w.data.brand ?? w.data.client;

export const runs = [
	{ format: 'campaign', label: 'Campaigns' },
	{ format: 'piece', label: 'Single pieces' },
] as const;

// Stills live at src/assets/work/<slug>/still.jpg (from `npm run stills`, or a real photo dropped in).
const stills = import.meta.glob<{ default: ImageMetadata }>('/src/assets/work/*/still.{jpg,jpeg,png,webp}', {
	eager: true,
});

export function stillFor(slug: string): ImageMetadata | undefined {
	const key = Object.keys(stills).find((k) => k.split('/').at(-2) === slug);
	return key ? stills[key].default : undefined;
}
