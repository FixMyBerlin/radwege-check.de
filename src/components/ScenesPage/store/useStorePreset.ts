import { create } from 'zustand'
import type { PresetsScenes } from '../constants'
import { useStoreSsr } from './useStoreSsr'

/** A key of `presets`, `'custom'` for a hand-made filter, or `null`. */
type StorePresetKey = null | string

type PresetState = {
  presets: PresetsScenes
  currentPresetKey: StorePresetKey
}

type PresetActions = {
  setPresets: (presets: PresetsScenes) => void
  setCurrentPresetKey: (newKey: StorePresetKey) => void
}

type StorePreset = PresetState & { actions: PresetActions }

const presetStore = create<StorePreset>((set) => ({
  presets: {},
  currentPresetKey: null,
  actions: {
    setPresets: (presets) => set({ presets }),
    setCurrentPresetKey: (currentPresetKey) => set({ currentPresetKey }),
  },
}))

export const usePresetPresets = () => useStoreSsr(presetStore, (s) => s.presets)

export const usePresetCurrentKey = () => useStoreSsr(presetStore, (s) => s.currentPresetKey)

export const usePresetActions = () => useStoreSsr(presetStore, (s) => s.actions)

export const getPresetActions = () => presetStore.getState().actions
