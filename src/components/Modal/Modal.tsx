import { Dialog } from '@headlessui/react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import React, { Fragment, useState } from 'react'
import { useMotionPresets } from '~/components/motion/useMotionPresets'
import { buttonStyles, Link } from '../Link'

type Props = {
  title: string
  titleIcon?: React.ReactNode
  closeButton?: string
  className?: string
  showLegalLine?: boolean
  children: React.ReactNode
}

export const Modal = ({
  title,
  titleIcon,
  closeButton,
  className,
  showLegalLine = true,
  children,
}: Props) => {
  const [open, setOpen] = useState(true)

  const { dialog, backdrop } = useMotionPresets()

  return (
    <AnimatePresence>
      {open && (
        <Dialog static open as="div" className={clsx(className, 'relative z-50')} onClose={setOpen}>
          <motion.div {...backdrop} className="fixed inset-0 z-20 w-screen bg-gray-500/75" />

          <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
            <div className="flex min-h-full items-start justify-center p-4 pt-16 text-center sm:items-center sm:p-0">
              <Dialog.Panel as={Fragment}>
                <motion.div
                  {...dialog}
                  className="relative overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl sm:my-8 sm:w-full sm:max-w-md sm:p-6"
                >
                  <div>
                    {titleIcon && (
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-yellow-200">
                        {titleIcon}
                      </div>
                    )}
                    <div className="mt-3 text-center sm:mt-5">
                      <Dialog.Title
                        as="h1"
                        className="text-3xl leading-6 font-semibold text-gray-900"
                      >
                        {title}
                      </Dialog.Title>
                      <div className="my-5">{children}</div>
                    </div>
                  </div>
                  {closeButton && (
                    <div className="mt-5 sm:mt-6">
                      <button
                        type="button"
                        className={clsx('inline-flex w-full justify-center', buttonStyles)}
                        onClick={() => setOpen(false)}
                      >
                        {closeButton}
                      </button>
                    </div>
                  )}
                  {showLegalLine && (
                    <p className="text-xss mt-4 space-x-5 text-center">
                      <Link to="/datenschutz/" className="text-xxs text-gray-500">
                        Datenschutz
                      </Link>
                      <Link to="/kontakt/" className="text-xxs text-gray-500">
                        Impressum
                      </Link>
                    </p>
                  )}
                </motion.div>
              </Dialog.Panel>
            </div>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  )
}
