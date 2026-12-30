// Colors from mellow.nvim (lua/mellow/colors.lua). Each entry is [dark, light].
export const base = {
	bg: ['#161617', '#f7f7f7'],
	fg: ['#c9c7cd', '#4d4b65'],
	'bg-dark': ['#131314', '#f9f9f9'],
} as const;

export const normal = {
	black: ['#27272a', '#f4f4f4'],
	red: ['#f5a191', '#e05439'],
	green: ['#90b99f', '#598c15'],
	yellow: ['#e6b99d', '#c65c00'],
	blue: ['#aca1cf', '#174c97'],
	magenta: ['#e29eca', '#bf386e'],
	cyan: ['#ea83a5', '#d82b65'],
	white: ['#c1c0d4', '#5a5a5e'],
} as const;

export const bright = {
	'bright-black': ['#353539', '#fafafa'],
	'bright-red': ['#ffae9f', '#ff684b'],
	'bright-green': ['#9dc6ac', '#6fa32b'],
	'bright-yellow': ['#f0c5a9', '#f27306'],
	'bright-blue': ['#b9aeda', '#215fac'],
	'bright-magenta': ['#ecaad6', '#d55488'],
	'bright-cyan': ['#f591b2', '#f73e7c'],
	'bright-white': ['#cac9dd', '#6f6f74'],
} as const;

export const grays = {
	gray00: ['#18181a', '#f7f7f7'],
	gray01: ['#1b1b1d', '#e6e6e7'],
	gray02: ['#2a2a2d', '#d3d3d4'],
	gray03: ['#3e3e43', '#c1c1c2'],
	gray04: ['#57575f', '#afafb1'],
	gray05: ['#757581', '#9d9da0'],
	gray06: ['#9998a8', '#8c8c8f'],
	gray07: ['#c1c0d4', '#7b7b7e'],
} as const;

export const colors = { ...base, ...normal, ...bright, ...grays };
export type ColorName = keyof typeof colors;

/** What each color does in code. Mirrors the rules in `shiki-theme.ts`. */
export const roles: { role: string; color: ColorName }[] = [
	{ role: 'Keywords', color: 'blue' },
	{ role: 'Strings', color: 'green' },
	{ role: 'Properties & operators', color: 'yellow' },
	{ role: 'Numbers & primitives', color: 'magenta' },
	{ role: 'Parameters & tags', color: 'cyan' },
	{ role: 'Types', color: 'bright-blue' },
	{ role: 'Functions & variables', color: 'white' },
	{ role: 'Comments', color: 'gray05' },
];

const declarations = (variant: 0 | 1) =>
	Object.entries(colors)
		.map(([name, value]) => `--m-${name}:${value[variant]}`)
		.join(';');

/** Every palette color as a `--m-*` custom property, switched by `data-theme`. */
export const paletteCss =
	`:root{color-scheme:dark;${declarations(0)}}` +
	`:root[data-theme='light']{color-scheme:light;${declarations(1)}}`;
