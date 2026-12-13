import { useEffect, useRef } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router'
import { isKeepScrollState } from '../../lib/keepScroll'
import { jumpTo, scrollToElement } from '../../lib/smoothScroll'

/** ~1 s at 60 fps */
const MAX_HASH_ATTEMPTS = 60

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

  const keepScroll = isKeepScrollState(location.state)

  useEffect(() => {
    currentKey.current = location.key
    const saved = positions.current.get(location.key)
    if (keepScroll && navigationType !== 'POP') return

    let frame = 0
    let attempts = 0
    // Wait for the new route to lay out; lazy routes may need a few frames
    const run = () => {
      if (navigationType === 'POP' && saved !== undefined) {
        jumpTo(saved)
        return
      }
      if (location.hash) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
        if (target) scrollToElement(target)
        else if (attempts++ < MAX_HASH_ATTEMPTS) frame = requestAnimationFrame(run)
        return
      }
      jumpTo(0)
    }
    frame = requestAnimationFrame(run)

    return () => cancelAnimationFrame(frame)
  }, [location.key, location.hash, navigationType, keepScroll])

  return null
}
