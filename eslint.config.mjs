import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

const eslintConfig = [
	...nextCoreWebVitals,
	...nextTypescript,
	prettier,
	{
		rules: {
			'@typescript-eslint/no-unused-vars': 'error',
			'@typescript-eslint/no-explicit-any': 'error',
		},
	},
	{
		ignores: ['.next/**', 'node_modules/**', 'out/**', 'next-env.d.ts'],
	},
]

export default eslintConfig
