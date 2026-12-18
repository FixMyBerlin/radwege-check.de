import clsx from 'clsx'
import React from 'react'
import { SvgInline } from '~/components/Svg/SvgInline'
import { isDev, useIsHydrated } from '~/components/utils'
import { Link } from '../../Link'
import googleTranslateLogoMarkup from './assets/google-translate-logo.svg?raw'
import { googleTranslateUrl } from './utils'

type Props = {
  visible: boolean
  positionBottom?: boolean
}

export const EnglishLanguageButton = ({ visible, positionBottom }: Props) => {
  const isHydrated = useIsHydrated()
  if (!visible) return null

  // Browser-only (navigator, window.location): render after hydration
  if (!isHydrated) return null

  // Show only if user does not speak German
  // … but show always on DEV.
  const speaksDe = navigator.languages?.some((l) => l.includes('de')) ?? false
  if (speaksDe && !isDev) return null

  const translateUrl = googleTranslateUrl(window.location)
  if (!translateUrl) return null

  return (
    <Link
      to={translateUrl}
      external
      button
      lang="en"
      title="Open page current in Google Translate"
      className={clsx(
        'absolute right-5 flex flex-row items-center gap-0.5 shadow-md print:hidden',
        positionBottom ? 'bottom-5' : 'top-5',
      )}
    >
      <SvgInline
        src={googleTranslateLogoMarkup}
        className="mt-0.5 mr-1 h-4 w-4 object-contain"
        aria-hidden
      />{' '}
      Translate page
    </Link>
  )
}
