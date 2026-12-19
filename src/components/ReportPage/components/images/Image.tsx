import clsx from 'clsx'
import React from 'react'
import { SceneImage } from '~/components/ScenesPage/SceneImage/SceneImage'
import { Subtitle } from './Subtitle'

type Props = {
  subtitle?: string | React.ReactNode
  /** @desc A SceneID. If given, we add a SceneImage. Otherwise the SceneImage should be provided via `children` */
  source?: string
  chart?: React.ReactNode
  children?: React.ReactNode
}

export const Image = ({ source, subtitle, chart, children }: Props) => {
  const image = source && <SceneImage sceneId={source} alt="" lazy className="mt-0 mb-1" />

  return (
    <figure className={clsx({ relative: chart }, 'my-2')}>
      {image}
      {children}
      {chart && <div className="absolute top-3 right-3">{chart}</div>}
      {subtitle && <Subtitle>{subtitle}</Subtitle>}
    </figure>
  )
}
