import React from 'react'
import { useTooltip } from '~/components/Tooltip/Tooltip'
import { formatPercent } from '~/components/utils'
import { ScenePrimaryProps } from '../../../types'
import { barColor, barTitle } from '../utils'

const keys = ['vote0Unsafe', 'vote1RatherUnsafe', 'vote2Save', 'vote3VerySave'] as const

type Props = Pick<
  ScenePrimaryProps,
  'vote0Unsafe' | 'vote1RatherUnsafe' | 'vote2Save' | 'vote3VerySave'
>

export const BarChart = ({ vote0Unsafe, vote1RatherUnsafe, vote2Save, vote3VerySave }: Props) => {
  const voteValues = {
    vote0Unsafe,
    vote1RatherUnsafe,
    vote2Save,
    vote3VerySave,
  }
  // We need to sum, otherwise a vote of 0 will break the chart.
  // We only want to guard against empty charts.
  if (!(vote0Unsafe + vote1RatherUnsafe + vote2Save + vote3VerySave)) return null

  return (
    <div className="flex h-full w-full flex-col">
      {keys.map((key) => (
        <BarSegment
          key={key}
          text={`${barTitle[key]}: ${formatPercent(voteValues[key], {})}`}
          height={voteValues[key]}
          color={barColor[key]}
        />
      ))}
    </div>
  )
}

const BarSegment = ({ text, height, color }: { text: string; height: number; color: string }) => {
  const { referenceProps, tooltip } = useTooltip(text, 'right')

  return (
    <div
      style={{ height: `${height}%`, backgroundColor: color }}
      className="w-full"
      {...referenceProps}
    >
      {tooltip}
    </div>
  )
}
