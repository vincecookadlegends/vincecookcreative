export interface VimeoInfo {
	title?: string;
	thumbnail?: string;
	width: number;
	height: number;
}

const cache = new Map<string, Promise<VimeoInfo | null>>();

/**
 * Title, poster and size of a Vimeo film, read at build time from Vimeo's public oEmbed API.
 * Most of Vince's films only embed on his own domain, and oEmbed hides their details from
 * other referrers, so the request names the site. Returns null if Vimeo can't be reached.
 */
export function vimeoInfo(id: string): Promise<VimeoInfo | null> {
	if (!cache.has(id)) {
		const url = `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}`;
		cache.set(
			id,
			fetch(url, { headers: { Referer: 'https://www.vincecookcreative.com/' } })
				.then((r) => (r.ok ? r.json() : null))
				.then((d) =>
					d
						? {
								title: d.title,
								thumbnail: d.thumbnail_url?.replace(/-d_\d+(x\d+)?/, '-d_1280'),
								width: d.width || 16,
								height: d.height || 9,
							}
						: null,
				)
				.catch(() => null),
		);
	}
	return cache.get(id)!;
}
