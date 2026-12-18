export type SeoHeadInput = {
  title?: string
  description?: string
  sharingTitle?: string
  imagePath?: string
  imageUrl?: string
  article?: boolean
  noindex?: boolean
  /**
   * Pages whose query string is the content (filters, compared scenes) set this to false:
   * a canonical without the query would point every preset to the unfiltered page.
   */
  canonical?: boolean
  lang?: string
  imageSize?: { width: number; height: number }
  alternates?: { hreflang: string; href: string }[]
}
