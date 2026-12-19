import React from 'react'
import { EnglishLanguageButton, EnglishLanguageModal } from './EnglishLanguage'
import { TailwindResponsiveHelper } from './TailwindResponsiveHelper'

type Props = {
  showEnglishLanguageTeaser?: boolean
  children: React.ReactNode
}

export const LayoutScenes = ({ showEnglishLanguageTeaser = true, children }: Props) => {
  return (
    <>
      <main className="h-screen w-screen">{children}</main>
      <EnglishLanguageButton visible={showEnglishLanguageTeaser} positionBottom />
      <EnglishLanguageModal visible={showEnglishLanguageTeaser} />
      <TailwindResponsiveHelper />
    </>
  )
}
