import { useEffect } from 'react'
import Lenis from 'lenis'

const NAVBAR_OFFSET = -64

// Smooth scroll for the whole page. Disabled when the user prefers reduced motion.
export function useSmoothScroll(): void {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 })

    // Smoothly handle same-page anchor links (`/#section` or `#section`).
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return

      const anchor = (event.target as Element | null)?.closest('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return

      const url = new URL(anchor.href)
      const current = window.location
      if (!url.hash || url.origin !== current.origin || url.pathname !== current.pathname || url.search !== current.search) return

      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
      if (!target) return

      event.preventDefault()
      lenis.scrollTo(target, { offset: NAVBAR_OFFSET })
      history.pushState(null, '', url.hash)
    }

    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])
}
