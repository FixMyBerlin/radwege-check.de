import { Popover as HeadlessUiPopover } from '@headlessui/react'
import { AnimatePresence, motion } from 'motion/react'
import React from 'react'
import { useMotionPresets } from '~/components/motion/useMotionPresets'

type Props = {
  buttonText: React.ReactNode | string
  children: React.ReactNode
}

export const Popover = ({ buttonText, children }: Props) => {
  const { panel } = useMotionPresets()

  return (
    <HeadlessUiPopover className="relative z-10">
      {({ open }) => (
        <>
          <HeadlessUiPopover.Button>{buttonText}</HeadlessUiPopover.Button>

          {/* AnimatePresence keeps the panel mounted until the nested motion.div has faded out. */}
          <AnimatePresence>
            {open && (
              <HeadlessUiPopover.Panel
                static
                anchor="bottom end"
                className="z-10 focus:outline-none"
              >
                <motion.div
                  {...panel}
                  className="w-96 origin-top-right rounded-md border border-neutral-400 bg-neutral-700 p-4 text-white shadow-lg ring-1 ring-black/5"
                >
                  {children}
                </motion.div>
              </HeadlessUiPopover.Panel>
            )}
          </AnimatePresence>
        </>
      )}
    </HeadlessUiPopover>
  )
}
