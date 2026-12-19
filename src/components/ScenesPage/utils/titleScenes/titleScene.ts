import { titlePrimaryScene, titleSecondaryScene } from '.'
import type { ExperimentTextKey } from '../../store'
import { ScenePrimaryProps, SceneSecondaryProps } from '../../types'
import { OptionalOptionProps } from './types'

export const titleScene = (
  scene: ScenePrimaryProps | SceneSecondaryProps,
  // `experimentTextKey` is accepted for older call sites; the scene's fields decide the title.
  { includeId }: OptionalOptionProps & { experimentTextKey?: NonNullable<ExperimentTextKey> } = {
    includeId: false,
  },
) => {
  return 'bicycleLaneSurface' in scene
    ? titlePrimaryScene(scene, { includeId })
    : titleSecondaryScene(scene, { includeId })
}
