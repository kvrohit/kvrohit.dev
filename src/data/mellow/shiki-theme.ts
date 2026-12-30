import type { ThemeRegistration } from 'shiki';
import type { ColorName } from './palette';

// Token rules from the Mellow VS Code theme (themes/mellow.json), with each hex
// value swapped for its palette variable so highlighting follows the page theme.
const rule = (color: ColorName, scope: string[], fontStyle?: string) => ({
	scope,
	settings: { foreground: `var(--m-${color})`, ...(fontStyle && { fontStyle }) },
});

export const mellow: ThemeRegistration = {
	name: 'mellow',
	type: 'dark',
	fg: 'var(--m-fg)',
	bg: 'var(--m-bg)',
	settings: [
		rule('bright-cyan', ['entity.name.namespace'], 'italic'),
		rule('magenta', ['entity.name.type.primitive']),
		rule('bright-blue', ['support.type', 'entity.name.type']),
		rule('white', ['entity.name.function', 'support.function']),
		rule('blue', ['entity.name.function.member', 'entity.name.function.clojure', 'entity.name.tag']),
		rule('blue', ['entity.name.type.class', 'support.class', 'storage.type']),
		rule('blue', ['entity.name.type.interface', 'entity.name.type.enum']),
		rule('bright-cyan', ['entity.name.function.macro']),
		rule('cyan', ['variable.parameter', 'meta.attribute', 'keyword.control.clojure']),
		rule('white', [
			'variable',
			'variable.other.readwrite',
			'entity.name.variable',
			'variable.other.constant',
			'support.constant',
		]),
		rule('yellow', ['variable.other.property', 'variable.other.constant.property']),
		rule('gray05', ['comment', 'punctuation.definition.comment', 'string.comment'], 'italic'),
		rule('green', [
			'string',
			'string punctuation.section.embedded source',
			'constant.other.color',
			'support.constant.property-value.css',
		]),
		rule('blue', ['keyword', 'variable.language']),
		rule('yellow', ['keyword.operator', 'constant.keyword', 'constant.language']),
		rule('gray06', ['keyword.operator.namespace', 'punctuation.brackets']),
		rule('bright-yellow', ['entity.name.type.result']),
		rule('magenta', ['constant.numeric']),
		rule('gray06', ['punctuation.definition.tag.begin', 'punctuation.definition.tag.end'], 'normal'),
		rule('cyan', ['entity.name.tag.html', 'entity.name.tag.js']),
		rule('blue', ['entity.other.attribute-name.html', 'entity.other.attribute-name.js'], 'italic'),
	],
};
