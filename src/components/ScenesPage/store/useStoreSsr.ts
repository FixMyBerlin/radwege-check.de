import { useSyncExternalStore } from 'react'
import type { StoreApi } from 'zustand'

/**
 * Like Zustand's `useStore`, but server render and hydration read the *current* store state.
 *
 * Zustand's own hook renders the server HTML from the store's initial state, so values that
 * `useInitExperiment` sets during render would be missing from the static HTML.
 * The selector must return a value from the state (no new objects), like with `useStore`.
 */
export const useStoreSsr = <S, U>(store: StoreApi<S>, selector: (state: S) => U) => {
  const getSnapshot = () => selector(store.getState())
  return useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot)
}
