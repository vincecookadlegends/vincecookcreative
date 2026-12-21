import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per case study. The model is described in docs/redesign-plan.md.
const work = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/work' }),
	schema: z.object({
		/** The "You can't …" line: the one source for the home list, the page headline and the title. */
		cant: z.string().startsWith('You can'),
		/** campaign: a full case study. piece: a single film, billboard or stunt. */
		format: z.enum(['campaign', 'piece']),
		/** Position within its run on the home list. */
		order: z.number(),
		client: z.string(),
		/** The short name set in caps on the home wall and the case page, when the client name is long. */
		brand: z.string().optional(),
		project: z.string(),
		year: z.number().optional(),
		agency: z.string().optional(),
		role: z.string().optional(),
		/** One sentence for search results and link previews. */
		summary: z.string().optional(),
		films: z
			.array(z.object({ vimeo: z.string(), title: z.string().optional(), caption: z.string().optional() }))
			.default([]),
		results: z.array(z.object({ figure: z.string(), label: z.string() })).default([]),
		awards: z.array(z.string()).default([]),
		credits: z.array(z.object({ name: z.string(), role: z.string() })).optional(),
		/** The old Squarespace path; it redirects to this page. */
		legacyPath: z.string().optional(),
		/** Hidden from the list and not built while true. */
		draft: z.boolean().default(false),
	}),
});

export const collections = { work };
