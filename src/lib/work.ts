import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export type Work = CollectionEntry<'work'>;

/** Published case studies, campaigns first, each run in its own order. */
export async function getWork(): Promise<Work[]> {
	const all = await getCollection('work', ({ data }) => !data.draft);
	const rank = { campaign: 0, piece: 1 } as const;
	return all.sort((a, b) => rank[a.data.format] - rank[b.data.format] || a.data.order - b.data.order);
}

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
