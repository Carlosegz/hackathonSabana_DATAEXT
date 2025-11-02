module.exports = {
	root: true,
	env: {
		browser: true,
		es2022: true
	},
	extends: [
		'eslint:recommended',
		'plugin:@typescript-eslint/recommended',
		'plugin:@typescript-eslint/recommended-requiring-type-checking',
		'plugin:react/recommended',
		'plugin:react/jsx-runtime',
		'plugin:react-hooks/recommended',
		'prettier'
	],
	parser: '@typescript-eslint/parser',
	parserOptions: {
		ecmaVersion: 'latest',
		sourceType: 'module',
		project: ['./tsconfig.json', './tsconfig.node.json'],
		tsconfigRootDir: __dirname
	},
	plugins: ['@typescript-eslint', 'react', 'react-hooks'],
	rules: {
		'react/react-in-jsx-scope': 'off',
		'@typescript-eslint/consistent-type-imports': 'warn'
		},
		settings: {
			react: {
				version: 'detect'
			}
		}
};
