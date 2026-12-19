import { Menu } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import React, { Fragment } from 'react'
import { useMotionPresets } from '~/components/motion/useMotionPresets'
import { usePresetCurrentKey, usePresetPresets } from '../../store'

export type PresetDropdownProps = {
  handlePresetClick: (presetKey: string) => void
}

export const PresetDropdown = ({ handlePresetClick }: PresetDropdownProps) => {
  const presets = usePresetPresets()
  const currentPresetKey = usePresetCurrentKey()

  const isCustom = currentPresetKey === 'custom'
  const presetTitle = presets[currentPresetKey]?.title
  const isPreset = !!presetTitle

  const { panel } = useMotionPresets()

  return (
    <Menu as="div" className="relative mb-5 inline-block w-full text-left">
      {({ open }) => (
        <>
          <Menu.Button
            className="inline-flex min-h-[2.125rem] w-full items-center justify-center rounded-md border border-gray-300 bg-white pl-4 text-sm font-normal text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-brand-yellow focus:ring-offset-2 focus:ring-offset-gray-100 focus:outline-none"
            title={isPreset ? presetTitle : undefined}
          >
            <div className="w-full truncate text-left">
              {isCustom && 'Eigene Filterauswahl'}
              {isPreset && `Filter Voreinstellung: ${presetTitle}`}
              {!isPreset && !isCustom && 'Filter Voreinstellung auswählen'}
            </div>
            <ChevronDownIcon className="mr-1 ml-2 w-[18px] flex-none" aria-hidden="true" />
          </Menu.Button>

          <AnimatePresence>
            {open && (
              <Menu.Items static modal={false} as={Fragment}>
                <motion.div
                  {...panel}
                  className="absolute left-0 z-50 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                >
                  <div className="py-1">
                    {Object.entries(presets).map(([key, preset]) => {
                      const selected = currentPresetKey === key

                      return (
                        <Menu.Item key={key}>
                          <button
                            type="button"
                            onClick={() => handlePresetClick(key)}
                            disabled={selected}
                            className={clsx(
                              {
                                'cursor-default bg-brand-light-yellow text-gray-500': selected,
                              },
                              { 'cursor-pointer hover:bg-stone-100': !selected },
                              'block w-full px-4 py-2 text-left text-sm',
                            )}
                          >
                            {preset.title}
                          </button>
                        </Menu.Item>
                      )
                    })}
                    {currentPresetKey === 'custom' && (
                      <Menu.Item key="custom">
                        <button
                          type="button"
                          disabled
                          className={clsx(
                            {
                              'cursor-default bg-brand-light-yellow text-gray-500': true,
                            },
                            { 'hover:bg-stone-100': !true },
                            'block w-full px-4 py-2 text-left text-sm',
                          )}
                        >
                          Eigene Auswahl
                        </button>
                      </Menu.Item>
                    )}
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
