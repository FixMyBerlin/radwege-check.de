export type SceneKind = 'primary' | 'secondary'

/**
 * URL slug of a scene, e.g. `CP_C_10` → `cp-c-10`.
 * Matches the slugs Gatsby generated (`gatsbyPath`), so existing links and bookmarks keep working.
 */
export const sceneSlug = (sceneId: string) => sceneId.toLowerCase().replaceAll('_', '-')

const sceneBasePath = (kind: SceneKind) =>
  kind === 'primary' ? '/hauptstrassen' : '/nebenstrassen'

/** Canonical scene URL with trailing slash, as on the Gatsby site. */
export const scenePath = (kind: SceneKind, sceneId: string) =>
  `${sceneBasePath(kind)}/${sceneSlug(sceneId)}/`
