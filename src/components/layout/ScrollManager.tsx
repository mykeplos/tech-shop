import { useEffect, useRef } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router'
import { jumpTo, scrollToElement } from '../../lib/smoothScroll'

/**
 * Routes plain internal `<a href>` clicks through the router and handles scroll on navigation:
 * `#hash` → scroll to the section, back/forward → restore position, otherwise → top.
 */
export function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const navigate = useNavigate()
  const positions = useRef(new Map<string, number>())
  const currentKey = useRef(location.key)

  useEffect(() => {
    history.scrollRestoration = 'manual'

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      if ((anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return

      const url = new URL(anchor.href)
      if (url.origin !== window.location.origin) return

      event.preventDefault()
      navigate(`${url.pathname}${url.search}${url.hash}`)
    }

    const onScroll = () => positions.current.set(currentKey.current, window.scrollY)

    document.addEventListener('click', onClick)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('scroll', onScroll)
    }
  }, [navigate])

  useEffect(() => {
    currentKey.current = location.key
    const saved = positions.current.get(location.key)

    // Wait a frame so the new route has laid out
    const frame = requestAnimationFrame(() => {
      if (navigationType === 'POP' && saved !== undefined) {
        jumpTo(saved)
        return
      }
      if (location.hash) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
        if (target) scrollToElement(target)
        return
      }
      jumpTo(0)
    })

    return () => cancelAnimationFrame(frame)
  }, [location.key, location.hash, navigationType])

  return null
}
