import { readFileSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { cleanupCsvData } from '../components/ScenesPage/utils/cleanupCsvData'
import type { SceneKind } from './scene-path'
import { parseScenesCsv, pickSceneFields } from './scenes-csv'

// One module per dataset, so the Nebenstraßen pages do not download the 1,700 Hauptstraßen scenes.
const virtualIds: Record<string, SceneKind> = {
  'virtual:scenes-primary': 'primary',
  'virtual:scenes-secondary': 'secondary',
}

/**
 * `import { scenesPrimary } from 'virtual:scenes-primary'` (and `scenesSecondary` from `virtual:scenes-secondary`)
 *
 * Build-time parsed and cleaned scene data for React islands. Bundled as a hashed, cacheable chunk
 * instead of serializing the scenes into the HTML props of every page.
 */
export function scenesDataPlugin(srcDir: string): Plugin {
  const files: Record<SceneKind, string> = {
    primary: path.join(srcDir, 'scenes/scenes_primary.csv'),
    secondary: path.join(srcDir, 'scenes/scenes_secondary.csv'),
  }
  const load = (kind: SceneKind) =>
    cleanupCsvData(
      parseScenesCsv(readFileSync(files[kind], 'utf8'), kind).map((row) =>
        pickSceneFields(row, kind),
      ),
    )

  return {
    name: 'radwege-check:scenes',
    resolveId(id) {
      if (id in virtualIds) return `\0${id}`
    },
    load(id) {
      const kind = id.startsWith('\0') ? virtualIds[id.slice(1)] : undefined
      if (!kind) return
      this.addWatchFile(files[kind])
      const exportName = kind === 'primary' ? 'scenesPrimary' : 'scenesSecondary'
      // JSON.parse of a string literal parses faster than the same data as a JS object literal.
      return `export const ${exportName} = JSON.parse(${JSON.stringify(JSON.stringify(load(kind)))})`
    },
  }
}
