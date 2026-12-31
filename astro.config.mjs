// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

// Every old Squarespace address keeps working: each case study's `legacyPath` redirects to its
// new page. GitHub Pages has no server redirects, so Astro writes a small redirect page for each.
// SITE_URL and SITE_BASE can point a build at another address; the live site uses the defaults.
const site = process.env.SITE_URL || 'https://www.vincecookcreative.com';
const base = (process.env.SITE_BASE || '/').replace(/\/?$/, '/');
const to = (path) => base.replace(/\/$/, '') + path;

const workDir = new URL('./src/content/work/', import.meta.url);
const legacy = Object.fromEntries(
	readdirSync(workDir)
		.filter((f) => f.endsWith('.md'))
		.flatMap((f) => {
			const text = readFileSync(new URL(f, workDir), 'utf8');
			const from = text.match(/^legacyPath:\s*"?([^"\n]+)"?/m)?.[1];
			const draft = /^draft:\s*true/m.test(text);
			return from && !draft ? [[from, to(`/work/${f.replace(/\.md$/, '')}/`)]] : [];
		}),
);

// https://astro.build/config
export default defineConfig({
	site,
	base,
	trailingSlash: 'ignore',
	// Styles and scripts live inside each page. As files their names change with every publish and the old ones are
	// deleted, while browsers keep a page for ten minutes: a visitor in between got it bare (Vince did, 2026-12-26).
	build: { inlineStylesheets: 'always' },
	vite: { build: { assetsInlineLimit: (file) => (/\.(astro|js|ts)\b/.test(file) ? true : undefined) } },
	redirects: {
		...legacy,
		// Its own page until it became the first case (2026-12-30).
		'/ad-legends': to('/work/ad-legends/'),
		'/awards': to('/about/'),
		'/home': to('/'),
		'/vince-index': to('/'),
		// The Sprint helicopter piece was cut; its old page was empty anyway.
		'/sprint-120db': to('/'),
	},
});
