import { create } from 'zustand'
import type { AggregationConfig } from '../constants'
import { useStoreSsr } from './useStoreSsr'

export type ExperimentTextKey = null | 'primary' | 'secondary'

type ExperimentDataState = {
  // ItemsJS ships no types; the configs live in ../constants/itemJsConfig*.const.ts
  itemJsConfig: null | Record<string, unknown>
  aggregationConfig: null | AggregationConfig
  experimentTextKey: ExperimentTextKey
}

type ExperimentDataActions = {
  setItemJsConfig: (config: Record<string, unknown>) => void
  setAggregationConfig: (config: AggregationConfig) => void
  setExperimentTextKey: (input: ExperimentTextKey) => void
}

type StoreExperimentData = ExperimentDataState & { actions: ExperimentDataActions }

const experimentDataStore = create<StoreExperimentData>((set) => ({
  itemJsConfig: null,
  aggregationConfig: null,
  experimentTextKey: null,
  actions: {
    setItemJsConfig: (itemJsConfig) => set({ itemJsConfig }),
    setAggregationConfig: (aggregationConfig) => set({ aggregationConfig }),
    setExperimentTextKey: (experimentTextKey) => set({ experimentTextKey }),
  },
}))

export const useExperimentItemJsConfig = () =>
  useStoreSsr(experimentDataStore, (s) => s.itemJsConfig)

export const useExperimentAggregationConfig = () =>
  useStoreSsr(experimentDataStore, (s) => s.aggregationConfig)

export const useExperimentTextKeyState = () =>
  useStoreSsr(experimentDataStore, (s) => s.experimentTextKey)

/** Non-React reads (e.g. title helpers, dev checks, route bootstrapping). */
export const getExperimentDataState = () => experimentDataStore.getState()

export const getExperimentDataActions = () => experimentDataStore.getState().actions
