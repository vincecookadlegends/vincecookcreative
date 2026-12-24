// Vince's own drawings, paintings and prints, in the order they hang (src/pages/off-the-clock/art.astro).
// `title` and `when` are his: what he wrote on the piece, or what he tells us. Never make one up. A piece without a
// title hangs without a label on the site and shows a spot for one on the dev server.
// A `row` hangs side by side at one height; one piece alone gets the wide place; `bleed` runs edge to edge.
export interface Piece {
	/** File in src/assets/art. */
	name: string;
	alt: string;
	title?: string;
	when?: string;
	/** Medium and size, such as "Pastel on paper, 22 × 30 in". */
	made?: string;
}

/** A line or two above the work, in his words. */
export const story = '';

export const hang: { row: Piece[]; bleed?: boolean }[] = [
	{
		row: [
			{
				name: 'boy-and-cliff',
				alt: 'A see-through boy kneeling on a beach, huge as the sky, shaping a red cliff with his hands; a tiny rider passes at its foot',
			},
		],
	},
	{
		row: [
			{
				name: 'rode-into-town',
				alt: 'A desert butte that is also a cowboy seen from behind, with a wide hat for its top and a red bandana of rock',
				title: 'He Rode Into Town One Day',
				when: '1990',
			},
			{
				name: 'canyon-strip',
				alt: 'A tall, narrow desert view: dark red rock in front, yellow sand, and buttes on the horizon under a pale sky',
				when: '1990',
			},
		],
	},
	{
		bleed: true,
		row: [{ name: 'mesa', alt: 'A long view of a canyon, a flat-topped mesa in the middle, the paint fading into bare paper at both ends' }],
	},
	{
		row: [
			{ name: 'lavender', alt: 'Rows of lavender running up to a stone chapel among cypress trees' },
			{ name: 'steps', alt: 'Stone steps climbing between thickly painted walls to a red doorway and a door with a cross' },
		],
	},
	{
		row: [
			{
				name: 'bird-and-skull',
				alt: 'An ink drawing on stained paper: a bird, a woman’s eye, a skull, a rose and tree roots growing into one another',
			},
		],
	},
	{
		row: [
			{
				name: 'venetian-study',
				alt: 'A quick sketch of a Venice canal, two gondolas and tall houses, in black, white, orange and blue',
				title: 'Venetian Study',
				when: '2002',
			},
			{ name: 'profile', alt: 'A pencil drawing of a woman in profile, eyes lowered, with short curly hair and a bare shoulder' },
			{ name: 'boston-terrier', alt: 'A charcoal drawing of a Boston terrier looking straight up at you' },
		],
	},
];
