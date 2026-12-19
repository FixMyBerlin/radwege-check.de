import { scenesSecondary } from 'virtual:scenes-secondary'
import { ScenesExportPage } from '~/components/ScenesExportPage'
import { useInitExperiment } from '~/components/ScenesPage/store'

export const NebenstrassenExportRoute = () => {
  useInitExperiment('secondary')

  return <ScenesExportPage experimentTextKey="secondary" scenes={scenesSecondary} />
}
