// Site paths that keep working when the site is served from a sub-folder (a test address such as
// vincecookadlegends.github.io/vincecookcreative/). Always build internal links with link().
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const link = (path: string) => base + path;

/** The current path without the sub-folder, for comparing with site paths. */
export const sitePath = (pathname: string) => pathname.slice(base.length) || '/';
