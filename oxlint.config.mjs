import { defineConfig } from 'oxlint'

// FMC default (tech-stack skill). ignorePatterns: keep in sync with oxfmt.config.mjs.
export default defineConfig({
  plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'react'],
  options: { typeAware: true },
  ignorePatterns: [
    '.agents/**',
    '.astro/**',
    '.claude/**',
    '.cursor/**',
    '.netlify/**',
    'dist/**',
    '_dataSource/**',
    '_itdk_social_sharing_image_generator/**',
  ],
  rules: {
    'typescript/switch-exhaustiveness-check': 'error',
    'react/unsupported-syntax': 'error',
    // Needs `strictNullChecks`, which tsconfig.json does not enable yet.
    'typescript/no-useless-default-assignment': 'off',
    'eslint/no-unused-vars': [
      'warn',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        destructuredArrayIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      },
    ],
  },
  overrides: [
    {
      files: ['**/*.test.ts', '**/*.test.tsx'],
      rules: {
        'typescript/no-non-null-assertion': 'off',
        'react/rules-of-hooks': 'off',
      },
    },
  ],
})
