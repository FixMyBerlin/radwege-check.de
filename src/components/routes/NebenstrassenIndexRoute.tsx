import { scenesSecondary } from 'virtual:scenes-secondary'
import { LayoutScenes } from '~/components/Layout'
import { NuqsClientRoot } from '~/components/NuqsClientRoot'
import { ScenesPage } from '~/components/ScenesPage'
import { useInitExperiment } from '~/components/ScenesPage/store'

export const NebenstrassenIndexRoute = () => {
  useInitExperiment('secondary')

  return (
    <NuqsClientRoot>
      <LayoutScenes>
        <ScenesPage scenes={scenesSecondary} />
      </LayoutScenes>
    </NuqsClientRoot>
  )
}
