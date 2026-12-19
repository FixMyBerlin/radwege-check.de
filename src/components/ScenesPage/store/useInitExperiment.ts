import { useState } from 'react'
import {
  aggregationConfigPrimary,
  aggregationConfigSecondary,
  itemJsConfigPrimary,
  itemJsConfigSecondary,
  presetsScenesPrimary,
  presetsScenesSecondary,
} from '../constants'
import { getExperimentDataActions } from './useStoreExperimentData'
import { getPresetActions } from './useStorePreset'

const experiments = {
  primary: {
    itemJsConfig: itemJsConfigPrimary,
    aggregationConfig: aggregationConfigPrimary,
    presets: presetsScenesPrimary,
  },
  secondary: {
    itemJsConfig: itemJsConfigSecondary,
    aggregationConfig: aggregationConfigSecondary,
    presets: presetsScenesSecondary,
  },
} as const

/**
 * Put the configs of one experiment (Hauptstraßen = primary, Nebenstraßen = secondary) into the stores.
 *
 * Call it at the top of a route component. It runs once, synchronously, before the children render
 * (lazy `useState` initializer) — on the server too. An effect would run too late: the server HTML
 * would miss titles and filters, and the first client render would not match it.
 */
export const useInitExperiment = (kind: keyof typeof experiments) => {
  useState(() => {
    const { itemJsConfig, aggregationConfig, presets } = experiments[kind]
    const experimentData = getExperimentDataActions()
    experimentData.setItemJsConfig(itemJsConfig)
    experimentData.setAggregationConfig(aggregationConfig)
    experimentData.setExperimentTextKey(kind)
    getPresetActions().setPresets(presets)
    return kind
  })
}
