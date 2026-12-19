import { scenesSecondary } from 'virtual:scenes-secondary'
import { ScenesAllPage } from '~/components/ScenesAllPage'
import { useInitExperiment } from '~/components/ScenesPage/store'

export const NebenstrassenAlleRoute = () => {
  useInitExperiment('secondary')

  return <ScenesAllPage scenes={scenesSecondary} sceneKind="secondary" />
}
