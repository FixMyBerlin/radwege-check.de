/// <reference types="astro/client" />

declare module 'virtual:scenes-primary' {
  import type { ScenePrimaryProps } from '~/components/ScenesPage/types'

  export const scenesPrimary: ScenePrimaryProps[]
}

declare module 'virtual:scenes-secondary' {
  import type { SceneSecondaryProps } from '~/components/ScenesPage/types'

  export const scenesSecondary: SceneSecondaryProps[]
}
