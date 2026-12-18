import clsx from 'clsx'

type Props = {
  uiSelected: boolean
  uiCanpress: boolean
}

export const buttonIconClassNames = ({ uiSelected, uiCanpress }: Props) => {
  const buttonClasses = clsx(
    'inline-flex h-8 min-w-[2rem] grow items-center justify-center border-r border-gray-300 text-xxs leading-4 font-medium font-semibold uppercase last:border-r-0',
    {
      'cursor-pointer hover:bg-yellow-50': uiCanpress,
    },
    {
      'cursor-not-allowed': !uiCanpress,
    },
    {
      'border-b-2 border-b-brand-yellow': uiSelected,
    },
  )
  const iconClasses = clsx(
    {
      'cursor-pointer border-gray-300 text-gray-600': uiCanpress,
    },
    {
      'text-gray-600': !uiCanpress && uiSelected,
    },
    {
      'text-gray-200': !uiCanpress && !uiSelected,
    },
  )
  return { buttonClasses, iconClasses }
}
