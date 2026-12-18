import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import { searchForWorkspaceRoot } from 'vite'
import { scenesDataPlugin } from './src/lib/vite-plugin-scenes'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const srcDir = path.join(__dirname, 'src')

// https://astro.build/config
// Pages with `noindex: true` in src/pages stay out of the sitemap.
const noindexPaths = new Set([
  '/404/',
  '/datenschutz/',
  '/kontakt/',
  '/open-data/',
  '/presse/',
  '/vergleichen/',
  '/hauptstrassen/alle/',
  '/hauptstrassen/export/',
  '/nebenstrassen/alle/',
  '/nebenstrassen/export/',
])

export default defineConfig({
  site: 'https://radwege-check.de',
  // Default Astro behavior: match both `/path` and `/path/` (production bookmarks use trailing slash).
  // `never` breaks legacy URLs like `/hauptstrassen/?filter=…` in dev/preview with a 404.
  trailingSlash: 'ignore',
  integrations: [
    // React Compiler via oxc-transform-react (peer of @astrojs/react / @vitejs/plugin-react), not Babel.
    react({ compiler: true }),
    sitemap({
      filter: (page) => !noindexPaths.has(new URL(page).pathname),
      namespaces: {
        news: false,
        video: false,
        xhtml: false,
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss(), scenesDataPlugin(srcDir)],
    server: {
      fs: {
        // Bun globalStore (bunfig.toml) links packages from ~/.bun/install/cache/links — extend, don't replace, the defaults.
        allow: [
          searchForWorkspaceRoot(process.cwd()),
          path.join(os.homedir(), '.bun/install/cache/links'),
        ],
      },
    },
    resolve: {
      alias: {
        '~': srcDir,
      },
    },
    build: {
      // virtual:scenes-primary (1,700 scenes, ~1.8 MB raw / ~0.1 MB gzip) is an intentionally large, cached chunk.
      chunkSizeWarningLimit: 2000,
    },
    ssr: {
      // Bundle nuqs for SSR so its adapter resolves the same React instance as the islands.
      noExternal: ['nuqs'],
    },
  },
})
