// Lays pictures out as a mosaic: every one whole, fitted edge to edge. A layout is a tree: a name is a picture,
// "row" sets its parts side by side at one height, "col" stacks them at one width. The sizes work themselves out.
export type Node = string | { row: Node[] } | { col: Node[] };

export type Picture = {
	name: string;
	/** What it shows. */
	alt: string;
	/** One of the few shown large. */
	big?: boolean;
	/** Vince's own words, shown under it when it is opened. */
	caption?: string;
};

type Shape = (name: string) => number;

/** Width over height of a whole layout. */
export const shape = (n: Node, of: Shape): number => {
	if (typeof n === 'string') return of(n);
	if ('row' in n) return n.row.reduce((sum, c) => sum + shape(c, of), 0);
	return 1 / n.col.reduce((sum, c) => sum + 1 / shape(c, of), 0);
};

/** Where each picture sits, in percent of the whole: left, top, width, height. */
export const place = (n: Node, of: Shape, x = 0, y = 0, w = 100, h = 100, out: Record<string, number[]> = {}) => {
	if (typeof n === 'string') out[n] = [x, y, w, h];
	else if ('row' in n)
		for (const c of n.row) {
			const cw = (w * shape(c, of)) / shape(n, of);
			place(c, of, x, y, cw, h, out);
			x += cw;
		}
	else
		for (const c of n.col) {
			const ch = (h * shape(n, of)) / shape(c, of);
			place(c, of, x, y, w, ch, out);
			y += ch;
		}
	return out;
};

/** Breaks a run of pictures, kept in order, into rows as near as possible to the same height. */
const rows = (names: string[], of: Shape, target: number): Node[] => {
	if (!names.length) return [];
	const count = Math.max(1, Math.min(names.length, Math.round(names.reduce((s, n) => s + of(n), 0) / target)));
	const even = names.reduce((s, n) => s + of(n), 0) / count;
	// best[c][i]: the least uneven way to set the first i pictures in c rows, and where the last row starts.
	const best: { cost: number; from: number }[][] = [[{ cost: 0, from: 0 }]];
	for (let c = 1; c <= count; c++) {
		best[c] = [];
		for (let i = c; i <= names.length; i++) {
			let sum = 0;
			best[c][i] = { cost: Infinity, from: 0 };
			for (let j = i - 1; j >= c - 1; j--) {
				sum += of(names[j]);
				const before = best[c - 1][j];
				const cost = before ? before.cost + Math.log(sum / even) ** 2 : Infinity;
				if (cost < best[c][i].cost) best[c][i] = { cost, from: j };
			}
		}
	}
	const out: Node[] = [];
	for (let c = count, i = names.length; c > 0; i = best[c][i].from, c--) out.unshift({ row: names.slice(best[c][i].from, i) });
	return out;
};

/** A layout for any number of pictures. On desktop each big one has a stack of small rows beside it, on alternating
 *  sides, then plain rows run until the next; on a phone each big one takes the full width. */
export const pack = (pictures: Picture[], of: Shape, phone = false): Node => {
	const col: Node[] = [];
	let run: string[] = [];
	// The big picture at hand; big ones listed one after another share a line, on desktop. Three or more do on a phone too.
	let leads: string[] = [];
	let side = false;
	const total = (names: string[]) => names.reduce((s, n) => s + of(n), 0);
	const flush = () => {
		const [lead] = leads;
		if (leads.length > 1 && !phone) col.push({ row: leads });
		else if (lead && !phone) {
			let n = 0;
			while (n < run.length && total(run.slice(0, n)) < 9.5) n++;
			// Too few left to make a row of their own: they join the stack.
			if (total(run.slice(n)) < 5.5) n = run.length;
			const stack: Node = { col: rows(run.slice(0, n), of, 3.2) };
			col.push(n ? { row: side ? [stack, lead] : [lead, stack] } : lead);
			side = !side;
			run = run.slice(n);
		} else if (leads.length > 2) col.push({ row: leads });
		else col.push(...leads);
		col.push(...rows(run, of, phone ? 2.9 : 7.6));
		run = [];
		leads = [];
	};
	for (const p of pictures)
		if (p.big) {
			if (run.length) flush();
			leads.push(p.name);
		} else run.push(p.name);
	flush();
	return { col };
};
