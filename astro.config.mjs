// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

// Every old Squarespace address keeps working: each case study's `legacyPath` redirects to its
// new page. GitHub Pages has no server redirects, so Astro writes a small redirect page for each.
const workDir = new URL('./src/content/work/', import.meta.url);
const legacy = Object.fromEntries(
	readdirSync(workDir)
		.filter((f) => f.endsWith('.md'))
		.flatMap((f) => {
			const text = readFileSync(new URL(f, workDir), 'utf8');
			const from = text.match(/^legacyPath:\s*"?([^"\n]+)"?/m)?.[1];
			const draft = /^draft:\s*true/m.test(text);
			return from && !draft ? [[from, `/work/${f.replace(/\.md$/, '')}/`]] : [];
		}),
);

// https://astro.build/config
export default defineConfig({
	site: 'https://www.vincecookcreative.com',
	redirects: {
		...legacy,
		'/awards': '/about/',
		'/home': '/',
	},
});
