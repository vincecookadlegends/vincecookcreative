/** Straight quotes to typographer's quotes, so content files can be typed plainly. */
export function curly(text: string): string {
	return text
		.replace(/(^|[\s(\[{“—-])"/g, '$1“')
		.replace(/"/g, '”')
		.replace(/(^|[\s(\[{—-])'/g, '$1‘')
		.replace(/'/g, '’');
}

/** Content text to safe HTML: curly quotes, and **two stars** around words for bold. */
export function inline(text: string): string {
	const safe = curly(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	return safe.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}
