import { useReducedMotion } from 'motion/react'
import { UI_SPRING } from './spring.const'

const hidden = { opacity: 0, scale: 0.96, y: -4 }
const shown = { opacity: 1, scale: 1, y: 0 }

/**
 * Shared enter/exit animations for dropdowns, popovers and dialogs. Spread a preset on a
 * `motion.*` element inside `<AnimatePresence>`. With "reduce motion" only the opacity fades.
 */
export const useMotionPresets = () => {
  const reducedMotion = useReducedMotion()
  const transition = reducedMotion ? { duration: 0.1 } : UI_SPRING

  /** Dropdown menus and popover panels: fade, scale and a small slide from the button. */
  const panel = {
    initial: reducedMotion ? { opacity: 0 } : hidden,
    animate: shown,
    exit: reducedMotion ? { opacity: 0 } : hidden,
    transition,
  }

  /** Dialog panels: like `panel`, but rising from below. */
  const dialog = {
    initial: reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 },
    animate: shown,
    exit: reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 },
    transition,
  }

  /** Dimmed background behind dialogs. */
  const backdrop = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: reducedMotion ? 0.1 : 0.2 },
  }

  return { panel, dialog, backdrop }
}
