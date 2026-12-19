import { Menu } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { AnimatePresence, motion } from 'motion/react'
import React, { Fragment } from 'react'
import { useMotionPresets } from '~/components/motion/useMotionPresets'
import { Facets, FacetsProps } from './Facets'

type Props = Omit<FacetsProps, 'showLogo'>

export const FacetsMobileDropdown = ({
  results,
  handleResetFilter,
  handleSingleChoice,
  handleMultiChoice,
  handlePresetClick,
  resetFilterEnabled,
}: Props) => {
  const { panel } = useMotionPresets()

  return (
    <Menu as="div" className="relative inline-block text-left lg:hidden">
      {({ open }) => (
        <>
          <Menu.Button className="inline-flex min-h-[2.125rem] w-full items-center justify-center rounded-md border border-gray-300 bg-white px-3 text-sm font-normal text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-brand-yellow focus:ring-offset-2 focus:ring-offset-gray-100 focus:outline-none lg:px-4">
            Filter
            <ChevronDownIcon className="-mr-1 ml-1 h-5 w-5 lg:ml-2" aria-hidden="true" />
          </Menu.Button>

          {/* modal={false}: Headless UI 2 otherwise locks scrolling, and on iOS touch scrolling inside the panel too. */}
          <AnimatePresence>
            {open && (
              <Menu.Items static modal={false} as={Fragment}>
                <motion.div
                  {...panel}
                  className="absolute mt-2 h-[75vh] w-80 origin-top-right overflow-scroll overscroll-contain rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                >
                  <Facets
                    results={results}
                    handleResetFilter={handleResetFilter}
                    handleSingleChoice={handleSingleChoice}
                    handleMultiChoice={handleMultiChoice}
                    handlePresetClick={handlePresetClick}
                    showLogo={false}
                    resetFilterEnabled={resetFilterEnabled}
                  />
                </motion.div>
              </Menu.Items>
            )}
          </AnimatePresence>
        </>
      )}
    </Menu>
  )
}
