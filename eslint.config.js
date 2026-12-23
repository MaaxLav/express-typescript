import js from '@eslint/js';
import prettier from 'eslint-config-prettier/flat';
import tseslint from 'typescript-eslint';

export default [
	{ ignores: ['dist/**'] },
	js.configs.recommended,
	...tseslint.configs.recommended,
	prettier,
	{
		rules: {
			semi: ['error', 'always'],
			quotes: ['error', 'single'],
		},
	},
];
