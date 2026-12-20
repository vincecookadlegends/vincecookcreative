/** Straight quotes to typographer's quotes, so content files can be typed plainly. */
export function curly(text: string): string {
	return text
		.replace(/(^|[\s(\[{“—-])"/g, '$1“')
		.replace(/"/g, '”')
		.replace(/(^|[\s(\[{—-])'/g, '$1‘')
		.replace(/'/g, '’');
}
