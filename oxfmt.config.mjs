import { defineConfig } from 'oxfmt'

// FMC default (tech-stack skill). ignorePatterns: keep in sync with oxlint.config.mjs.
export default defineConfig({
  useTabs: false,
  tabWidth: 2,
  printWidth: 100,
  singleQuote: true,
  jsxSingleQuote: false,
  quoteProps: 'as-needed',
  trailingComma: 'all',
  semi: false,
  arrowParens: 'always',
  bracketSameLine: false,
  bracketSpacing: true,
  endOfLine: 'lf',
  sortImports: {
    newlinesBetween: false,
  },
  sortTailwindcss: {
    stylesheet: 'src/styles/global.css',
    functions: ['twMerge', 'twJoin', 'clsx'],
  },
  sortPackageJson: true,
  ignorePatterns: [
    '.agents/**',
    '.astro/**',
    '.claude/**',
    '.cursor/**',
    '.netlify/**',
    'dist/**',
    'bun.lock',
    'src/scenes/**',
    '_dataSource/**',
    '_itdk_social_sharing_image_generator/**',
  ],
})
