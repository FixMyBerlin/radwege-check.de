import { InformationCircleIcon } from '@heroicons/react/24/solid'
import clsx from 'clsx'
import React from 'react'
import { TranslationMissing } from '~/components/TextHelper'
import { useTooltip } from '~/components/Tooltip/Tooltip'
import { formatMeter, isDev } from '~/components/utils'
import { AggregationConfig } from '../../constants'
import { Icons } from '../../Facets/FacetsButtons'
import { ScenePrimaryProps, SceneSecondaryProps } from '../../types'
import { laneWidthCalculationText } from './utils'

type Props = {
  keyName: string
  bucketActive: boolean
  scene: ScenePrimaryProps | SceneSecondaryProps
  groupEndIndicator: boolean
  showIcon: boolean
  showHover?: boolean
  aggregationConfig: AggregationConfig
}

export const ResultCell = ({
  keyName,
  bucketActive,
  scene,
  groupEndIndicator,
  showIcon,
  showHover = true,
  aggregationConfig,
}: Props) => {
  const titleTranslation = aggregationConfig[keyName]?.resultTitle ||
    aggregationConfig[keyName]?.title || <TranslationMissing value={keyName} />

  const bucketTranslation =
    aggregationConfig[keyName]?.resultBuckets?.[scene[keyName]] ||
    aggregationConfig[keyName]?.buckets[scene[keyName]] ||
    '-'

  // If cell is a number cell (and > 0), show the number next to the text
  const showAdditionalNumber =
    scene[`${keyName}Number`] !== undefined &&
    scene[`${keyName}Number`] !== 0 &&
    !Number.isNaN(scene[`${keyName}Number`])

  const filterTooltip = useTooltip(
    bucketActive ? 'Für diese Gruppe ist ein Filter aktiv.' : undefined,
  )
  const laneWidthTooltip = useTooltip(
    keyName === 'bicycleLaneWidth' ? laneWidthCalculationText(scene) : undefined,
  )

  return (
    <section
      title={isDev ? `${keyName}: ${scene[keyName]}` : ''}
      className={clsx(
        'break-before-avoid border-b py-2 lg:py-3.5 print:py-1',
        { 'hover:bg-stone-50': showHover },
        groupEndIndicator
          ? 'border-dashed border-stone-300 print:border-dotted print:border-stone-200'
          : 'border-dotted border-stone-200',
      )}
    >
      <h3 className="mb-0.5 flex items-center justify-between text-xxs font-semibold">
        {titleTranslation}
        {bucketActive && (
          <>
            {' '}
            <span
              className="font-xl mr-1 inline-flex h-2 w-2 cursor-help content-center items-center rounded-full bg-yellow-200 text-yellow-200 print:hidden"
              {...filterTooltip.referenceProps}
            >
              ・{filterTooltip.tooltip}
            </span>
          </>
        )}
      </h3>

      <p className="relative w-full leading-tight text-neutral-800">
        <span dangerouslySetInnerHTML={{ __html: bucketTranslation }} />

        {showAdditionalNumber && (
          <span className="ml-0.5 font-light text-neutral-500">
            {' '}
            {formatMeter(scene[`${keyName}Number`], {})}
          </span>
        )}

        {/* If cell is 'bicycleLaneWidth', then show the usable with as well */}
        {keyName === 'bicycleLaneWidth' &&
          'bicycleLaneWidthWithoutBufferAndDooringZoneNumber' in scene &&
          (scene.bicycleLaneWidthWithoutBufferAndDooringZoneNumber > 0 ? (
            <span
              className="group flex cursor-help justify-between"
              {...laneWidthTooltip.referenceProps}
            >
              {laneWidthTooltip.tooltip}
              <span>
                Nutzbare Breite:{' '}
                <span className="ml-0.5 font-light text-neutral-500">
                  {formatMeter(scene.bicycleLaneWidthWithoutBufferAndDooringZoneNumber, {})}
                </span>
              </span>
              <InformationCircleIcon className="h-5 w-5 text-gray-200 group-hover:text-gray-600 print:hidden" />
            </span>
          ) : (
            <span className="block">&nbsp;</span>
          ))}

        {showIcon && scene[keyName] !== 'none' && (
          <span className="absolute top-0 right-1 text-xxs">
            <Icons forValue={scene[keyName]} className="scale-75" />
          </span>
        )}
      </p>
    </section>
  )
}
