import { scenesPrimary } from 'virtual:scenes-primary'
import { LayoutScenes } from '~/components/Layout'
import { NuqsClientRoot } from '~/components/NuqsClientRoot'
import { ScenesPage } from '~/components/ScenesPage'
import { useInitExperiment } from '~/components/ScenesPage/store'
import type { SiteLocation } from '~/lib/site-location'

type Props = {
  location: SiteLocation
}

export const HauptstrassenIndexRoute = ({ location }: Props) => {
  useInitExperiment('primary')

  return (
    <NuqsClientRoot>
      <LayoutScenes location={location}>
        <ScenesPage scenes={scenesPrimary} />
      </LayoutScenes>
    </NuqsClientRoot>
  )
}
