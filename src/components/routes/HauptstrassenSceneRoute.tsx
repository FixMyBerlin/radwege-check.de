import { ScenePage } from '~/components/ScenePage'
import { useInitExperiment } from '~/components/ScenesPage/store'
import type { ScenePrimaryProps } from '~/components/ScenesPage/types'

type Props = {
  scene: ScenePrimaryProps | null
}

export const HauptstrassenSceneRoute = ({ scene }: Props) => {
  useInitExperiment('primary')

  if (!scene) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">404</h1>
          <p className="mt-2 text-gray-600">Scene not found</p>
        </div>
      </div>
    )
  }

  return <ScenePage scene={scene} />
}
