import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import clsx from 'clsx'
import { parseAsArrayOf, parseAsString, useQueryState } from 'nuqs'
import React, { useLayoutEffect, useState } from 'react'
import { scenesPrimary } from 'virtual:scenes-primary'
import { scenesSecondary } from 'virtual:scenes-secondary'
import { buttonStyles, Link, PrintButton } from '~/components/Link'
import { NuqsClientRoot } from '~/components/NuqsClientRoot'
import {
  aggregationConfigPrimary,
  aggregationConfigSecondary,
} from '~/components/ScenesPage/constants'
import { ResultColumn } from '~/components/ScenesPage/Results/ResultColumn'
import { DocumentMetaSync } from '~/components/seo/DocumentMetaSync'
import { fullUrl, trackContentImpression } from '~/components/utils'
import { canonicalOrigin } from '~/components/utils/domain/canonicalOrigin.const'
import { VergleichenPagePrintResult } from '~/components/VergleichenPagePrintResult'
import { consumeShowBackHandoff } from '~/lib/navigation-handoff'

const VergleichenInner = () => {
  const [bookmarksArray] = useQueryState('sceneIds', parseAsArrayOf(parseAsString))

  const bookmarkScenesPrimary = scenesPrimary.filter((s) => bookmarksArray?.includes(s.sceneId))
  const bookmarkScenesSecondary = scenesSecondary.filter((s) => bookmarksArray?.includes(s.sceneId))

  const [showBackButton] = useState(() => consumeShowBackHandoff())

  useLayoutEffect(() => {
    const bothScenes = [...bookmarkScenesPrimary, ...bookmarkScenesSecondary]
    bothScenes.forEach((scene) =>
      trackContentImpression({
        id: scene.sceneId,
        representation: 'result column',
        url: fullUrl(scene.path),
      }),
    )
  }, [bookmarkScenesPrimary, bookmarkScenesSecondary])

  const ids = bookmarksArray ?? []

  const description = [
    bookmarkScenesPrimary.length && `${bookmarkScenesPrimary.length}✕ Hauptstaße`,
    bookmarkScenesSecondary.length && `${bookmarkScenesSecondary.length}✕ Nebenstraße`,
  ]
    .filter(Boolean)
    .join(' und ')

  return (
    <>
      <DocumentMetaSync
        title="Ausgewählte Radverkehrsanlagen vergleichen"
        description={description || undefined}
        imageUrl={`${canonicalOrigin}/social-sharing/results.jpg`}
      />

      <h1 className="mx-3 mb-10 text-center text-3xl font-semibold sm:text-4xl print:hidden">
        {showBackButton && (
          <button
            type="button"
            onClick={() => window.history.back()}
            className={clsx(
              buttonStyles,
              'mr-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full !p-0 align-text-bottom',
            )}
            title="Zurück zur Suchergebnisseite"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
        )}{' '}
        Ausgewählte Radverkehrsanlagen vergleichen
      </h1>

      <div className="relative flex max-w-[inherit] gap-4 overflow-auto print:block print:max-w-full print:overflow-visible">
        {bookmarkScenesPrimary.length ? (
          <div className="rounded border print:inline print:border-0">
            <h2 className="mb-3 bg-brand-light-yellow px-5 py-3 font-semibold uppercase print:hidden">
              <Link to="/hauptstrassen/" state={{ bookmarksArray: ids }}>
                Hauptstraßen
              </Link>
            </h2>
            <div className="flex pr-3 pl-1 print:hidden print:grid-cols-3">
              {bookmarkScenesPrimary.map((scene, index) => (
                <ResultColumn
                  key={scene.sceneId}
                  scene={scene}
                  index={index}
                  searchFilters={undefined}
                  showTable={false}
                  setShowTable={null}
                  aggregationConfig={aggregationConfigPrimary}
                  allowBookmark={false}
                />
              ))}
            </div>
            <div className="hidden print:block">
              {bookmarkScenesPrimary.map((scene) => (
                <VergleichenPagePrintResult
                  key={scene.sceneId}
                  scene={scene}
                  aggregationConfig={aggregationConfigPrimary}
                  experimentTextKey="primary"
                />
              ))}
            </div>
          </div>
        ) : null}
        {bookmarkScenesSecondary.length ? (
          <div className="rounded border print:inline print:border-0">
            <h2 className="mb-3 bg-brand-light-yellow px-5 py-3 font-semibold uppercase print:hidden">
              <Link to="/nebenstrassen/" state={{ bookmarksArray: ids }}>
                Nebenstraßen
              </Link>
            </h2>
            <div className="flex pr-3 pl-1 print:hidden print:grid-cols-3">
              {bookmarkScenesSecondary.map((scene, index) => (
                <ResultColumn
                  key={scene.sceneId}
                  scene={scene}
                  index={index}
                  searchFilters={undefined}
                  showTable={false}
                  setShowTable={null}
                  aggregationConfig={aggregationConfigSecondary}
                  allowBookmark={false}
                />
              ))}
            </div>
            <div className="hidden print:block">
              {bookmarkScenesSecondary.map((scene) => (
                <VergleichenPagePrintResult
                  key={scene.sceneId}
                  scene={scene}
                  aggregationConfig={aggregationConfigSecondary}
                  experimentTextKey="secondary"
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className="fixed right-5 bottom-5 z-50 flex flex-col gap-2 print:hidden">
        <PrintButton />
      </div>
    </>
  )
}

export const VergleichenRoute = () => (
  <NuqsClientRoot>
    <VergleichenInner />
  </NuqsClientRoot>
)
