import { scenesPrimary } from 'virtual:scenes-primary'
import { ScenesExportPage } from '~/components/ScenesExportPage'
import { useInitExperiment } from '~/components/ScenesPage/store'

export const HauptstrassenExportRoute = () => {
  useInitExperiment('primary')

  return <ScenesExportPage experimentTextKey="primary" scenes={scenesPrimary} />
}
