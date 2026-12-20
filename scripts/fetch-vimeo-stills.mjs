// Fetch a still for each case study from its first Vimeo film, via Vimeo's public oEmbed API.
// Writes src/assets/work/<slug>/still.jpg. Skips any piece that already has a still,
// so a real photo dropped in by hand always wins. Run: npm run stills
import { readdir, readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';

const WORK = 'src/content/work';
const ASSETS = 'src/assets/work';
const exists = (p) => access(p).then(() => true, () => false);

for (const file of (await readdir(WORK)).filter((f) => f.endsWith('.md'))) {
	const slug = file.replace(/\.md$/, '');
	const out = path.join(ASSETS, slug, 'still.jpg');
	if (await exists(out)) continue;
	const id = (await readFile(path.join(WORK, file), 'utf8')).match(/vimeo:\s*"?(\d+)"?/)?.[1];
	if (!id) { console.log(`${slug}: no film, no still`); continue; }
	const res = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}&width=1920`, {
		// Most of Vince's films only embed on his own domain; oEmbed hides details from other referrers.
		headers: { Referer: 'https://www.vincecookcreative.com/' },
	});
	if (!res.ok) { console.log(`${slug}: Vimeo ${id} answered ${res.status}`); continue; }
	const { thumbnail_url } = await res.json();
	if (!thumbnail_url) { console.log(`${slug}: Vimeo ${id} gives no thumbnail`); continue; }
	const img = await fetch(thumbnail_url.replace(/-d_\d+/, '-d_1920'));
	if (!img.ok) { console.log(`${slug}: thumbnail ${img.status}`); continue; }
	await mkdir(path.dirname(out), { recursive: true });
	await writeFile(out, Buffer.from(await img.arrayBuffer()));
	console.log(`${slug}: still from Vimeo ${id}`);
}
