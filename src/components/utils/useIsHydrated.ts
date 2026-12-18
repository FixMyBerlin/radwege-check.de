import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * `false` during SSR and the hydration render, `true` afterwards.
 * Use it before reading browser-only state (window, navigator) in render,
 * so the first client render matches the server HTML.
 */
export const useIsHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
