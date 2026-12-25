import type { Picture } from '@sveltejs/enhanced-img';
import * as m from '#lib/paraglide/messages.js';

const images = import.meta.glob<Picture>('/src/lib/assets/highlights/*.png', {
	eager: true,
	import: 'default',
	query: { enhanced: true, w: '1200;800;500' }
});
const image = (name: string) => {
	const found = images[`/src/lib/assets/highlights/${name}.png`];
	if (!found) throw new Error(`Missing work image: ${name}`);
	return found;
};

const originals = import.meta.glob<string>('/src/lib/assets/highlights/*.png', {
	eager: true,
	import: 'default',
	query: '?url'
});
const shot = (name: string) => ({
	src: image(name),
	full: originals[`/src/lib/assets/highlights/${name}.png`]
});

export interface WorkEntry {
	slug: string;
	kind: 'experience' | 'project';
	name: string;
	title?: () => string;
	summary: () => string;
	short: () => string;
	tag: string;
	date: string;
	dateEnd?: string;
	image?: Picture;
	images?: { src: Picture; full: string }[];
	repo?: string;
}

export const work: WorkEntry[] = [
	{
		slug: 'pakkecenternord',
		kind: 'experience',
		name: 'PakkecenterNORD',
		summary: m.work_pcn_summary,
		short: m.about_tl_kind_work,
		tag: 'C# - Razor - Blazor - SQL Server',
		date: 'Nov 2025',
		dateEnd: 'Jan 2027'
	},
	{
		slug: 'sensecare',
		kind: 'project',
		name: 'SenseCare',
		summary: m.hl_1_title,
		short: m.work_sensecare_short,
		tag: 'ESP32 - Rust - SvelteKit - PostgreSQL',
		date: '2026',
		image: image('sensecare-1'),
		images: [shot('sensecare-1'), shot('sensecare-2')],
		repo: 'https://github.com/zelvios/sensecare'
	},
	{
		slug: 'portfolio',
		kind: 'project',
		name: 'jacob-j.com',
		title: m.work_portfolio_title,
		summary: m.hl_2_title,
		short: m.work_portfolio_short,
		tag: 'SvelteKit - TypeScript - Tailwind CSS',
		date: '2026',
		image: image('portfolio-1'),
		images: [shot('portfolio-1'), shot('portfolio-2')],
		repo: 'https://github.com/zelvios/portfolio'
	}
];
