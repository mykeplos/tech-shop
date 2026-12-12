export type ArticleSection = {
  heading: string
  paragraphs: string[]
  /** Optional bullet list shown after the paragraphs */
  bullets?: string[]
}

export type ArticleRelatedLink = {
  label: string
  /** Internal route, e.g. /guias/notebook */
  href: string
}

export type Article = {
  /** Lead paragraph shown before the first section */
  intro: string
  sections: ArticleSection[]
  /** Short closing takeaway */
  takeaway: string
  related?: ArticleRelatedLink
}
