import { useCallback, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLocation } from 'react-router'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { NAV_CTA, NAV_LINKS } from '../../config/navigation'
import { SITE_NAME_ACCENT, SITE_NAME_BASE } from '../../config/site'
import { MenuToggle } from './MenuToggle'
import { MobileMenu } from './MobileMenu'


/** Exact route or one of its sub-routes (so /comparar doesn't match /comparar-modelos) */
const onRoute = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`)

const sectionId = (href: string) => href.split('#')[1] ?? ''
// Route links also light up while their home section (same id as the path) is in view
const SECTION_IDS = NAV_LINKS.map((link) => sectionId(link.href) || link.href.slice(1))

export function Navbar() {
  const scrolled = useScrolled()
  const { pathname } = useLocation()
  const sectionInView = useActiveSection(SECTION_IDS)
  const activeSection = pathname.startsWith('/guias/') || pathname.startsWith('/modelos/') ? 'guias' : sectionInView
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50"
      >
        {/* Backdrop layer: fades in on scroll (opacity only) */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b border-bone/10 bg-charcoal/70 backdrop-blur-md transition-opacity duration-300 ease-out ${
            scrolled && !menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="/" onClick={closeMenu} className="font-display text-2xl tracking-wide text-bone uppercase">
            {SITE_NAME_BASE}
            <span className="text-red">{SITE_NAME_ACCENT}</span>
          </a>

          <ul className="hidden items-center gap-6 md:flex lg:gap-8">
            {NAV_LINKS.map((link) => {
              // Section links ("/#id") follow scroll; route links follow the pathname
              const active = link.href.includes('#')
                ? activeSection === sectionId(link.href)
                : onRoute(pathname, link.href) || activeSection === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active ? 'location' : undefined}
                    className={`relative flex min-h-11 items-center text-sm font-medium transition-colors hover:text-bone ${
                      active ? 'text-bone' : 'text-bone/70'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={
                          reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-x-0 bottom-2 h-0.5 rounded-full bg-red shadow-[0_0_8px_var(--color-red)]"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={NAV_CTA.href}
              aria-current={onRoute(pathname, NAV_CTA.href) ? 'page' : undefined}
              className="hidden min-h-11 items-center rounded-full bg-red px-5 text-sm font-semibold text-bone shadow-[0_0_24px_-6px] shadow-red/60 transition-colors hover:bg-red-600 md:inline-flex"
            >
              {NAV_CTA.label}
            </a>

            <MenuToggle
              open={menuOpen}
              onToggle={() => setMenuOpen((open) => !open)}
              controls="mobile-menu"
            />
          </div>
        </nav>
      </motion.header>

      <MobileMenu id="mobile-menu" open={menuOpen} links={NAV_LINKS} cta={NAV_CTA} onClose={closeMenu} />
    </>
  )
}
