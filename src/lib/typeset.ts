/** Straight quotes to typographer's quotes, so content files can be typed plainly. */
export function curly(text: string): string {
	return text
		.replace(/(^|[\s(\[{“—-])"/g, '$1“')
		.replace(/"/g, '”')
		.replace(/(^|[\s(\[{—-])'/g, '$1‘')
		.replace(/'/g, '’');
}

const NB = '\u00a0';
// A hyphenated word ("12-year-old") stays whole: an invisible joiner after each hyphen.
const whole = (word: string) => (word.length <= 14 ? word.replace(/(\w)-(?=\w)/g, '$1-\u2060') : word);
const small = /^[(“‘]?(a|an|the|of|to|in|on|at|by|for|and|or|is|I|I’m|\+|\d+)$/i;

/**
 * A headline or other short line, set so it breaks well: small words ("a", "of", "12") stay with the word after them,
 * and a very short last word stays with the one before. `most` is the longest run, in letters, allowed to stick
 * together, so nothing outgrows a narrow column. The CSS balances the lines.
 */
export function head(text: string, most = 16): string {
	const words = curly(text).split(' ');
	// From the end back, so a word sticks to what follows it before anything sticks to it.
	let i = words.length - 1;
	let out = words[i];
	let run = out.length;
	for (i--; i >= 0; i--) {
		const last = i === words.length - 2 && words[i + 1].replace(/\W/g, '').length <= 3;
		const joined = words[i].length + 1 + run;
		const stick = (small.test(words[i]) || last) && joined <= most;
		out = words[i] + (stick ? NB : ' ') + out;
		run = stick ? joined : words[i].length;
	}
	return out.replace(/\S*\w-\w\S*/g, whole);
}

/** Running text: the last two words stay together, so a paragraph never ends on one short word. */
function tail(text: string): string {
	const m = text.match(/^(.*\s\S+) (\S+)\s*$/s);
	if (!m || text.split(' ').length < 6) return text;
	const before = m[1].split(/\s/).pop() ?? '';
	return before.length + m[2].length <= 24 ? m[1] + NB + m[2] : text;
}

/** Content text to safe HTML: curly quotes, and **two stars** around words for bold. */
export function inline(text: string): string {
	const safe = tail(curly(text)).replace(/\d+-year-old/g, whole).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	return safe.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}
