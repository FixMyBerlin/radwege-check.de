import { scenesPrimary } from 'virtual:scenes-primary'
import { LayoutScenes } from '~/components/Layout'
import { NuqsClientRoot } from '~/components/NuqsClientRoot'
import { ScenesPage } from '~/components/ScenesPage'
import { useInitExperiment } from '~/components/ScenesPage/store'

export const HauptstrassenIndexRoute = () => {
  useInitExperiment('primary')

  return (
    <NuqsClientRoot>
      <LayoutScenes>
        <ScenesPage scenes={scenesPrimary} />
      </LayoutScenes>
    </NuqsClientRoot>
  )
}
