import { allowVerboseDebug } from '~/components/utils'
import type { AggregationConfig } from '../constants'
import type { SearchOptionProps } from '../types'

const safeDecode = (value: string) => {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

/**
 * Serialize the filter object into one URL param value: `keyA:val1,val2|keyB:val3`.
 * Keys and values are sorted so Matomo and search engines see one URL per filter state.
 * (This used to be `query-string` with `arrayFormat: 'separator'`; the format is unchanged.)
 */
export const encodeFilter = (filterObject: SearchOptionProps['filters']): string => {
  return Object.keys(filterObject)
    .sort((a, b) => a.localeCompare(b))
    .flatMap((key) => {
      const values = (filterObject[key] ?? [])
        .filter((value) => value !== null && value !== undefined && value !== '')
        .sort((a, b) => a.localeCompare(b))
      if (!values.length) return []
      return `${encodeURIComponent(key)}:${values.map((v) => encodeURIComponent(v)).join(',')}`
    })
    .join('|')
}

export const decodeFilter = (
  filterString: string,
  aggregationConfig: AggregationConfig,
): SearchOptionProps['filters'] => {
  if (!aggregationConfig) return {}

  if (!filterString.includes(':')) return {}

  // A Map, not an object: URL keys like `constructor` or `__proto__` must not hit Object.prototype.
  const decoded = new Map<string, string[]>()
  for (const pair of filterString.split('|')) {
    const separatorIndex = pair.indexOf(':')
    if (separatorIndex === -1) continue
    const key = safeDecode(pair.slice(0, separatorIndex))
    const values = pair
      .slice(separatorIndex + 1)
      .split(',')
      .filter(Boolean)
      .map(safeDecode)
    if (!key) continue
    decoded.set(key, [...(decoded.get(key) ?? []), ...values])
  }

  // Guard: Only keys and values that the config knows may reach ItemsJS; unknown ones break the app.
  const removedKeys: string[] = []
  const removedValues: string[] = []
  const resultSafe: SearchOptionProps['filters'] = {}
  for (const [key, values] of decoded) {
    if (!Object.hasOwn(aggregationConfig, key)) {
      removedKeys.push(key)
      continue
    }
    const buckets = aggregationConfig[key].buckets
    const isKnown = (value: string) => Object.hasOwn(buckets, value)
    const knownValues = values.filter(isKnown)
    removedValues.push(...values.filter((value) => !isKnown(value)))
    if (knownValues.length === 0) {
      removedKeys.push(key)
      continue
    }
    resultSafe[key] = knownValues
  }

  if (removedKeys.length || removedValues.length) {
    if (allowVerboseDebug) {
      console.log({
        INFO: 'decodeFilter() removed keys/values that where given by the URL but not recognized by the config:',
        removedKeys,
        removedValues,
        resultSafe,
      })
    }
  }

  return resultSafe
}
