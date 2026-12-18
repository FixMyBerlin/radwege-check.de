import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid'
import clsx from 'clsx'
import useEmblaCarousel from 'embla-carousel-react'
import React, { useEffect, useState } from 'react'
import { SceneCategory } from '~/components/ScenesPage/types'
import { PresetsScenes } from '../../ScenesPage/constants'
import { PresetSliderSlide } from './PresetSliderSlide'

type Props = {
  sceneCategory: SceneCategory
  slides: PresetsScenes
  className?: string
}

export const PresetSlider = ({ sceneCategory, slides, className }: Props) => {
  // https://www.embla-carousel.com/api/options/
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    watchDrag: true,
    align: 'start',
    skipSnaps: true,
    inViewThreshold: 0.95,
  })

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false)
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false)

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => {
      setPrevBtnEnabled(emblaApi.canScrollPrev())
      // TODO: Make user we stopp scrolling earlier, once the lat element is in view. See 16a9ccb.
      setNextBtnEnabled(emblaApi.canScrollNext())
    }
    emblaApi.on('select', onSelect).on('reInit', onSelect)
    onSelect()
    return () => {
      emblaApi.off('select', onSelect).off('reInit', onSelect)
    }
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    // Fires 'reInit', which updates the prev/next buttons (see above).
    emblaApi.reInit({ startIndex: 0 })
  }, [emblaApi, slides])

  const slideEntries = Object.entries(slides)

  return (
    <div
      className={clsx(
        className,
        'relative -mx-4 mb-3 flex flex-col justify-center bg-stone-200 px-2 py-6 sm:mx-0 sm:px-3',
      )}
    >
      <div ref={emblaRef} className="relative overflow-hidden">
        <ul className="flex flex-row gap-5">
          {slideEntries.map(([presetName, preset]) => {
            return (
              <li key={presetName}>
                <PresetSliderSlide sceneCategory={sceneCategory} preset={preset} />
              </li>
            )
          })}
        </ul>
      </div>
      <button
        type="button"
        className={clsx(
          'top-[calc(50%_-_10px] absolute -left-5 hidden items-center justify-center rounded-full p-1 sm:flex',
          prevBtnEnabled
            ? 'bg-stone-600 text-stone-100 hover:bg-brand-yellow hover:text-gray-800'
            : 'bg-stone-600 text-stone-500',
        )}
        disabled={!prevBtnEnabled}
        onClick={() => emblaApi?.scrollPrev()}
        aria-label="Vorherige Beispiele"
      >
        <ChevronLeftIcon className="h-8 w-8" />
      </button>
      <button
        type="button"
        className={clsx(
          'top-[calc(50%_-_10px] absolute -right-5 hidden items-center justify-center rounded-full p-1 sm:flex',
          nextBtnEnabled
            ? 'bg-stone-600 text-stone-100 hover:bg-brand-yellow hover:text-gray-800'
            : 'bg-stone-600 text-stone-500',
        )}
        disabled={!nextBtnEnabled}
        onClick={() => emblaApi?.scrollNext()}
        aria-label="Weitere Beispiele"
      >
        <ChevronRightIcon className="h-8 w-8" />
      </button>
    </div>
  )
}
