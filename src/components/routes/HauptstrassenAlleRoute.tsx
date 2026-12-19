import { scenesPrimary } from 'virtual:scenes-primary'
import { ScenesAllPage } from '~/components/ScenesAllPage'
import { useInitExperiment } from '~/components/ScenesPage/store'

export const HauptstrassenAlleRoute = () => {
  useInitExperiment('primary')

  return <ScenesAllPage scenes={scenesPrimary} sceneKind="primary" />
}
