import { useEffect } from 'react'
import { SITE_NAME } from '../config/site'

/** Sets `document.title` to "{title} | {SITE_NAME}" while mounted. */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    const previous = document.title
    document.title = `${title} | ${SITE_NAME}`
    return () => {
      document.title = previous
    }
  }, [title])
}
