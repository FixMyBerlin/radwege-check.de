import React from 'react'
import { Modal } from '~/components/Modal'
import { SvgInline } from '~/components/Svg/SvgInline'
import { isEnglishDomain, primaryDomain, useIsHydrated } from '~/components/utils'
import { Link } from '../../Link'
import googleTranslateLogoMarkup from './assets/google-translate-logo.svg?raw'
import { googleTranslateUrl } from './utils'

type Props = {
  visible: boolean
}

/**
 * Shown on bikelane-safetycheck.net. The static HTML is the same for both domains,
 * so the domain can only be read in the browser (after hydration), never at build time.
 */
export const EnglishLanguageModal = ({ visible }: Props) => {
  const isHydrated = useIsHydrated()
  if (!visible) return null
  if (!isHydrated) return null
  if (!isEnglishDomain(window.location.host)) return null

  const translateUrl = googleTranslateUrl(window.location)
  if (!translateUrl) return null

  return (
    <Modal title="Translate page" className="print:hidden">
      <p className="mb-4">
        This page is avaliable in German only but can be translated with Google Translate.
      </p>
      <div className="space-x-3">
        <Link
          to={translateUrl}
          external
          button
          lang="en"
          title="Open page current in Google Translate"
          className="flex flex-row items-center gap-0.5"
        >
          <SvgInline
            src={googleTranslateLogoMarkup}
            className="mt-0.5 mr-1 h-4 w-4 object-contain"
            aria-hidden
          />{' '}
          Translate page
        </Link>{' '}
        <Link to={`${primaryDomain}${window.location.pathname}${window.location.search}`}>
          Don&apos;t show again
        </Link>
      </div>
    </Modal>
  )
}
