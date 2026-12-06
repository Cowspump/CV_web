import tseslint from 'typescript-eslint'
import hooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['dist/**', '.taste-skill/**', 'src/shaders/**', 'public/landing-pages/**', 'playwright-report/**', 'test-results/**', '.idea/**', '.venv/**'] },
  ...tseslint.configs.recommended,
  { files: ['**/*.tsx'], plugins: { 'react-hooks': hooks }, rules: {
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'error',
  } },
]
