/**
 * Netlify deploy previews and branch deploys stay out of search indexes.
 * Build time only (Astro frontmatter); `CONTEXT` is set by Netlify.
 * @see https://docs.netlify.com/configure-builds/environment-variables/#build-metadata
 */
export function netlifyNonProductionNoindex(): boolean {
  if (import.meta.env.DEV) return true
  const { NETLIFY, CONTEXT } = process.env
  return NETLIFY === 'true' && CONTEXT !== undefined && CONTEXT !== 'production'
}
