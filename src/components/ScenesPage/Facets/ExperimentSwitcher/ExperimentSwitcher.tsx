import { Menu } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import React, { Fragment } from 'react'
import { Link } from '~/components/Link'
import { useMotionPresets } from '~/components/motion/useMotionPresets'
import { useExperimentTextKeyState } from '../../store'

export function ExperimentSwitcher() {
  const experimentTextKey = useExperimentTextKeyState()

  const experimentValues = {
    primary: {
      name: 'Hauptstraßen',
      path: '/hauptstrassen/',
    },
    secondary: {
      name: 'Nebenstraßen',
      path: '/nebenstrassen/',
    },
  }

  const { panel } = useMotionPresets()

  return (
    <Menu as="div" className="relative z-20 inline-block text-left">
      {({ open }) => (
        <>
          <div>
            <Menu.Button className="inline-flex min-h-[2.125rem] w-full items-center justify-center rounded-md border border-gray-300 pl-[0.6rem] text-sm font-normal text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-brand-yellow focus:ring-offset-2 focus:ring-offset-gray-100 focus:outline-none">
              {experimentValues[experimentTextKey]?.name}
              <ChevronDownIcon className="mr-1 ml-[1px] w-[18px]" aria-hidden="true" />
            </Menu.Button>
          </div>

          <AnimatePresence>
            {open && (
              <Menu.Items static modal={false} as={Fragment}>
                <motion.div
                  {...panel}
                  className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                >
                  <div className="py-1">
                    {Object.entries(experimentValues).map(([key, { name, path }]) => {
                      const active = experimentTextKey === key

                      return (
                        <Menu.Item key={key}>
                          <Link
                            to={path}
                            classNameOverwrite={clsx(
                              {
                                'cursor-default bg-brand-light-yellow text-gray-500': active,
                              },
                              { 'hover:bg-stone-100': !active },
                              'block w-full px-4 py-2 text-left text-sm',
                            )}
                          >
                            {name}
                          </Link>
                        </Menu.Item>
                      )
                    })}
                  </div>
                </motion.div>
              </Menu.Items>
            )}
          </AnimatePresence>
        </>
      )}
    </Menu>
  )
}
