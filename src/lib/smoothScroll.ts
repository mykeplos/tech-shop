import type Lenis from 'lenis'

const NAVBAR_OFFSET = -64

let instance: Lenis | null = null

/** Registers the active Lenis instance (null when smooth scroll is off). */
export function setLenis(lenis: Lenis | null): void {
  instance = lenis
}

/** Jumps to a vertical position without animation. */
export function jumpTo(top: number): void {
  if (instance) instance.scrollTo(top, { immediate: true, force: true })
  else window.scrollTo({ top, behavior: 'instant' })
}

/** Scrolls to an element, smoothly when Lenis is active. */
export function scrollToElement(element: HTMLElement): void {
  if (instance) instance.scrollTo(element, { offset: NAVBAR_OFFSET, force: true })
  else element.scrollIntoView({ behavior: 'instant', block: 'start' })
}
