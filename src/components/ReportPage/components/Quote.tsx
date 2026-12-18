import clsx from 'clsx'
import React from 'react'

type Props = {
  sourceText?: string | React.ReactNode
  children: React.ReactNode
}

export const Quote = ({ sourceText, children }: Props) => {
  return (
    <section className="relative mx-auto mt-6 mb-20 flex max-w-lg flex-col">
      <div
        className={clsx(
          'rounded bg-white px-8 py-6 text-xl leading-normal font-semibold shadow-2xl sm:text-2xl',
          sourceText && 'pb-10',
        )}
      >
        <blockquote className="m-0 border-0 p-0">{children}</blockquote>
        {sourceText && (
          <div className="mt-4 -mb-[3.75rem] flex items-center justify-center">
            <div className="inline-flex rounded bg-brand-pink px-6 py-3 text-center text-sm leading-normal font-bold text-white">
              {sourceText}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
