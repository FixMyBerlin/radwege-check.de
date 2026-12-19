import React from 'react'
import { IntlProvider } from 'react-intl'
import { HomeLink, LanguageSwitcher } from './components'
import {
  SectionAbout,
  SectionDataset,
  SectionHeader,
  SectionIntroduction,
  SectionResults,
  SectionSummary,
  SectionTableOfContents,
  SectionTeam,
} from './sections'
import type { ReportTranslations } from './translations'

type Props = {
  lang: ReportTranslations
  translationKeys: Record<string, string>
}

export const ReportPage = ({ lang, translationKeys }: Props) => {
  return (
    <IntlProvider locale={lang} messages={translationKeys} defaultLocale="de">
      <HomeLink />
      <LanguageSwitcher />
      <SectionTableOfContents />
      <SectionHeader />
      <SectionIntroduction />
      <SectionAbout />
      <SectionDataset />
      <SectionResults />
      <SectionSummary />
      <SectionTeam />
    </IntlProvider>
  )
}
