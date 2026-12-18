import type { ScenePrimaryProps } from '../types'

/**
 * We paste the data from our Google Spreadsheet CSV export without further cleanup.
 * That makes for an easy update process from Spreadsheet to the site.
 * Runs at build time (content collections and `vite-plugin-scenes.ts`).
 * This helper will cleanup the bad data types for undefined and number data.
 */
export const cleanupCsvData = (input): ScenePrimaryProps[] => {
  const cleaned = []
  input.forEach((row, index) =>
    Object.entries(row).forEach(([key, value]) => {
      // Prefill with what we have, maybe overwrite it next…
      cleaned[index] ||= {}
      cleaned[index][key] = value

      // Change value `""` to `undefined`
      if (value === '') {
        cleaned[index][key] = undefined
      }

      // Change values `"1,0"` to number values `1.0`
      if (
        typeof cleaned[index][key] === 'string' &&
        (key.startsWith('vote') ||
          key.endsWith('Count') ||
          key.endsWith('Means') ||
          key.endsWith('Number'))
      ) {
        const number = parseFloat(cleaned[index][key].replace(',', '.'))
        // Placeholders like `"-"` are "no value", not NaN (which would render as "NaN m").
        cleaned[index][key] = Number.isNaN(number) ? undefined : number
      }

      // Change values `"true"` to boolean values `true`
      //  => This is a bad idea; it causes issues with the loockup of data based on the boolean key.
      // if (typeof cleaned[index][key] === 'string' && key.includes('Has')) {
      //   cleaned[index][key] = key === 'true';
      // }
    }),
  )

  return cleaned
}
