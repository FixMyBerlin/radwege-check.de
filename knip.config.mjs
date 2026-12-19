// Knip's Astro, Vitest and oxlint plugins find the entry files (pages, content config, configs).
const strict = process.env.KNIP_STRICT === '1'

/** @type {import('knip').KnipConfig} */
export default {
  rules: {
    files: 'error',
    dependencies: 'error',
    devDependencies: 'error',
    unlisted: 'error',
    binaries: 'error',
    exports: strict ? 'error' : 'warn',
    types: strict ? 'error' : 'warn',
    enumMembers: strict ? 'error' : 'warn',
    duplicates: 'warn',
  },
}
