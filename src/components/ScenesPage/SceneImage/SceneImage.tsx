import clsx from 'clsx'
import React from 'react'
import { sceneImageUrl } from './sceneImageUrl'

type Props = {
  sceneId: string
  className?: string
  alt?: string
  lazy?: boolean
  /** For the image that is the page's largest contentful paint (LCP). */
  priority?: boolean
}

// Files are stored at https://s3.console.aws.amazon.com/s3/buckets/fmb-aws-bucket?region=eu-central-1&prefix=KatasterKI/scenes/&showversions=false
// All scene images are 1240×930 px. width/height only set the aspect ratio (no layout shift); CSS sets the size.
export const SceneImage = ({ sceneId, className, alt, lazy, priority }: Props) => {
  return (
    <img
      src={sceneImageUrl(sceneId)}
      alt={alt || 'Illustration der bewerteten Szene.'}
      width={1240}
      height={930}
      className={clsx(className)}
      decoding="async"
      // Set for images "below the fold" to optimize performance. More at https://web.dev/lcp-lazy-loading/
      loading={lazy ? 'lazy' : undefined}
      fetchPriority={priority ? 'high' : undefined}
    />
  )
}
