import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A picture in a case study's story. Paths are relative to the case file, e.g.
// ../../assets/work/<slug>/tote.jpg. `position` is a CSS object-position, for crops. `big` is a double tile in a wall.
// `vimeo` makes the picture the poster of a film, in a reel or a flow; `youtube` does the same in a reel.
const picture = (image: () => z.ZodTypeAny) =>
	z.object({ src: image(), alt: z.string(), position: z.string().optional(), big: z.boolean().default(false), vimeo: z.string().optional(), youtube: z.string().optional() });

// One block of a case study's story, laid out in one of a few ways. A block with a title starts a
// new numbered chapter and shows in the chapter bar; one without carries on the chapter before it.
//   film:    the case's film on a dark band, up to three pictures as its poster, words beside it.
//   flow:    words that wrap around one tall picture.
//   shout:   a line set huge (`shout`), with a short line after it (`after`).
//   strip:   pictures you swipe through on a colored band, names running past (`ticker`).
//   reel:    films two by two on a colored band, each playing in place; every picture carries its `vimeo` id.
//   stagger: three pictures at staggered heights, with a small label.
//   wall:    a full-width mosaic of square portraits around one line (`shout`). It packs into 12 columns, or 6 on a phone:
//            the line takes 8 cells, a `big` picture 4 and the rest 1, and they must add up to 72. `label` describes it.
//   bleed:   one picture, full width, with the words laid over it.
//   roster:  a gallery of the Ad Legends portraits (`roster`: legends or faculty), with a line over it. The Legends sit on the
//            turn's yellow; the faculty carries on the dark band of the film before it.
//   company: a new company opens inside the story (the Ad Legends Academy). The case's own way out (`visit`) comes just before
//            it, so the first company is finished; then its name huge on the dark, its crest (the picture) and one line.
//   pair:    two pictures side by side at one height, with the words under them (`apart: false` overlaps them).
// In text, **two stars** around words set them bold.
const block = (image: () => z.ZodTypeAny) =>
	z.object({
		layout: z.enum(['film', 'flow', 'shout', 'strip', 'reel', 'stagger', 'wall', 'bleed', 'pair', 'roster', 'company']),
		title: z.string().optional(),
		/** A title that belongs to the chapter before it: set big, with no number and no place in the bar. */
		within: z.boolean().default(false),
		/** A way out to the real thing at the end of the block, for a company inside the story. */
		visit: z.object({ href: z.url(), label: z.string() }).optional(),
		/** The chapter's short name in the bar at the top, e.g. "The drop". */
		short: z.string().optional(),
		text: z.array(z.string()).default([]),
		/** A last line set bold, leading into the next block, e.g. "So were they well received?" */
		ask: z.string().optional(),
		shout: z.string().optional(),
		after: z.string().optional(),
		/** For a shout: endings that flip past after its first word before it settles on the line itself. */
		flips: z.array(z.string()).default([]),
		ticker: z.array(z.string()).default([]),
		label: z.string().optional(),
		/** The band color behind a strip, e.g. the backdrop of the product shots. */
		color: z.string().optional(),
		/** For a film block: which of the case's films to play. The first, if left out. */
		vimeo: z.string().optional(),
		/** For a film block: a film on YouTube, for the Ad Legends films, which aren't on Vimeo. */
		youtube: z.string().optional(),
		/** For a roster: whose portraits. */
		roster: z.enum(['legends', 'faculty']).optional(),
		/** For a pair: side by side, so neither picture covers the other. */
		apart: z.boolean().default(true),
		pictures: z.array(picture(image)).default([]),
	});

// One Markdown file per case study. The model is described in docs/redesign-plan.md.
const work = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/work' }),
	schema: ({ image }) => z.object({
		/** The "You can't …" line: the one source for the home list, the page headline and the title. */
		cant: z.string().startsWith('You can'),
		/** campaign: a full case study. piece: a single film, billboard or stunt. */
		format: z.enum(['campaign', 'piece']),
		/** Position within its run on the home list. */
		order: z.number(),
		/** Which part of the still a home tile keeps when it crops, as a CSS position (default: the middle). */
		stillFocus: z.string().optional(),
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
		/** The photo that cuts across the client's name at the top of the page. The still, if left out. */
		hero: picture(image).extend({ whole: z.boolean().default(false) }).optional(),
		/** The answer to the can't, set big on a yellow band under the opener, e.g. "Yup, you can." */
		turn: z.string().optional(),
		/** A button to the real thing, in the opener and again before the next case. `line` is the big line over the second one. */
		visit: z.object({ href: z.url(), label: z.string(), line: z.string() }).optional(),
		/** The opening paragraph, set large beside the results. */
		lede: z.string().optional(),
		/** The case told in blocks. With a story, the Markdown body is not shown. */
		story: z.array(block(image)).default([]),
		/** The old Squarespace path; it redirects to this page. */
		legacyPath: z.string().optional(),
		/** Hidden from the list and not built while true. */
		draft: z.boolean().default(false),
	}),
});

export const collections = { work };
