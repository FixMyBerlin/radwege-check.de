import { scenesSecondary } from 'virtual:scenes-secondary'
import { LayoutScenes } from '~/components/Layout'
import { NuqsClientRoot } from '~/components/NuqsClientRoot'
import { ScenesPage } from '~/components/ScenesPage'
import { useInitExperiment } from '~/components/ScenesPage/store'
import type { SiteLocation } from '~/lib/site-location'

type Props = {
  location: SiteLocation
}

export const NebenstrassenIndexRoute = ({ location }: Props) => {
  useInitExperiment('secondary')

  return (
    <NuqsClientRoot>
      <LayoutScenes location={location}>
        <ScenesPage scenes={scenesSecondary} />
      </LayoutScenes>
    </NuqsClientRoot>
  )
}
