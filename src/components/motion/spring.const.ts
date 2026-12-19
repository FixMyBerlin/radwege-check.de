import type { Transition } from 'motion/react'

/**
 * House-standard spring for UI chrome (same as tilda-geo). Critically damped
 * (damping = 2 * sqrt(stiffness)), so nothing overshoots.
 */
export const UI_SPRING: Transition = { type: 'spring', damping: 36, stiffness: 320 }
