// Build-time only, so server HTML and first client render agree (no hydration mismatch).
export const isDev = Boolean(import.meta.env?.DEV)

// Production *build* (also Netlify previews). Gates the dev-only data consistency checks.
export const isProduction = Boolean(import.meta.env?.PROD)

/** Debug logging for filters / titles — off in Vitest (`MODE === 'test'`). */
export const allowVerboseDebug = import.meta.env?.MODE === 'test' ? false : isDev
