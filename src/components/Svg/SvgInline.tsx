/**
 * React islands cannot render Astro’s default `.svg` import (SvgComponent); see
 * https://docs.astro.build/en/guides/images/#svg-components
 *
 * Use `import markup from './file.svg?raw'` here so SVG stays inline (e.g. `currentColor`).
 */
import type * as React from 'react'

type SvgInlineProps = {
  /** Raw SVG markup from `import markup from './icon.svg?raw'` */
  src: string
  /** Classes for the `<svg>` itself, like on an `<img>` (e.g. `h-4 w-auto`). */
  className?: string
  /** Inline style for the `<svg>` itself (string values, e.g. `{ height: '10px' }`). */
  style?: React.CSSProperties
  /** Accessible name; without it the icon is decorative (`aria-hidden`). */
  alt?: string
  'aria-label'?: string
  'aria-hidden'?: boolean
} & Omit<React.HTMLAttributes<HTMLSpanElement>, 'children' | 'dangerouslySetInnerHTML'>

const styleToCss = (style: React.CSSProperties) =>
  Object.entries(style)
    .map(([key, value]) => `${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${value}`)
    .join(';')

const escapeAttribute = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')

/**
 * Renders the SVG markup with `className`, `style`, `title` and ARIA attributes on the `<svg>` element.
 * The classes must sit on the SVG: a wrapper with only a height or only a width gives the SVG
 * no size it can scale from, so it would collapse to 0×0.
 */
export function SvgInline({
  src,
  className,
  alt,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
  title,
  style,
  ...rest
}: SvgInlineProps) {
  const label = alt ?? ariaLabel
  const attributes = [
    className && `class="${escapeAttribute(className)}"`,
    style && `style="${escapeAttribute(styleToCss(style))}"`,
    label ? `role="img" aria-label="${escapeAttribute(label)}"` : '',
    (ariaHidden ?? !label) ? 'aria-hidden="true" focusable="false"' : '',
  ]
    .filter(Boolean)
    .join(' ')
  // A `title` on the wrapper shows no tooltip (`display: contents` has no box), so it goes into the SVG.
  const titleElement = title ? `<title>${escapeAttribute(title)}</title>` : ''
  const markup = src.replace(/<svg\b([^>]*)>/, `<svg ${attributes}$1>${titleElement}`)

  return (
    // `contents`: the wrapper takes no box, so layout classes act on the SVG alone.
    // Local SVG assets only (build-time imports).
    <span {...rest} className="contents" dangerouslySetInnerHTML={{ __html: markup }} />
  )
}
