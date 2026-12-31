// Cuts the Legends' portraits for the home page's first tile so every face is about the same size, with the eyes on one
// line, fading into the tile's black. Run it after a portrait changes: node scripts/legend-tiles.mjs
// Each entry: the middle of the eyes (x, y) and the face's size, in pixels of the 600 × 800 portrait, measured with
// Apple's Vision and evened by eye.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const from = 'src/assets/ad-legends/legends';
const to = 'src/assets/ad-legends/tile';
const W = 320;
const H = 350;
const FACE = 0.52; // of the width
const EYES = 0.42; // of the height
const GROUND = '#050403';

const faces = {
	'rick-boyko': [245, 309, 336],
	'chuck-porter': [309, 345, 292],
	'jimmy-smith': [339, 317, 293],
	'paul-lavoie': [301, 312, 308],
	'cheryl-berman': [291, 253, 327],
	'tom-burrell': [331, 343, 312],
	'donna-weinheim': [218, 246, 321],
	'lewis-williams': [273, 231, 320],
	'jon-bond': [233, 281, 358],
	'lisa-bennett': [269, 288, 321],
	'eugene-cheong': [322, 354, 417],
	'miguel-bemfica': [306, 319, 362],
	'ned-crowley': [329, 319, 294],
	'ross-chowles': [345, 330, 371],
	'steffan-postaer': [322, 283, 302],
	'dave-metcalf': [315, 333, 324],
	'vince-cook': [301, 311, 326],
};

const fade = Buffer.from(`<svg width="${W}" height="${H}"><defs>
<linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset=".72" stop-color="${GROUND}" stop-opacity="0"/><stop offset="1" stop-color="${GROUND}"/></linearGradient>
<linearGradient id="h"><stop offset="0" stop-color="${GROUND}"/><stop offset=".16" stop-color="${GROUND}" stop-opacity="0"/><stop offset=".84" stop-color="${GROUND}" stop-opacity="0"/><stop offset="1" stop-color="${GROUND}"/></linearGradient>
</defs><rect width="100%" height="100%" fill="url(#v)"/><rect width="100%" height="100%" fill="url(#h)"/></svg>`);

await mkdir(to, { recursive: true });
await Promise.all(
	Object.entries(faces).map(async ([name, [x, y, size]]) => {
		const w = Math.round(size / FACE);
		const h = Math.round((w * H) / W);
		// Room around the portrait, so a cut may run past its edge.
		const pad = 400;
		const room = await sharp(`${from}/${name}.jpg`)
			.extend({ top: pad, bottom: pad, left: pad, right: pad, background: GROUND })
			.toBuffer();
		const cut = await sharp(room)
			.extract({ left: Math.round(pad + x - w / 2), top: Math.round(pad + y - h * EYES), width: w, height: h })
			.resize(W, H)
			.toBuffer();
		await sharp(cut).composite([{ input: fade }]).jpeg({ quality: 88 }).toFile(`${to}/${name}.jpg`);
	}),
);
