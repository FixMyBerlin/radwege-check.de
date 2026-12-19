/**
 * Tooltip for information we show on purpose (explanations, calculations, result counts).
 * Ported from tilda-geo (`app/src/components/shared/Tooltip/Tooltip.tsx`): Floating UI for
 * position and interaction, Motion for the enter/exit animation.
 * Not for accessible names of icon buttons: use `aria-label` there.
 */
import {
  autoUpdate,
  flip,
  FloatingPortal,
  offset,
  safePolygon,
  shift,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useRole,
} from '@floating-ui/react'
import clsx from 'clsx'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type React from 'react'
import { useState } from 'react'
import { UI_SPRING } from '~/components/motion/spring.const'

type Placement = 'top' | 'bottom' | 'left' | 'right'

/**
 * Tooltip behaviour for an existing element (e.g. a facet `<label>` in a grid, where a wrapper
 * would break the layout): spread `referenceProps` on the trigger and render `tooltip` anywhere
 * inside it (it is portaled to `<body>`).
 */
export const useTooltip = (
  text: string | null | undefined,
  preferredPlacement: Placement = 'top',
) => {
  const [open, setOpen] = useState(false)
  const reducedMotion = useReducedMotion()

  // `transform: false` keeps position on top/left so Motion can own transform (scale/offset).
  const { refs, floatingStyles, context, placement, isPositioned } = useFloating({
    open: open && Boolean(text),
    onOpenChange: setOpen,
    placement: preferredPlacement,
    transform: false,
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), flip({ padding: 8 }), shift({ padding: 8 })],
  })

  // safePolygon keeps the tooltip open while the pointer crosses the gap to the panel
  // (needed for multi-line copy users may want to read).
  const hover = useHover(context, {
    move: false,
    delay: { open: 50, close: 0 },
    handleClose: safePolygon(),
  })
  // React `onFocus` uses focusin, so focusing a wrapped input still opens the tooltip.
  const focus = useFocus(context)
  const dismiss = useDismiss(context)
  const role = useRole(context, { role: 'tooltip' })
  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, dismiss, role])

  const side = placement.split('-')[0]
  const enterOffset =
    side === 'bottom'
      ? { y: -4 }
      : side === 'left'
        ? { x: 4 }
        : side === 'right'
          ? { x: -4 }
          : { y: 4 }

  const tooltip = (
    <FloatingPortal>
      <AnimatePresence>
        {open && text && (
          <motion.div
            // Mount while open so Floating UI can measure; animate only after
            // `isPositioned` so Motion does not play from (0, 0).
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, ...enterOffset }}
            animate={
              isPositioned
                ? { opacity: 1, scale: 1, x: 0, y: 0 }
                : { opacity: 0, scale: 0.96, ...enterOffset }
            }
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, ...enterOffset }}
            transition={reducedMotion ? { duration: 0 } : UI_SPRING}
            className="z-50 w-max max-w-80 rounded bg-gray-900/90 p-2 text-xs font-normal whitespace-pre-line text-white shadow-md select-none print:hidden"
            {...getFloatingProps({ ref: refs.setFloating, style: floatingStyles })}
          >
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </FloatingPortal>
  )

  return { referenceProps: getReferenceProps({ ref: refs.setReference }), tooltip }
}

type Props = {
  /** Tooltip content; line breaks (`\n`) are kept. Empty text shows no tooltip. */
  text: string | null | undefined
  className?: string
  /** Floating UI placement; defaults to top. */
  placement?: Placement
  /** `span` when the trigger sits inside phrasing content (e.g. a `<p>` or `<button>`). */
  as?: 'div' | 'span'
  children: React.ReactNode
}

export const Tooltip = ({ text, children, className, placement, as: Wrapper = 'div' }: Props) => {
  const { referenceProps, tooltip } = useTooltip(text, placement)

  return (
    <Wrapper className={clsx(Wrapper === 'span' && 'inline-flex', className)} {...referenceProps}>
      {children}
      {tooltip}
    </Wrapper>
  )
}
