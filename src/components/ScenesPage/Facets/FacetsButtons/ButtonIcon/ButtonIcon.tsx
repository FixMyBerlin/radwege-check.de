import React from 'react'
import { useExperimentAggregationConfig } from '~/components/ScenesPage/store'
import { Tooltip } from '~/components/Tooltip/Tooltip'
import { isDev } from '~/components/utils'
import { ResultBucketProps } from '../../../types'
import { HandleSingleChoice } from '../ButtonSingleChoice'
import { useResults } from '../ButtonSingleChoice/useResults'
import { Icons } from './Icons'
import { buttonIconClassNames } from './utils'

type Props = {
  aggregationKey: string
  bucket: ResultBucketProps
  handleClick: HandleSingleChoice
  paginationTotal: number
}

export const ButtonIcon = ({ aggregationKey, bucket, handleClick, paginationTotal }: Props) => {
  const aggregationConfig = useExperimentAggregationConfig()

  const { resultFuture, uiSelected, uiCanpress } = useResults({
    total: paginationTotal,
    bucketCount: bucket?.doc_count,
    bucketSelected: bucket?.selected,
  })

  const { buttonClasses, iconClasses } = buttonIconClassNames({
    uiSelected,
    uiCanpress,
  })

  const tooltipText = [
    aggregationConfig[aggregationKey].buckets[bucket.key],
    resultFuture === 0
      ? 'Auswahl würde 0 Ergebnisse zeigen.'
      : `Ergebnisse ${resultFuture ?? 'todo'}`,
    isDev &&
      JSON.stringify({
        resultFuture,
        uiSelected,
        uiCanpress,
        total: paginationTotal,
        bucketCount: bucket?.doc_count,
        bucketSelected: bucket?.selected,
      }),
  ]
    .filter(Boolean)
    .join('\n')

  return (
    // Wrapper: a disabled button fires no mouse events, but the hint matters most then.
    <Tooltip as="span" text={tooltipText} key={bucket.key}>
      <button
        type="button"
        className={buttonClasses}
        onClick={() =>
          handleClick({
            aggregationKey,
            selectedBucketKey: bucket.key,
          })
        }
        disabled={!uiCanpress}
        aria-label={String(
          aggregationConfig[aggregationKey].buckets[bucket.key] ?? bucket.key,
        ).replace(/<[^>]*>/g, '')}
      >
        <Icons forValue={bucket.key} className={iconClasses} />
      </button>
    </Tooltip>
  )
}
