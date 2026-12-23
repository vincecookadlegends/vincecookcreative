import type { Node } from '../components/Mosaic.astro';

export type Trip = {
	id: string;
	name: string;
	when: string;
	/** Vince's story, one paragraph per entry; the first is set large. Empty until he writes it, and nothing shows. */
	story: string[];
	/** One per picture: what it shows. */
	alts: Record<string, string>;
	/** Optional, one per picture: his own words, shown under it when it is opened. */
	captions?: Record<string, string>;
	wide: Node;
	narrow: Node;
};

export const trips: Trip[] = [
	{
		id: 'italy',
		name: 'Italy',
		when: '2005',
		story: [],
		alts: {
			garden: 'A formal garden of clipped hedges and cypresses in low golden light',
			promenade: 'A lakeside walk with iron railings, a town under steep hills across the water',
			path: 'A shaded path between an ivy wall and a row of stone columns',
			window: 'A statue at the end of a garden path, seen through a stone window',
			'cafe-chairs': 'Bentwood chairs in an empty café, sun flooding the floor',
			salute: 'The domes of Santa Maria della Salute across the water in Venice',
			gondola: 'Gondolas on the Grand Canal, seen along the side of one of them',
			'cafe-wall': 'One person at a café table under a great wall of pale stone',
			gondolier: 'A gondolier in a brimmed hat, black against the sun',
			candles: 'Thin candles burning in a dark church',
			sunset: 'An orange sunset over the Grand Canal, boats in shadow',
			oranges: 'A half-peeled orange, cheese and ham on a plate, an apple behind',
			valley: 'Vineyards and low hills framed by autumn branches',
			ginkgo: 'A yellow tree throwing long shadows down a lawn',
			siena: 'The tower on the main square in Siena, framed by a dark archway',
		},
		wide: {
			col: [
				{ row: ['garden', { col: [{ row: ['promenade', 'path'] }, { row: ['window', 'cafe-chairs'] }] }] },
				{ row: [{ col: ['salute', { row: ['gondola', 'cafe-wall'] }] }, 'siena', 'gondolier'] },
				{ row: ['candles', 'sunset', 'oranges', { col: ['valley', 'ginkgo'] }] },
			],
		},
		narrow: {
			col: [
				'garden',
				{ row: ['path', 'promenade'] },
				'salute',
				{ row: ['siena', { col: ['gondola', 'cafe-wall'] }] },
				'gondolier',
				{ row: ['cafe-chairs', 'window'] },
				'sunset',
				{ row: ['candles', 'oranges'] },
				{ row: ['valley', 'ginkgo'] },
			],
		},
	},
	{
		id: 'provence',
		name: 'Provence',
		when: '2004',
		story: [],
		alts: {
			vineyard: 'Autumn vines in front of a row of tall cypresses, mist behind',
			'green-door': 'A weathered green door in a rough stone wall',
			cafe: 'A village café with green chairs out front in dappled shade',
			village: 'Stone houses stacked up a hill to a white tower',
			alley: 'Low sun pouring down a narrow cobbled alley',
			leaf: 'A fallen leaf edged with frost',
			olives: 'Two ripe olives on the branch, turning from green to purple',
			bench: 'Two men on a park bench, heads bent close together',
			hilltown: 'A pale stone town covering the top of a hill',
			cemetery: 'A hillside cemetery and cypresses at dusk',
			oak: 'Looking up a thick, rough trunk into sunlit branches',
			lattice: 'A leaded window glowing yellow in a dark room',
			abbey: 'A plain stone church with a pointed bell tower',
			street: 'One small figure walking down a tall, narrow street of shuttered houses',
			boats: 'Small painted boats pulled up beside a stone arch over the harbor',
			'leaf-two': 'A frosted leaf hanging point down',
			skylight: 'Daylight through a small barred window under a vaulted brick ceiling',
		},
		wide: {
			col: [
				{ row: ['vineyard', { col: [{ row: ['green-door', 'cafe'] }, { row: ['village', 'alley'] }] }] },
				{ row: ['leaf', 'olives', 'bench', { col: ['hilltown', 'cemetery'] }] },
				{ row: ['oak', { col: ['lattice', 'abbey'] }, 'street', 'boats', 'leaf-two', 'skylight'] },
			],
		},
		narrow: {
			col: [
				'vineyard',
				{ row: ['green-door', 'cafe'] },
				'village',
				{ row: ['alley', 'bench'] },
				'olives',
				{ row: ['leaf', 'leaf-two'] },
				'hilltown',
				{ row: ['oak', { col: ['lattice', 'abbey'] }] },
				{ row: ['street', 'boats'] },
				{ row: ['cemetery', 'skylight'] },
			],
		},
	},
	{
		id: 'spain',
		name: 'Spain',
		when: '2003',
		story: [],
		alts: {
			gorge: 'A stone bridge high between the cliffs of a gorge',
			terrace: 'A table on a vine-covered terrace above a village and green hills',
			pine: 'A windswept tree on a rocky point in evening light',
			arches: 'Carved arches one inside another, bright daylight beyond',
			ceiling: 'A gilded dome seen from straight below',
			'leaning-olive': 'An ancient olive tree leaning on its twisted roots',
			grove: 'Old olive trees under a heavy sky',
			'old-olive': 'The hollow, knotted trunk of a very old olive tree beside a stone wall',
			steps: 'Rough stone steps climbing through a wood',
			mountain: 'A bare gray peak above pines and a mountain road',
			'olive-wall': 'An olive tree with its roots spilling over a dry stone wall',
			bullring: 'An empty bullring, the sand half in shadow',
			'stained-glass': 'A stained glass skylight set in a carved ceiling',
			'carved-window': 'A window in a wall covered with carved plaster',
			'sunset-hill': 'The last sun coming over a hillside of dry grass',
			'roof-tiles': 'Old clay roof tiles, orange and spotted with lichen',
			'red-door': 'A red door in a crumbling whitewashed house',
			'garden-arch': 'A stone garden arch in shadow, bright clouds and fields behind',
			'fried-fish': 'A plate of small fried fish and chips, with a beer and grapes',
			ridge: 'A rock tower on a ridge, the sun just gone behind the hills',
			hillside: 'Olive trees on stone terraces, filling the frame',
			stairway: 'A dark stairway with sun coming through the garden beside it',
			ronda: 'A house at the edge of a cliff, a white town on the plain below',
		},
		wide: {
			col: [
				{ row: ['gorge', { col: [{ row: ['terrace', 'pine'] }, { row: ['arches', 'ceiling'] }] }] },
				{ row: [{ col: ['leaning-olive', 'grove'] }, 'old-olive', { col: ['steps', 'mountain'] }, 'olive-wall'] },
				{ row: ['carved-window', { col: ['bullring', 'stained-glass'] }, 'red-door', { col: ['sunset-hill', 'roof-tiles'] }, 'garden-arch'] },
				{ row: ['ridge', 'fried-fish', { col: ['hillside', 'stairway'] }, 'ronda'] },
			],
		},
		narrow: {
			col: [
				'gorge',
				{ row: ['pine', 'terrace'] },
				'old-olive',
				{ row: ['arches', { col: ['ceiling', 'stained-glass'] }] },
				{ row: ['leaning-olive', 'grove'] },
				'bullring',
				{ row: ['red-door', 'carved-window'] },
				'sunset-hill',
				{ row: ['olive-wall', { col: ['steps', 'mountain'] }] },
				{ row: ['roof-tiles', 'fried-fish'] },
				{ row: ['garden-arch', { col: ['ronda', 'stairway'] }] },
				{ row: ['ridge', 'hillside'] },
			],
		},
	},
];
