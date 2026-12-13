/** Navigation state that keeps the scroll position (e.g. URL-synced selections) */
export const KEEP_SCROLL_STATE = { keepScroll: true } as const

export function isKeepScrollState(state: unknown): boolean {
  return typeof state === 'object' && state !== null && (state as { keepScroll?: unknown }).keepScroll === true
}
