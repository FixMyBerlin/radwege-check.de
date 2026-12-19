import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { useIntl } from 'react-intl'

/** Link to the home page in the report sub-navigation, styled like the LanguageSwitcher on the right. */
export function HomeLink() {
  const intl = useIntl()

  return (
    <nav
      className="top-5 left-5 mb-3 inline-block sm:absolute sm:mb-0 xl:fixed print:hidden"
      aria-label={intl.formatMessage({ id: 'homeLink.navLabel' })}
    >
      <a
        href="/"
        className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-brand-yellow focus:ring-offset-2 focus:ring-offset-gray-100 focus:outline-none"
      >
        <ArrowLeftIcon className="mr-2 -ml-1 h-4 w-4" aria-hidden="true" />
        {intl.formatMessage({ id: 'homeLink.label' })}
      </a>
    </nav>
  )
}
