import { useCallback, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLocation } from 'react-router'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { SITE_NAME_ACCENT, SITE_NAME_BASE } from '../../config/site'
import { MenuToggle } from './MenuToggle'
import { MobileMenu } from './MobileMenu'

type NavLink = {
  label: string
  href: string
}

const NAV_LINKS: NavLink[] = [
  { label: 'Consejos', href: '/#consejos' },
  { label: 'Guías', href: '/#guias' },
  { label: 'Contacto', href: '/#contacto' },
]

const sectionId = (href: string) => href.split('#')[1] ?? ''
const SECTION_IDS = NAV_LINKS.map((link) => sectionId(link.href))

export function Navbar() {
  const scrolled = useScrolled()
  const { pathname } = useLocation()
  const sectionInView = useActiveSection(SECTION_IDS)
  const activeSection = pathname.startsWith('/guias/') ? 'guias' : sectionInView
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
          <a href="/" onClick={closeMenu} data-cursor="link" className="font-display text-2xl tracking-wide text-bone uppercase">
            {SITE_NAME_BASE}
            <span className="text-red">{SITE_NAME_ACCENT}</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const active = activeSection === sectionId(link.href)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor="link"
                    aria-current={active ? 'location' : undefined}
                    className={`relative block py-1 text-sm font-medium transition-colors hover:text-bone ${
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
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-red shadow-[0_0_8px_var(--color-red)]"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="/#consejos"
              data-cursor="button"
              className="hidden rounded-full bg-red px-5 py-2 text-sm font-semibold text-bone shadow-[0_0_24px_-6px] shadow-red/60 transition-colors hover:bg-red-600 md:inline-block"
            >
              Ver consejos
            </a>

            <MenuToggle
              open={menuOpen}
              onToggle={() => setMenuOpen((open) => !open)}
              controls="mobile-menu"
            />
          </div>
        </nav>
      </motion.header>

      <MobileMenu id="mobile-menu" open={menuOpen} links={NAV_LINKS} onClose={closeMenu} />
    </>
  )
}
