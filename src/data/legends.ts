// The people behind Ad Legends, for the portrait galleries on its case page (src/components/Roster.astro).
export interface Person {
	name: string;
	firm: string;
	/** Their title, or the master class they teach. */
	role: string;
}

// The Legends, in the order Ad Legends shows them (his screenshot, 2026-12-26), with the agency and title adlegends.ai lists for
// each (read the same day). Eighteen fills nine and six across; four across on a phone (his note), with the last two centered.
// The portraits are Ad Legends' own bronze ones, 600 × 800, evened to one tone.
export const legends: Person[] = [
	{ name: 'Rick Boyko', firm: 'Ogilvy North America', role: 'Co-President, Chief Creative Officer' },
	{ name: 'Chuck Porter', firm: 'Crispin Porter +\u00a0Bogusky', role: 'Former Chairman' },
	{ name: 'Jimmy Smith', firm: 'Amusement Park Entertainment', role: 'Chairman, CEO, Chief Creative Officer' },
	{ name: 'Paul Lavoie', firm: 'TAXI', role: 'Co-Founder, Chairman, Chief Creative Officer' },
	{ name: 'Cheryl Berman', firm: 'Leo Burnett', role: 'Chairman, Chief Creative Officer' },
	{ name: 'Tom Burrell', firm: 'Burrell Communications', role: 'Founder, Chairman, CEO' },
	{ name: 'Donna Weinheim', firm: 'Cliff Freeman', role: 'Creative Director' },
	{ name: 'Lewis Williams', firm: 'Leo Burnett', role: 'SVP Creative Director' },
	{ name: 'Jon Bond', firm: 'Kirshenbaum Bond +\u00a0Partners', role: 'Co-Founder, CEO' },
	{ name: 'Lisa Bennett', firm: 'DDB West', role: 'Chief Creative Officer, Managing Partner' },
	{ name: 'Eugene Cheong', firm: 'Ogilvy Asia Pacific', role: 'Chief Creative Officer' },
	{ name: 'Miguel Bemfica', firm: 'McCann', role: 'Global Creative Director' },
	{ name: 'Ned Crowley', firm: 'mcgarrybowen', role: 'Chief Creative Officer' },
	{ name: 'Ross Chowles', firm: 'The Jupiter Drawing Room', role: 'Co-Founder, Executive Creative Director' },
	{ name: 'Steffan Postaer', firm: 'Leo Burnett', role: 'Executive Creative Director' },
	{ name: 'Dave Metcalf', firm: 'Ogilvy', role: 'Executive Creative Director' },
	{ name: 'Vince Cook', firm: 'BBDO', role: 'Executive Creative Director' },
	{ name: 'Lee Clow', firm: 'TBWA\\Media Arts Lab', role: 'Chairman Emeritus' },
];

// The Academy faculty and their master classes, as adlegends.ai/academy lists them (read 2026-12-21).
export const faculty: Person[] = [
	{ name: 'Lee Clow', firm: 'TBWA\\Media Arts Lab', role: 'Think Different' },
	{ name: 'Sir John Hegarty', firm: 'BBH, The Garage Soho', role: 'An Expression of You' },
	{ name: 'Jimmy Smith', firm: 'Amusement Park Entertainment', role: 'Beyond the Brief' },
	{ name: 'Donna Weinheim', firm: 'Cliff Freeman', role: 'Think Outside Every Box' },
	{ name: 'Chuck Porter', firm: 'Crispin Porter +\u00a0Bogusky', role: 'Is It Interesting?' },
	{ name: 'Tom Burrell', firm: 'Burrell Communications', role: 'Squeeze the Juice' },
	{ name: 'Paul Lavoie', firm: 'TAXI', role: 'Constructive Doubt' },
	{ name: 'Tim McClure', firm: 'GSD&M', role: 'Don’t Mess With Ordinary' },
];
