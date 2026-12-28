import ts from 'typescript-eslint'
import hooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['**/dist/**', '**/coverage/**', '**/.vite/**', '**/generated/**', '**/artifacts/**'] },
  {
    files: ['**/*.{js,mjs,jsx,ts,tsx}'],
    languageOptions: { parser: ts.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'react-hooks': hooks, '@typescript-eslint': ts.plugin },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      'no-unreachable': 'error',
      'no-constant-condition': 'error',
    },
  },
]
