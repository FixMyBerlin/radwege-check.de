import React, { useEffect, useRef, useState } from 'react'
import { useExperimentAggregationConfig } from '../store'
import { ResultProps, SearchOptionProps } from '../types'
import { ResultColumn } from './ResultColumn'

type Props = {
  results: ResultProps
  searchFilters: SearchOptionProps['filters']
}

export type ShowTableProps = {
  showTable: boolean
  setShowTable: null | ((showTable: boolean) => void) // null if not used
}

export const Results = ({ results, searchFilters }: Props) => {
  const resultItems = results?.data?.items || []
  const resultsRef = useRef<HTMLDivElement>(null)

  const [showTable, setShowTable] = useState(false)

  // We force the scroll position to left-top whenever the results changed.
  // Otherwise users might not notice that results change "left" of what they are looking at.
  const resultSceneIds = resultItems.map((scene) => scene.sceneId).join(',')
  useEffect(
    function scrollToStartOnNewResults() {
      if (!resultSceneIds) return
      resultsRef.current?.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    },
    [resultSceneIds],
  )

  const aggregationConfig = useExperimentAggregationConfig()

  return (
    <div
      ref={resultsRef}
      className="_snap-x-not-y z-0 flex h-full flex-grow flex-row overflow-scroll overscroll-contain"
    >
      {resultItems.map((scene, index) => (
        <ResultColumn
          key={scene.sceneId}
          scene={scene}
          index={index}
          searchFilters={searchFilters}
          showTable={showTable}
          setShowTable={setShowTable}
          aggregationConfig={aggregationConfig}
          allowBookmark
        />
      ))}
    </div>
  )
}
