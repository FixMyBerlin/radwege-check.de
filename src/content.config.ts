import { file } from 'astro/loaders'
import { z } from 'astro/zod'
import { defineCollection } from 'astro:content'
import { parseScenesCsv } from './lib/scenes-csv'

const sceneRowSchema = z
  .object({
    id: z.string(),
    sceneId: z.string(),
    path: z.string(),
  })
  .passthrough()

const scenesPrimary = defineCollection({
  loader: file('src/scenes/scenes_primary.csv', {
    parser: (text) => parseScenesCsv(text, 'primary'),
  }),
  schema: sceneRowSchema,
})

const scenesSecondary = defineCollection({
  loader: file('src/scenes/scenes_secondary.csv', {
    parser: (text) => parseScenesCsv(text, 'secondary'),
  }),
  schema: sceneRowSchema,
})

export const collections = { scenesPrimary, scenesSecondary }
