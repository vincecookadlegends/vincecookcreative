// Site-wide facts. Change them here, not in pages.
export const site = {
	name: 'Vince Cook',
	role: 'Co-founder and Chief Creative Officer of Ad Legends.',
	description:
		"Vince Cook is co-founder and Chief Creative Officer of Ad Legends. The ostrich that flew, the McDonald's Sundial, and a career of being told you can't.",
	// The public contact. Vince confirmed the Gmail address on 2026-12-21.
	email: 'vince.cook@gmail.com',
	// His profiles, as linked from the current site's footer, in its order. No phone number, ever.
	links: [
		{ label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/vincent-cook-5942347' },
		{ label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/vinzstagram/' },
		{ label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/10154976039131702' },
		{ label: 'Pinterest', icon: 'pinterest', href: 'https://www.pinterest.com/vincecookcreate/' },
		{ label: 'Vimeo', icon: 'vimeo', href: 'https://vimeo.com/user30708926' },
	] as const,
	// The record, up front. Sources: the old awards page and the Sundial case study.
	credentials: [
		{ figure: '350+', label: 'awards from 20 of the world’s top shows' },
		{ figure: '20', label: 'Cannes Lions, 7 of them Gold' },
		{ figure: 'Hall of Fame', label: 'Clio, for the McDonald’s Sundial' },
		{ figure: 'Yellow Pencil', label: 'D&AD' },
	],
	nav: [
		{ label: 'Work', href: '/#work' },
		{ label: 'Speaking', href: '/speaking/' },
		{ label: 'Ad Legends', href: '/work/ad-legends/' },
		{ label: 'Off the clock', href: '/off-the-clock/' },
		{ label: 'About', href: '/about/' },
	],
};
