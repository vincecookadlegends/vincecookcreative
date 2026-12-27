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
		row: [
			{ name: 'night-clouds', alt: 'A full moon over a dark canyon at dusk, with clouds and a far mountain filling the gap between the cliffs' },
			{ name: 'night-valley', alt: 'A desert valley after sunset: black buttes and spires, a small moon, and a sky going from yellow to deep blue' },
		],
	},
	{
		row: [
			{ name: 'arch', alt: 'A cracked orange stucco arch framing a white mission tower, a long wall and a deep blue shadow', when: '1986' },
			{ name: 'garden', alt: 'A formal Italian garden: a path between clipped hedges leads to a statue and a villa behind cypress trees' },
			{ name: 'tower', alt: 'The tall brick bell tower and town hall of Siena against a blue sky, seen through a black archway', when: '2002' },
		],
	},
	{
		bleed: true,
		row: [{ name: 'mesa', alt: 'A long view of a canyon, a flat-topped mesa in the middle, the paint fading into bare paper at both ends' }],
	},
	{
		row: [
			{ name: 'lavender', alt: 'Rows of lavender running up to a stone chapel among cypress trees' },
			{ name: 'steps', alt: 'Stone steps climbing between thickly painted green, blue and white walls to a red doorway and a door with a cross' },
		],
	},
	{
		row: [
			{ name: 'hat', alt: 'A pencil drawing of a woman in a brimmed hat, scarf and heavy glove, looking straight out', when: '1984' },
			{
				name: 'brushing',
				alt: 'A young man in a plaid shirt with a toothbrush in his mouth, his skin in red chalk and the rest in black and white',
				when: '1986',
			},
			{ name: 'chair', alt: 'A watercolor of a figure seen from behind, seated beyond a blue spindle-back chair', when: '1987', made: '45 minutes' },
		],
	},
	{
		row: [
			{ name: 'marsh', alt: 'A yellow bush at the edge of a marsh, with blue hills and a pale sun low in the sky' },
			{ name: 'shore-road', alt: 'A pale dirt road curving past dark trees and a weathered shed toward blue water at dusk' },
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
			{ name: 'boston-terrier', alt: 'A charcoal drawing of a Boston terrier looking straight up at you' },
			{ name: 'bulldog', alt: 'A charcoal drawing of a bulldog grinning up at you, one paw forward' },
			{ name: 'hound', alt: 'A charcoal drawing of a hound, nose first, with a handwritten dedication' },
			{ name: 'shepherd', alt: 'A charcoal drawing of a German shepherd in profile, one ear flopped over, the pencil still on the page' },
		],
	},
	{
		row: [
			{ name: 'on-black', alt: 'A seated figure drawn in white on black paper, only the lit side of the body showing' },
			{ name: 'seated', alt: 'A charcoal life drawing of a seated woman from the side, leaning on her knee, with quick sketches behind her' },
			{ name: 'torso', alt: 'A life drawing of a man’s chest and arm in charcoal and white chalk on brown paper', when: '1996' },
		],
	},
	{
		row: [
			{ name: 'gestures', alt: 'Ten quick brush drawings of the figure on one brown sheet: standing, bending, stretching, lying down' },
			{ name: 'profile', alt: 'A pencil drawing of a woman in profile, eyes lowered, with short curly hair and a bare shoulder' },
			{ name: 'figures', alt: 'Four figures in brush and gray wash on creased brown paper, standing, kneeling and sitting' },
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
			{ name: 'folly', alt: 'A watercolor of a domed garden arch on two columns beside a tall pine, with yellow fields behind' },
			{ name: 'sunflower', alt: 'A sunflower with its petals blown sideways like hair in the wind' },
		],
	},
	{
		row: [
			{ name: 'stone-crest', alt: 'A sepia photograph of a carved coat of arms inside an old stone arch' },
			{ name: 'stone-doorway', alt: 'A sepia photograph of a tall, narrow stone doorway with a street lamp and a round portrait plaque beside it' },
			{ name: 'stone-window', alt: 'A sepia photograph of a dark window between stone columns topped with small carved figures' },
		],
	},
	{
		row: [
			{ name: 'arm', alt: 'A forearm and hand covered to the fingertips in patterns drawn in ink' },
			{ name: 'pillow', alt: 'A white pillow printed with a pattern of half circles, triangles and small marks' },
		],
	},
	{
		bleed: true,
		row: [{ name: 'wall', alt: 'A dark blue dining room wall hung to the ceiling with his framed paintings and figure drawings, more leaning below' }],
	},
];
